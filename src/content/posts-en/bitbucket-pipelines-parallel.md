---
title: "How We Restructured a 30-Minute Deployment Pipeline to Run in Parallel"
description: "How we restructured Bitbucket Pipelines for a monorepo with five servers: different checks per branch, tests and image builds in parallel, and deployments only for the servers that changed."
pubDate: "2026-12-31T00:10:00+09:00"
category: "DevOps/Server"
---

Our backend is a monorepo that holds five servers. When we push to the `develop` branch, Bitbucket Pipelines runs the tests and deploys to staging. The median of 19 successful runs was 1,793 seconds, or about 30 minutes.

Linting, unit tests, and E2E tests were already running in parallel. It was still slow.

## Five servers in one repository

The servers differ in both language and deployment method.

| Server | Stack | Deployment |
| --- | --- | --- |
| Main API | NestJS | Build an image, then ECS |
| Batch | NestJS | To EC2 through SSM |
| AI | Python, FastAPI | To EC2 through SSM |
| Chat | Go | Build an image, then ECS |
| Monitoring | Go, React | Build an image, then to EC2 through SSM |

```text
apps/
  core-server/        # main API
  batch-server/
  ai-server/
  chat-server/
  monitoring-server/
packages/             # constants, logger, and time utilities shared by the main API and batch
```

With a single repository, we can change shared code and the servers that use it at the same time. The catch is that they also share one pipeline. Without any safeguards, a change to the AI server alone would run the main API's tests and deployment too.

So we split checks and deployments into separate steps for each server. Most of them do not depend on each other, so they can run in parallel, and servers that have not changed can be skipped. The exception is shared code: when something in `packages/` changes, we check and deploy both the main API and batch.

## Each branch has a different job

Code moves from `develop` to `release` to `main`. Instead of repeating the same checks on every branch, we gave each one a role.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="312" loading="lazy" decoding="async" src="/images/bitbucket-pipelines-parallel/branches.en.svg" alt="A PR runs only lint and unit tests for changed servers. develop also runs related E2E tests and deploys to staging automatically. release runs the full checks for every server. main does not repeat the checks and is deployed to production manually." /></div>

| When | Checks | Deployment |
| --- | --- | --- |
| PR into `develop` | Lint and unit tests for changed servers | None |
| Push to `develop` | Lint, unit, and related E2E tests for changed servers | Changed servers, automatically to staging |
| Push to `release` | Full checks for every server | None |
| Push to `main` | None | Selected servers, manually to production |

- PRs are for quick feedback, so the slow E2E tests do not run automatically. We can start them by hand when needed.
- `develop` is the pipeline that runs most often. It checks only what changed and deploys right away.
- `release` is the last gate before production. It checks everything without narrowing the scope, to catch what earlier stages missed.
- `main` only takes fast-forwards from `release`. Those commits have already passed the full checks, so we do not test them again.

On `main`, only the main API image is built automatically. Deployment is a manual step for each server. The manual steps are also in a parallel group, so we can trigger just the servers that changed.

```yaml
main:
  - step: *build-and-push
  - parallel:
      - step:
          <<: *deploy-api
          trigger: manual
      - step:
          <<: *deploy-batch
          trigger: manual
```

The rest of this post focuses on `develop`, which was the slowest.

## Why was it slow if it was already parallel?

These were the median times for each step:

| Stage | Step | Time |
| --- | --- | --- |
| 1 | Detect changes | 22s |
| 2 (parallel) | Lint | 447s |
| 2 (parallel) | Unit tests | 268s |
| 2 (parallel) | **E2E tests** | **1,037s** |
| 3 (parallel) | **Main API build and deploy** | **716s** |
| 3 (parallel) | Batch deploy | 73s |

A `parallel` group in Bitbucket has to finish completely before the pipeline moves on. The total time is therefore **the sum of the slowest step in each stage**. Here that is 22 + 1,037 + 716 = 1,775 seconds, almost the same as the actual median.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="388" loading="lazy" decoding="async" src="/images/bitbucket-pipelines-parallel/before.en.svg" alt="Timeline before the change. Lint takes 447 seconds and unit tests take 268 seconds, but the 716-second main API build and deploy starts only after the 1,037-second E2E tests finish. The pipeline ends at 1,775 seconds." /></div>

In other words, making lint faster would not change the total at all. The steps to shorten were the E2E tests and the main API build and deploy.

## The new structure

The `develop` pipeline now looks like this:

<div class="table-scroll"><img style="min-width: 640px" width="800" height="416" loading="lazy" decoding="async" src="/images/bitbucket-pipelines-parallel/workflow.en.svg" alt="After detecting changes, the pipeline runs lint and unit tests per server, E2E tests split into three, chat E2E tests, and image builds in parallel. If all succeed, it deploys the changed servers in parallel and sends a notification. Chat is deployed after the main API deployment finishes." /></div>

## 1. Build the image while the tests run

We used to start building the image after the tests finished. But it is the deployment that has to wait for the tests, not the build.

So we separated the two and moved only the build into the test stage.

```yaml
- parallel:
    - step: *unit-test
    - step: *e2e-test
    - step: *build-and-push # only pushes the image to the registry
- parallel:
    - step: *deploy-api # starts only if every step above succeeds
    - step: *deploy-batch
```

This means images from commits that fail their tests also end up in the registry. If the deploy step used the `latest` tag, an unverified image could go out, so we always deploy by the tag of that specific commit.

## 2. Split the E2E tests into three

We split the E2E tests, the slowest part, into three steps. Each step starts its own MySQL and Redis, so their data never mixes.

```yaml
- parallel:
    - step:
        <<: *e2e-test
        script:
          - TEST_E2E_SHARD=1/3 bash ./scripts/ci/test.sh
    - step:
        <<: *e2e-test
        script:
          - TEST_E2E_SHARD=2/3 bash ./scripts/ci/test.sh
    # 3/3 works the same way
```

Splitting by file count alone could put all the test-heavy files in one group. Instead, we use the number of tests in each file as its weight and, starting with the heaviest file, add each one to the lightest group.

```javascript
function splitSpecs(specs, count) {
  const shards = Array.from({ length: count }, () => ({ weight: 0, files: [] }));
  const ordered = [...specs].sort(
    (a, b) => b.weight - a.weight || (a.file < b.file ? -1 : 1),
  );

  for (const { file, weight } of ordered) {
    const lightest = shards.reduce((min, s) => (s.weight < min.weight ? s : min));
    lightest.files.push(file);
    lightest.weight += weight;
  }
  return shards.map(({ files }) => files);
}
```

Files with the same weight are ordered by name. Every step gets the same result for the same commit, so the steps do not need to share the assignment with each other.

Our 221 test files were split into groups of 73, 74, and 74. Based on earlier run times, the tests in each group should take 371, 318, and 375 seconds.

We added two safeguards:

- **Missing file check**: If an assigned file does not appear in the results, the step fails. This keeps tests from silently dropping out.
- **Minimum size**: If there would be fewer than 20 files per group, we use fewer groups. Each step needs over a minute just to get ready, so splitting a small set of tests is not worth it.

## 3. Run only the servers that changed

The first step decides whether each server needs to be deployed, and later steps use the result as a condition.

```yaml
- step:
    name: Resolve changed paths
    script:
      - bash ./scripts/ci/resolve-changes.sh
    output-variables:
      - DEPLOY_API
      - DEPLOY_BATCH
- parallel:
    - step:
        <<: *unit-api
        condition:
          state: DEPLOY_API == true
    - step:
        <<: *unit-batch
        condition:
          state: DEPLOY_BATCH == true
```

What matters is **what you compare against**. When we compared with the previous commit, a push with several commits once left changes from the earlier ones undeployed.

Now, each time a server is deployed successfully, we move its git tag to that commit, then compare from the tag to the current commit. If a deployment fails, the tag stays where it was, so the next run picks up the pending changes too. If there is no tag or the comparison fails, we deploy.

On `develop`, we also run only the E2E tests connected to the modules that changed. Applied to 25 past runs, this lowers the median number of test files from 221 to 54. It can miss indirect effects, but `release` covers those by running everything.

## 4. Wait only for deployments that need an order

Servers are deployed independently, so they run in parallel. There is one exception. The chat server calls the main API, so when both change, the main API has to be deployed first.

Splitting the deployment into two stages would make chat wait for unrelated servers as well. Instead, we kept it in the same parallel group and made only the chat step wait, by checking the tag that marks the main API as deployed.

```bash
for attempt in {1..60}; do
  read -r deployed _ <<< "$(git ls-remote origin "$API_DEPLOYED_TAG" || true)"
  [ "$deployed" = "$BITBUCKET_COMMIT" ] && break
  sleep 15
done

if [ "$deployed" != "$BITBUCKET_COMMIT" ]; then
  echo "Could not confirm the main API deployment" >&2
  exit 1
fi
```

## Results

| Branch | Before (measured median) | After (estimate) |
| --- | --- | --- |
| `develop` | 1,793s (about 30 min) | About 11 min |
| `release` | 1,101.5s (about 18 min) | 8–9 min |

The "after" times are estimates calculated from the step records. The estimate for `develop` includes more than parallelization: it also counts running only selected E2E tests, and a shorter deployment wait from reducing the staging containers from two to one.

## The cost of running in parallel

Running in parallel shortens the wait but increases the total work, because every step installs dependencies and prepares containers again. For `release`, which always runs the full tests, we expect build usage to grow by about 11 minutes from 52.7.

So rather than splitting everything as finely as possible, it is better to split only the steps that determine the total time.

## Summary

To make a pipeline parallel, start by finding the slowest step in each stage. Then ask three questions:

- Does this work really have to wait for the previous stage?
- Can the slowest work be split?
- Is this work necessary for this change, on this branch?

## References

- [Bitbucket: Parallel step options](https://support.atlassian.com/bitbucket-cloud/docs/parallel-step-options/)
- [Bitbucket: Step options](https://support.atlassian.com/bitbucket-cloud/docs/step-options/)

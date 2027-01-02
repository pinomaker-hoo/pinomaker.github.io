---
title: "Using Linters to Help Coding Agents Follow Team Rules"
description: "Reading notes on Factory’s article, with a worked example of code search, ESLint boundaries, and a staged migration."
pubDate: "2027-01-02"
category: "외국 번역"
tags: ["Coding agents", "ESLint"]
source:
  title: "Using Linters to Direct Agents"
  author: "Alvin Sng"
  publisher: "Factory"
  pubDate: "2025-09-05"
  url: "https://factory.com/news/using-linters-to-direct-agents"
---

Suppose a coding agent adds an invoice lookup. The tests pass, and the HTTP handler imports the billing module’s internal store. If the store’s return type changes later, the handler may have to change with it. A lint rule can flag that dependency while the agent is still working on the change.

These reading notes summarize the idea in Factory’s article and apply it to a hypothetical JavaScript project.

## What Factory proposes

Alvin Sng recommends recording the reasons behind team conventions in `AGENTS.md` and using lint rules to check enforceable conditions. The article covers searchable code, module boundaries, tests, and logging. Factory describes checks for test placement, dependency cycles, and required middleware wiring. The same approach can guide migrations across an existing codebase. [Factory’s original article](https://factory.com/news/using-linters-to-direct-agents)

Timing matters too. Agents need the lint results while they are editing, and CI applies the same rules before merging. The article suggests using warnings to tune new rules where existing code has violations. [Factory’s original article](https://factory.com/news/using-linters-to-direct-agents)

## How to document and check a rule

In the hypothetical billing project, an HTTP handler reads a request and builds a response. The billing module decides where an invoice is stored and what fields its store returns. A team documenting that boundary can tell the handler which public API to call and explain why that API exists.

| Question | Where to check it |
| --- | --- |
| Why should the HTTP handler use the public billing API? | The module boundary in `AGENTS.md` |
| Does an HTTP file statically import `#billing/internal`? | ESLint |
| Does the handler still return `404` for a missing invoice? | An HTTP handler test |

With those distinctions written down, the agent knows where to read the rule, which command can find a violation, and what behavior to verify after the fix. A missing public function may call for a change inside the billing module. The documentation gives the agent context for that decision.

## An example of enforcing a module boundary

Use `#billing` as the public import path and `#billing/internal/store` as the path to the private store. The billing module can keep using the private path. Scope the rule to `src/http` to constrain dependencies from the HTTP layer.

Apply ESLint’s `no-restricted-imports` to `src/http` to check static imports in those handlers. The example assumes the two import paths are already defined by the project. [ESLint rule documentation](https://eslint.org/docs/latest/rules/no-restricted-imports)

```javascript
// eslint.config.mjs
export default [
  {
    files: ['src/http/**/*.js'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [{
          regex: '^#billing/internal(?:/|$)',
          message: 'Import from the public billing API at #billing.',
        }],
      }],
    },
  },
]
```

Importing `#billing/internal/store` from `src/http/invoices.js` now reports a lint error. The message directs the agent to look for the relevant function in `#billing`. An HTTP handler importing `#billing` passes, and `src/billing/service.js` can still import the private store. Checking the allowed cases can catch a rule that applies to too many files.

The pattern matches the path written in a static import. Code using dynamic `import()` or another alias for the same file needs a check that covers those forms. Inspect the project’s import conventions to see what this configuration can enforce. [ESLint rule documentation](https://eslint.org/docs/latest/rules/no-restricted-imports)

## Make the next edit easy to find

After reading the diagnostic, the agent needs to find the invoice lookup at `#billing`. If the public module exports `findInvoice` and callers use that name, the agent can start with a focused search.

```sh
rg -n '\bfindInvoice\b' src/billing src/http
```

The results give the agent places to look for the definition, existing calls, and tests. If several lookup functions have similar names, a handler that already uses the public API gives the agent a relevant example. Renaming the public function would call for a wider search to find callers outside `src/http`. Let the scope of the edit determine the scope of the search.

## Migrate existing callers in groups you can verify

If several handlers import the private store, a single change to all their import paths can be tempting. A screen that reads one invoice and an export that reads many invoices may use different queries. Switching the export to a single-invoice function could leave it running a separate query for each invoice.

1. **Inventory the current calls.** Use the lint results to find files that import the private path. Group single-invoice and bulk callers, and find the tests that establish the current behavior for each group.
2. **Start with one group of similar callers.** Move one single-invoice handler to `findInvoice`. Verify a successful response and the `404` for a missing invoice. Apply the change to handlers that use the same response contract.
3. **Review the public API for the cases that behave differently.** If the export needs a bulk lookup, inspect its existing query and output before designing a public bulk function. Once that function is available, migrate the remaining callers and have CI block violations.

If turning the rule on as an error would leave unrelated changes blocked by existing violations, a warning can make the affected files visible while the migration is underway. After a team finishes migrating its chosen scope, it can promote the rule to an error there to catch regressions.

## How to choose the first rule

Start with a review comment that has come up several times. Check whether it points to a detectable form of code, which exceptions should be allowed, and whether the diagnostic can give the author an actionable alternative. If each error response is supposed to carry an error code, a rule could check whether a handler calls the shared error helper. A test can verify which code the handler returns for a particular input.

In the billing example, the judgment to automate is straightforward. When an HTTP handler imports the private store, the lint diagnostic points to the public API. Tests or runtime measurements cover successful responses, `404` responses, and the cost of bulk lookups. That leaves reviewers with a more focused set of changes to examine.

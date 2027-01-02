---
title: "Using Linters to Help Coding Agents Follow Team Rules"
description: "Reading notes on Factory’s article, with an ESLint example that enforces a module boundary."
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

A coding agent can implement a feature correctly and still import a module that should stay private. If that dependency comes up in review, the fix arrives a round later. A lint error can point out the line and suggest a public API while the agent is working on the change.

These reading notes summarize the idea in Factory’s article and apply it to a hypothetical JavaScript project.

## What Factory proposes

Alvin Sng recommends documenting the reasons and examples behind team conventions in `AGENTS.md`, then encoding the parts a tool can check as lint rules. Agents can use the diagnostics to revise their changes, and CI can run the same checks. Searchable naming conventions and restrictions on dependencies between modules are two places to apply the idea. [Factory’s original article](https://factory.com/news/using-linters-to-direct-agents)

## An example of enforcing a module boundary

Suppose HTTP handlers call a billing module. Its public API is available at `#billing`, and `#billing/internal/store` is for use inside the billing module. If handlers import the store directly, changing how billing stores invoices can force changes in the HTTP layer.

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

Importing `#billing/internal/store` from `src/http/invoices.js` now reports a lint error. The message directs the agent to look for the relevant function in `#billing`. If the public API lacks that function, the agent can assess whether the billing module should expose it.

This rule checks the path written in the import statement. If a relative path or another alias leads to the same file, cover those paths too or use a rule that checks boundaries based on resolved file locations. [ESLint rule documentation](https://eslint.org/docs/latest/rules/no-restricted-imports)

## Start with a comment that keeps coming up in review

Pick a review comment you have seen more than once and write down one violation and one allowed case. In this example, a handler importing `#billing/internal/store` should fail, and one importing `#billing` should pass. Verify both cases and give the agent the command that runs the check.

Once lint passes, check the behavior of the new call. For example, an automated test can check whether looking up a missing invoice still returns the same HTTP status after switching to the public API. The lint rule checks the dependency boundary, and the test checks the response the user receives.

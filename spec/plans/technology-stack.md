# Technology Stack

## Programming Languages
- JavaScript (CommonJS, `'use strict'`) - Node.js; runtime used for this analysis was v24.11.1 (`node --version`). No `engines` field is declared - Usage: all application and test code.

## Frameworks
- None. Raw Node `http` module.

## Infrastructure
- None defined (no container, IaC or CI config in the repo).

## Build Tools
- npm - scripts only (`start`, `test`); no build or transpile step.

## Testing Tools
- Node built-in test runner (`node --test`) with `node:assert`. Result at analysis time: 1 test, 1 pass, 0 fail.

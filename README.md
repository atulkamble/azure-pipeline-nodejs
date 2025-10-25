# Node.js sample for Azure Pipelines

This repository contains a minimal Node.js project and an `azure-pipelines.yml` suitable for a basic CI pipeline on Azure DevOps.

## What’s included

- `azure-pipelines.yml`: CI pipeline that
  - Uses Ubuntu agent and Node.js 20.x
  - Runs `npm ci` (safe even if no lockfile or deps yet)
  - Runs `npm run build --if-present` and `npm test --if-present`
- Minimal Node app and tests without external dependencies:
  - `src/sum.js` and `src/index.js`
  - `test/run-tests.js` using Node's built-in `assert`
  - `scripts/build.js` creates a `dist/build-info.txt`

## Run locally

```bash
# Start the sample app
npm start

# Run the tiny test suite
npm test

# Produce a minimal build artifact in ./dist/
npm run build
```

## Connect to Azure Pipelines

1. Push this repo to your Azure DevOps project or GitHub connected to Azure Pipelines.
2. In Azure DevOps > Pipelines > New pipeline.
3. Choose your repo and select the existing YAML at `/azure-pipelines.yml` on branch `main`.
4. Save and run. The pipeline will trigger on future pushes/PRs to `main`.

## Optional improvements

- Cache npm between runs using the `Cache@2` task for faster installs.
- Publish `dist/` as a pipeline artifact.
- Add linting or switch to a full test framework (e.g. Jest) as your project grows.

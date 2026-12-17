# Build, Publishing, and CI Workflow

## Overview

This specification describes the repository's build, publishing, and CI pipeline evidence. It combines package scripts, README build stages, Jenkins automation, license metadata, and npm registry configuration.

## Goals

- Install a complete set of EJ2 React sample dependencies.
- Run SEO, build, style, sitemap, and publishing tasks.
- Publish validated sample builds through CI.
- Report CI success or failure.
- Keep package registries and build licenses explicit.

## Input Sources

- `package.json` scripts and dependencies.
- `README.md` build instructions.
- `Jenkinsfile` pipeline stages.
- `.npmrc` registry configuration.
- `license` terms.
- Gulp tasks referenced by npm scripts.

## Exclusions

- Gulp task implementation files were not inspected.
- Jenkins shared Groovy implementation is external to this repository.
- Hosting, CDN, and publication target internals are delegated externally.
- Exact generated artifact names beyond inspected scripts are not claimed.

## Components

- npm scripts for build and CI publishing.
- Gulp task runner.
- Jenkins Groovy pipeline.
- Syncfusion internal package registry.
- Build helpers loaded from an external Gitea repository.
- Public and internal npm dependency configuration.

## Workflow

```text
Clean CI workspace
  -> load shared build scripts
  -> check out repository
  -> install dependencies
  -> run sb-build or build
  -> publish samples
  -> report status
  -> clean workspace
```

## Processing Logic

- `npm run sb-build` runs SEO, PDF/WASM, CDN, style, sitemap, and publish-related Gulp tasks.
- `npm run build` runs EJ2 web-service URL and general build tasks.
- `npm run ci-publish` publishes samples and sends a success report.
- Jenkins loads shared Groovy helpers before project checkout.
- Jenkins marks GitLab commit status as running and then success.
- Failure invokes error handling and a failure mail report.
- Class-sample publishing is present as a commented Jenkins stage.

## Validation Rules

- The internal Syncfusion registry must be available for EJ2 packages.
- Dependency installation must complete before build stages.
- Build stages execute synchronously according to package scripts.
- Publishing occurs only after build and ship stages.
- CI failure follows the pipeline catch path.
- License terms govern use of EJ2 packages.

## Output Structure

- Compiled scripts and styles.
- Locale and sample catalog updates.
- Sitemap output.
- Published sample build and reports.
- CI commit status and mail notification.
- Cleanup of the CI workspace.

## Dependencies

- npm and Gulp.
- Webpack and TypeScript configuration.
- Shared Jenkins build scripts.
- Syncfusion package registries.
- External CDN, PDF/WASM, and publishing helpers.

## Error Handling

- Jenkins catches pipeline exceptions.
- Failure reports invoke `gulp ci-report-mail --option Failure`.
- CI workspaces are deleted after success or failure.
- Build errors are not converted into local sample fallbacks.
- Package registry or missing dependency failures stop installation/build.

## Edge Cases

- `npm run sb-build` includes publish and report tasks not present in local build-only scripts.
- A successful build with publish failure follows the Jenkins catch path.
- An external shared-Groovy helper can change pipeline behavior outside the repository.
- A missing internal registry blocks Syncfusion package installation.
- Commented class publishing is not an active Jenkins stage.
- Failure cleanup must not return a success commit status.

## Evidence Boundaries

- Package scripts and Jenkins stages are locally observed.
- Gulp task internals and shared Groovy scripts are not inspected.
- Deployment destinations and CDN availability are external.
- License restrictions are quoted from repository evidence.

## Regression Considerations

- Verify local build scripts retain required Gulp task order.
- Verify CI build and ship stages execute after installation.
- Verify success and failure commit status calls.
- Verify failure mail uses the failure option.
- Verify workspace cleanup occurs through both pipeline paths.
- Verify package-script task order remains aligned with README documentation.

## Success Criteria

- `npm install` completes against configured registries.
- Build tasks produce the generated browser assets.
- `sb-build` and `build` stages complete in CI.
- Publishing reports success and updates commit status.
- Failure reports and cleanup execute through the catch path.

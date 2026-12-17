# Source, API, and Example Export

## Overview

This specification describes how the sample browser presents source code, API metadata, and externally editable examples. The behavior is implemented in the shared content module and sample registration metadata.

## Goals

- Show demo source in tabs.
- Support class and functional source variants.
- Provide copy and syntax-highlight behavior.
- Display API metadata for registered samples.
- Prepare StackBlitz examples from generated source data.
- Navigate to a standalone new-window version.

## Input Sources

- The current hash identifies control and sample paths.
- `all-routes` supplies route and source metadata.
- Registered sample entries may contain `api` and `sourceFiles`.
- Generated `*-stack.json` files supply StackBlitz input.
- Source files are loaded through AJAX from `src/...` paths.
- API data is loaded from `window.apiList`.

## Exclusions

- Source compilation inside StackBlitz is external and not implemented in this repository.
- The contents of generated route and API JSON were not inspected.
- Individual component APIs are sample metadata, not repository-level contracts.
- The StackBlitz service's response behavior is outside repository control.

## Components

- The SOURCE tab contains class and functional controls.
- CodeMirror provides source highlighting.
- Copy Code reads the active source tab and writes it to the clipboard.
- The API tab contains a data grid of API metadata.
- StackBlitz integration submits a generated form.
- Open New Window opens a standalone demo URL.

## Workflow

```text
Selected route
  -> resolve source files
  -> load TSX/JSX or generated source
  -> populate source tabs
  -> render API data if configured
  -> prepare external example form
```

## Processing Logic

- Source switching resets the source tab to the first item.
- The active implementation mode determines class or functional source items.
- AI and dashboard routes use special source-path handling.
- Source files can come from a sample's `sourceFiles` metadata or generated path rules.
- AJAX loads source and generated StackBlitz JSON.
- The copy action reads the active source code element.
- API data is selected using the control and sample hash segments.
- Open New Window builds a deployment URL from environment and route values.

## Validation Rules

- API content is hidden for mobile viewports.
- API content is hidden when no matching API list exists.
- Source loading requires a matching sample path or valid generated path.
- The StackBlitz action is disabled until generated JSON loads.
- AI routes do not expose the normal desktop StackBlitz setting.
- Invalid route source paths do not switch to another implementation silently.

## Output Structure

- SOURCE displays source file names and highlighted code.
- Hooks and class selectors control implementation variants.
- API renders a paged, editable grid for configured metadata.
- Copy Code writes plain source text to the clipboard.
- StackBlitz and standalone links expose the selected demo externally.

## Dependencies

- AJAX and Tab components.
- CodeMirror modes and themes.
- Syncfusion Grid for API data.
- Generated route and stack metadata.
- Browser clipboard APIs and form submission.

## Error Handling

- Missing source files produce no verified source fallback.
- Missing API metadata hides the API tab rather than showing an error row.
- Clipboard operations follow browser support; no success notification is evidenced.
- StackBlitz generation waits for its generated JSON request.
- External opening may depend on deployment URL configuration.

## Edge Cases

- A route can have functional source only, class source only, or both.
- AI routes use different source-path rules than general samples.
- Source tabs must reset to the first file after route changes.
- API tables must remain hidden on mobile even if metadata exists.
- Copy operations must copy only the active source view.
- Standalone links must preserve theme and route segments.

## Evidence Boundaries

- Shared source-loading behavior is explicit in the content module.
- Generated JSON and route metadata were not inspected.
- External example platforms execute source outside repository control.
- Package API implementation is not reconstructed.

## Regression Considerations

- Verify source file selection after changing routes.
- Verify generated StackBlitz JSON enables the edit action.
- Verify API grid hiding and data source clearing.
- Verify copy text matches the highlighted active tab.
- Verify standalone URLs use the current environment correctly.
- Verify API and source tabs reset to their first relevant state for a new route.

## Success Criteria

- A selected route loads the appropriate source view.
- Hooks and class selectors map to available source variants.
- API data is shown only when configured and the viewport is supported.
- Copy operations copy active source content.
- StackBlitz data is loaded before submission.
- Standalone demo links preserve theme and route context.

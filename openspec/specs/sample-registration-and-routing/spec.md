# Sample Registration and Routing

## Overview

This specification describes how repository samples are registered and converted into browser routes. Registration uses centralized category data plus feature-area configuration arrays.

Evidence comes from `src/common/sample-list.tsx`, representative per-feature configuration arrays, `src/common/leftpane.tsx`, `src/common/component-content.tsx`, and README registration instructions.

## Goals

- Register controls and samples through data rather than hard-coded rendering.
- Produce stable hash routes.
- Group samples under repository-level categories.
- Support list, tree, next, previous, and direct-hash navigation.
- Preserve metadata for names, descriptions, status, API data, and device visibility.

## Input Sources

- `src/common/sample-list.tsx` contains the browser-wide ordered control catalog.
- Feature configuration files export sample-order arrays.
- Each sample entry supplies `path`, `component`, `name`, `order`, and `category`.
- Optional fields include `description`, `api`, `ftName`, `type`, `hideOnDevice`, and accessibility settings.
- The browser hash supplies theme and sample path.

## Exclusions

- Individual component behavior is not specified here.
- The generated route implementation in `all-routes` was not inspected directly.
- External package exports used by sample components are not treated as repository registrations.
- Build-generated source and stack metadata is delegated to build tooling.

## Components

- `samplesList` is the central list of controls and categories.
- Feature `*SampleOrder` arrays are imported into `samplesList`.
- `LeftPane` converts catalog entries into TreeView and ListView data.
- `getSamples` adds navigation attributes and sequential sample order.
- `Content` validates and resolves routes against the registered sample order.

## Workflow

1. A feature exports a sample-order array.
2. `sample-list.tsx` imports the array and adds a control entry.
3. `LeftPane` derives category nodes and control nodes.
4. `getSamples` derives list items and appends paths to `window.sampleOrder`.
5. A tree or list selection updates the location hash.
6. `Content` remounts or updates the matching demo.

```text
Feature config
  -> samplesList entry
  -> category/control tree
  -> sample list
  -> hash route
  -> demo content
```

## Processing Logic

- Feature sample paths follow `<feature>/<sample>`.
- The full hash route follows `#/<theme>/<feature>/<sample>`.
- Category entries determine TreeView hierarchy.
- `hideOnDevice` samples are omitted from mobile catalog data.
- AI paths receive special control-name and SDK-filter handling.
- Selecting a control refreshes the list, while selecting a sample changes the route.
- Hash validation checks whether the route exists in `window.sampleOrder`.

## Validation Rules

- Folder and file names must not contain whitespace; README instructs using hyphens.
- The sample path must match the feature folder and sample file name.
- The sample component name must correspond to the registered `component` value.
- A route can contain only a supported theme segment followed by a registered sample path.
- Unknown routes attempt control-prefix matching before fallback.

## Output Structure

- TreeView shows categories and controls.
- ListView shows samples for the selected control.
- `window.sampleOrder` stores registered sample paths for navigation.
- Hash changes retain the selected theme.
- Navigation metadata may include status badges such as update or preview.

## Dependencies

- React renders navigation components.
- Syncfusion ListView and TreeView render catalog UI.
- Syncfusion DataManager, Query, and DataUtil derive and filter catalog data.
- Browser hash and window state connect navigation to content.

## Error Handling

- Invalid sample routes are redirected to a matching control sample or grid overview.
- Missing control nodes fall back to grid navigation during list selection.
- If a control list has no samples, its list refresh has no effect.
- Unsupported mobile routes redirect rather than displaying unavailable code.

## Edge Cases

- A hash with `.html` suffixes must be normalized by existing API and route logic.
- An AI route may aggregate several feature sample arrays under shared navigation.
- Device filtering must remove hidden samples without changing desktop registration.
- Category duplicate names must not split control entries unpredictably.
- A route without a theme segment must use the initialized theme.
- Missing sample metadata must not prevent route validation.

## Evidence Boundaries

- Feature configuration arrays are data evidence; component internals are external.
- The generated route module was not inspected.
- Build-generated source file metadata is not guaranteed to exist at runtime.
- External package exports are referenced but not reverse-engineered.

## Regression Considerations

- Validate every catalog path against a source route.
- Verify category ordering and status badges remain stable.
- Verify new samples append to sequential navigation.
- Verify hidden-on-device entries are absent only on mobile.
- Verify unknown routes use the tested fallback path.
- Verify route metadata remains stable across theme changes.

## Success Criteria

- Every catalog entry resolves to a valid feature and sample route.
- Tree and list views reflect category and device rules.
- Hash navigation reaches the intended demo.
- Sequential navigation follows the registered and SDK-filtered order.
- Unknown routes produce the documented fallback instead of a blank page.

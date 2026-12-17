# Sample Browser Shell and Navigation

## Overview

This specification describes the repository's central React sample-browser shell. The shell owns device-responsive layout, theme and locale controls, left-side navigation, demo content, source/API tabs, search, SDK filtering, and overlay behavior.

The evidence is from the root package metadata, README, `src/common/index.tsx`, `src/common/leftpane.tsx`, `src/common/component-content.tsx`, and `src/common/sample-base.tsx`.

## Goals

- Present a sample browser with desktop and mobile layouts.
- Navigate between registered controls and samples.
- Preserve the active theme while changing sample routes.
- Provide previous and next sample navigation.
- Display demo, source, and API content in the central content area.
- Expose overlays and settings without losing the current sample context.

## Input Sources

- The location hash is the primary in-page route source.
- `localStorage` supplies prior theme and mouse/touch preferences.
- `window.matchMedia` determines mobile, tablet, and desktop behavior.
- `src/common/sample-list.tsx` supplies the navigation catalog.
- Browser viewport and device detection affect pane and navigation choices.

## Exclusions

- Component implementation details are outside this specification.
- A single control folder is evidence only and not a navigation feature of itself.
- External search-index and AI-service implementations are not defined here.
- Generated build output and deployed hosting behavior are not specified unless evidenced locally.

## Components

- `LeftPane` renders control categories and sample lists.
- `Content` owns the demo, source, and API tab structure.
- `SampleBase` coordinates shared sample mounting completion.
- The right pane contains description, property, demo, source, and API regions.
- Sidebar and popup components provide responsive navigation and settings.

## Workflow

1. The application reads the hash theme and route.
2. Locale, CLDR, license, Ripple, theme, and device settings are initialized.
3. Left navigation and content roots are mounted with React.
4. A hash change identifies the active control and sample.
5. The shell selects the matching navigation item and updates content tabs.
6. Sample content finalizes descriptions, links, navigation state, properties, and overlays.

```text
Location hash
  -> theme/sample path parsing
  -> navigation selection
  -> routed demo mount
  -> shared lifecycle finalization
  -> tabs and overlays updated
```

## Processing Logic

- A hash route is parsed as `#/theme/control/sample`.
- The active theme is selected from the hash, local storage, or the fallback theme.
- Legacy or unsupported themes are redirected through `themesToRedirect`.
- Unknown sample paths attempt to match the requested control to a registered sample.
- If no valid match exists, the shell falls back to `#/tailwind3/grid/overview`.
- Active SDK filtering changes the sample order used by next and previous navigation.
- AI control names may be mapped to the shared AI navigation node.

## Validation Rules

- Navigation paths must exist in `window.sampleOrder`.
- Theme names must be recognized by the theme collection or trigger existing redirect logic.
- Mobile-only samples identified as hidden are removed from the device data source.
- Property panels are shown only when the routed demo contains property markup.
- API tabs are hidden when no API data exists or the viewport is mobile.
- Accessibility actions are hidden on mobile or for configured AI-only routes.

## Output Structure

- The browser shell contains left navigation, central demo content, and right setting/content regions.
- Central content uses DEMO, SOURCE, and API tabs.
- Source content supports class and functional variants where available.
- Navigation reports the active control name and sample name.
- Overlay and loading states are removed after sample finalization.

## Dependencies

- React and React DOM provide rendering.
- React Router is listed as a dependency, but route behavior in the inspected shell is implemented primarily through hash values.
- Syncfusion navigation, list, tab, sidebar, popup, tooltip, data, and base packages provide UI primitives.
- Elasticlunr provides search-index loading support.
- Browser APIs provide hash, storage, media queries, and DOM behavior.

## Error Handling

- Unsupported mobile routes produce a sample toast and redirect to the grid overview.
- Missing property or API regions do not prevent demo rendering.
- Missing control elements must not prevent hash parsing from completing.
- Popup-blocked accessibility reports are reported with a browser alert.
- The repository does not show a global routing error boundary.

## Edge Cases

- An empty or partial hash must resolve through existing initialization and fallback rules.
- A theme-only hash must not be treated as a complete control and sample route.
- Switching between desktop and mobile widths must re-evaluate sidebar and property behavior.
- Switching themes must preserve the control and sample path.
- SDK filtering must not break previous and next boundaries.
- AI route names require mapping to shared navigation behavior.
- Browser back navigation must update the selected list item and active demo.
- Missing source or API metadata must not conceal the demo.

## Evidence Boundaries

- Hash routing behavior is observed in shared TypeScript modules.
- The generated route module is referenced but was not inspected.
- External EJ2 controls provide behavior delegated by package imports.
- Deployed URL and CDN behavior is only partially evidenced.

## Regression Considerations

- Add route validation when navigation data or theme fallbacks change.
- Test mobile, tablet, and desktop pane selection.
- Verify loading-overlay removal after every mount variant.
- Verify previous and next navigation at list boundaries.
- Verify hash changes update descriptions and API tab visibility.

## Success Criteria

- A known hash route displays the registered demo and correct navigation selection.
- Theme changes preserve the control and sample path.
- Unknown routes follow a deterministic fallback.
- Desktop and mobile panes follow viewport rules.
- Demo finalization removes loading and applies navigation state.
- The shell remains operable when optional API or property data is absent.

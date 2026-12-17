# Accessibility Validation and Reporting

## Overview

This specification describes the repository's automated accessibility validation and report generation. It is implemented through shared Axe integration and sample-browser toolbar controls.

## Goals

- Run automated WCAG and Section 508 checks.
- Scope checks to the active demo.
- Apply sample-specific exclusions and ignored failures.
- Generate a separate readable report.
- Show whether each rule passed or failed.

## Input Sources

- Active hash theme and sample path.
- Accessibility configuration attached to registered sample metadata.
- The local Axe bundle at `src/common/accessibility/axe.min.js`.
- The `.sb-demo-section` DOM or document fallback.
- Axe rule tags and violation nodes.

## Exclusions

- Manual accessibility audits are not performed by this module.
- External WCAG guidance is not embedded except for rule classification.
- Component libraries may implement hidden behavior not visible to Axe.
- Report CSS and grid rendering depend on external CDN resources declared in the report.

## Components

- Axe script loader.
- Accessibility configuration resolver.
- Violation filtering logic.
- Report-window writer.
- Toolbar WCAG report button.
- Report summary, metrics, and data grid.

## Workflow

```text
User selects report
  -> load Axe
  -> resolve sample configuration
  -> scan demo DOM
  -> filter ignored nodes
  -> open report window
  -> calculate and render summary
```

## Processing Logic

- The module loads Axe if it is not already on `window`.
- The demo section is preferred as the scan target.
- A sample configuration can exclude nodes or rules.
- Theme-specific ignore settings override or supplement base settings.
- Ignored selectors remove matching violation nodes.
- Rules remaining without nodes are omitted.
- WCAG tags are formatted into conformance labels.
- The report calculates passes, failures, best-practice checks, and a score.

## Validation Rules

- Reports run WCAG 2A, WCAG 2AA, WCAG 2AAA, and Section 508 tags.
- The module matches configured ignored selectors to actual violation targets.
- Mobile viewports hide the report action.
- AI routes hide the report action under shared toolbar rules.
- Popup blockers prevent report generation and produce an alert.

## Output Structure

- A score value.
- Pass, fail, and best-practice counts.
- A grid containing rule ID, description, WCAG level, element, node count, and status.
- A separate browser window containing the report.

## Dependencies

- Local Axe core bundle.
- Registered sample accessibility metadata.
- Browser popup and DOM APIs.
- EJ2 Grid and CSS resources used by the generated report.

## Error Handling

- Script load failure rejects the loader promise.
- Missing Axe reports a failed availability check.
- Report-window creation failure alerts the user.
- Unexpected scan errors are written to console and shown as an alert.
- Popup-blocked report windows do not create a false success state.

## Edge Cases

- A sample can have no accessibility configuration.
- Theme overrides can ignore different selectors for light and dark themes.
- A rule can have passes and no violations.
- Ignored selectors can match nested target elements.
- A report opened by a popup-blocking browser receives an alert.
- Mobile and AI routes hide the report action.
- A theme change must not carry stale report results from another theme.
- A route change must not leave a previous report configuration active.
- The report target must remain inside the current demo section.
- A missing Axe script must produce an explicit failure rather than an empty report.

## Evidence Boundaries

- Axe core and integration code are inspected locally.
- Manual audit data is not present in repository evidence.
- The report loads externally hosted EJ2 CSS and script resources.
- Sample-specific ignore policies must come from registered metadata.

## Regression Considerations

- Verify sample scans remain scoped to the demo section.
- Verify ignored nodes do not remain in the violation grid.
- Verify WCAG tag formatting is deterministic.
- Verify score math includes all observed check categories.
- Verify report output opens only after the scan completes.
- Verify stale route and theme settings are excluded from later report runs.

## Success Criteria

- Axe scans the active demo and not an unrelated page region.
- Theme and sample ignores filter the intended nodes.
- Result counts and score reflect Axe results.
- Report output opens successfully when popups are allowed.
- Toolbar visibility follows device and route restrictions.

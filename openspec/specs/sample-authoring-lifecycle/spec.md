# Sample Authoring Lifecycle

## Overview

This specification defines the implementation conventions shared by React samples in this repository. It is derived from README instructions and representative class and functional implementations inspected during repository analysis.

## Goals

- Standardize sample structure.
- Support class and hooks-based React implementations.
- Mount shared lifecycle behavior after demo rendering.
- Separate demo markup, action text, and detailed description text.
- Reuse common property-pane and style conventions.

## Input Sources

- README sample-authoring instructions.
- `SampleBase` class lifecycle methods.
- Representative class and functional files inspected during repository analysis.
- Feature CSS files imported beside each sample.
- Feature configuration metadata.

## Exclusions

- Control-specific event semantics are not generalized beyond observed conventions.
- External EJ2 package internals are not reconstructed.
- Style implementation inside component CSS is feature evidence, not shared lifecycle behavior.
- Generated JSX and source variants are not modified in this repository.

## Components

- `SampleBase` is the shared class-component lifecycle wrapper.
- Functional samples call `updateSampleSection` or `updateAISampleSection`.
- The `control-pane` element wraps sample presentation.
- The `control-section` element contains the active demo.
- `action-description` provides brief introductory text.
- `description` provides implementation guidance and documentation links.
- `PropertyPane` provides desktop or mobile property rendering.

## Workflow

```text
React sample mount
  -> class componentDidMount or functional useEffect
  -> shared section finalization
  -> deferred navigation and overlay work
  -> custom sample completion hook
```

For class samples, `componentDidMount` calls shared finalization and schedules `rendereComplete`.
For functional samples, `useEffect` calls `updateSampleSection`.
For AI samples, `updateAISampleSection` chooses the AI-specific finalization variant.

## Processing Logic

- Shared finalization renders descriptions and source-browser links.
- It updates component load state, navigation state, and initial scroll position.
- Deferred finalization updates list selection, removes overlays, and checks API data.
- Class samples may implement `rendereComplete` for post-mount control setup.
- Functional samples may use React state and handlers to update rendered content.
- Ripple or control setup may execute after the demo markup exists.

## Validation Rules

- A sample component must extend `SampleBase` in the class style.
- Demo markup must be enclosed by `control-section`.
- Detailed explanatory content must use `id="description"`.
- Action description is placed in `id="action-description"` when present.
- Property-pane markup uses the `PropertyPane` component.
- Feature folders and files must use hyphen-separated names rather than whitespace.

## Output Structure

- Class samples export a named class.
- Functional samples export a default function or component.
- The rendered structure contains a control pane and control section.
- Shared browser code relocates or removes description elements during route updates.
- Component CSS remains colocated with sample TSX files.

## Dependencies

- React and React DOM.
- EJ2 React components and base packages.
- `SampleBase` and shared browser modules.
- Feature-local CSS.

## Error Handling

- Finalization code assumes a routed sample DOM has been rendered.
- Missing description elements are handled without throwing in shared description rendering.
- PropertyPane falls back to a normal in-place panel if no mobile portal exists.
- Finalization is guarded so repeated state updates do not rerun sample setup while rendered.
- External control lifecycle errors are not replaced by sample-shell fallbacks.

## Edge Cases

- A functional sample with no state updates must still call shared finalization.
- A class sample can override `rendereComplete` for post-mount setup.
- Theme changes can rerender content without remounting the routed sample.
- Description relocation must remove stale descriptions for the wrong sample.
- Property panels can appear in desktop or mobile containers depending on viewport.
- Missing action descriptions must not block detailed descriptions.

## Evidence Boundaries

- README and shared lifecycle code define conventions.
- External EJ2 control mount behavior is delegated to package implementations.
- Feature CSS rules are not generalized by this specification.
- Generated source variants were not inspected for every sample.

## Regression Considerations

- Verify class and functional variants have equivalent shell structure.
- Verify repeated mounts do not duplicate descriptions or overlays.
- Verify custom post-mount hooks execute once after DOM setup.
- Verify mobile property portals contain the same child controls.
- Verify route changes remove stale property and API content.
- Verify functional samples do not repeat shared finalization across state updates.
- Verify class samples complete custom post-mount setup after shared setup.
- Verify description links remain scoped to the active sample.

## Success Criteria

- A sample renders inside the standard sample DOM structure.
- Shared descriptions and navigation are finalized after mount.
- Functional and class variants produce equivalent browser behavior.
- Property controls appear in the correct desktop or mobile region.
- Custom completion hooks run after deferred DOM setup.

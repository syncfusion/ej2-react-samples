# Theming, Localization, and Responsive Layout

## Overview

This specification describes theme selection, locale initialization, currency setup, dark-mode switching, and viewport-dependent layout behavior in the shared sample browser.

Evidence is from `src/common/index.tsx`, `src/common/cldr-data`, `src/common/locale-string.ts`, `src/common/property-pane.tsx`, and root configuration files.

## Goals

- Initialize a supported visual theme.
- Preserve theme selection across navigation.
- Support light and dark theme variants.
- Load locale, currency, number, and calendar data.
- Adapt navigation and property panes to desktop and mobile.
- Reduce layout elements that are inappropriate for the active viewport.

## Input Sources

- Hash theme segment.
- `ej2-theme` and `selectedTheme` local-storage values.
- Mouse/touch preference in `ej2-switch`.
- Browser device and media-query detection.
- CLDR JSON data from `src/common/cldr-data`.
- Custom locale strings from `locale-string.ts`.

## Exclusions

- Component theme implementation inside EJ2 packages is external.
- Theme asset generation is described only from build metadata.
- Translation completeness outside bundled locale data is not verified.
- Accessibility contrast decisions are outside this theme specification.

## Components

- Theme selector dropdown and dark/light switch.
- Mobile theme controls.
- Sidebar for desktop and mobile navigation.
- PropertyPane and mobile property portal.
- Mouse/touch setting controls.
- Ripple initialization based on theme and local preference.

## Workflow

1. Read theme and mouse/touch preferences.
2. Load bundled CLDR and locale resources.
3. Set culture and currency defaults.
4. Select theme assets and apply body classes.
5. Build device-specific sidebars and pane controls.
6. Update hash and reload or refresh components when a theme changes.

```text
Preferences + hash
  -> theme and locale initialization
  -> device layout setup
  -> asset loading
  -> component refresh when needed
```

## Processing Logic

- The initial theme comes from the hash, local storage, or a fallback.
- Theme switching updates hash and local storage.
- Dark mode appends or removes the `-dark` suffix.
- High-contrast themes suppress the dark/light control.
- Currency and culture mappings cover observed English, German, Arabic, Chinese, and Swiss-French inputs.
- Mobile and tablet layouts use narrower or overlaying navigation.
- PropertyPane uses a portal on the mobile property host.

## Validation Rules

- Legacy themes follow explicit redirect handling.
- Dark-mode switching only changes the theme suffix for compatible base themes.
- High-contrast and hidden-theme conditions control mobile visibility.
- Mobile property panes require the `.sb-mobile-prop-pane` host.
- Browser viewport breakpoints determine sidebar behavior.
- Theme assets are loaded before or around sample mounting, as implemented in `loadTheme`.

## Output Structure

- Applied theme CSS and body classes.
- Active theme dropdown and mode controls.
- Responsive left, right, and mobile settings panes.
- Culture, locale, and currency state in EJ2 globals.
- Light/dark icon state in desktop and mobile controls.

## Dependencies

- EJ2 base locale and culture APIs.
- CLDR numbering, currency, calendar, and culture JSON.
- React state for theme toggle UI.
- Browser local storage and media queries.
- Theme CSS loaded dynamically.

## Error Handling

- Theme asset load failures are not represented as an application error boundary.
- Missing mobile property hosts fall back to the normal property panel rendering.
- Missing theme local-storage values use the configured fallback.
- Unsupported device routes are redirected for mobile compatibility.

## Edge Cases

- A dark theme is identified by the `-dark` suffix.
- High-contrast themes must suppress incompatible mode controls.
- Switching to a legacy theme may trigger an existing redirect.
- Theme switching may refresh only chart-like controls instead of remounting all demos.
- Mobile property panes require the correct portal host.
- Missing culture or currency data must not be invented in this specification.

## Evidence Boundaries

- CLDR JSON is present for selected cultures and supplemental data.
- Locale strings are loaded through EJ2 localization APIs.
- Theme asset generation is delegated to Gulp tasks not inspected here.
- External EJ2 component theme behavior is not reconstructed.

## Regression Considerations

- Verify fallback theme selection on an empty hash and storage state.
- Verify dark/light suffix updates preserve the route.
- Verify mobile, tablet, and desktop breakpoints.
- Verify culture and currency initialization on startup.
- Verify property portal behavior on resize and route changes.

## Success Criteria

- Initial routes show the selected or fallback theme.
- Theme changes preserve the sample path.
- Culture data is initialized before dependent components render.
- Desktop and mobile layouts respond to viewport breakpoints.
- Property controls move to the mobile host when required.

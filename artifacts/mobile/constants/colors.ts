/**
 * Semantic design tokens for the mobile app.
 *
 * These tokens mirror the naming conventions used in web artifacts (index.css)
 * so that multi-artifact projects share a cohesive visual identity.
 *
 * Replace the placeholder values below with values that match the project's
 * brand. If a sibling web artifact exists, read its index.css and convert the
 * HSL values to hex so both artifacts use the same palette.
 *
 * To add dark mode, add a `dark` key with the same token names.
 * The useColors() hook will automatically pick it up.
 */

const colors = {
  light: {
    // Legacy aliases (kept for backward compatibility)
    text: '#142630',
    tint: '#087F78',

    // Core surfaces
    background: '#F4F7F5',
    foreground: '#142630',

    // Cards / elevated surfaces
    card: '#FFFFFF',
    cardForeground: '#142630',

    // Primary action color (buttons, links, active states)
    primary: '#087F78',
    primaryForeground: '#FFFFFF',

    // Secondary / less-emphasis interactive surfaces
    secondary: '#E8EFEC',
    secondaryForeground: '#203831',

    // Muted / subdued elements (dividers, timestamps, placeholders)
    muted: '#E8EFEC',
    mutedForeground: '#62736F',

    // Accent highlights (badges, selected items, focus rings)
    accent: '#F0B568',
    accentForeground: '#52371B',

    // Destructive actions (delete, error states)
    destructive: '#B84238',
    destructiveForeground: '#FFFFFF',

    // Borders and input outlines
    border: '#D8E2DE',
    input: '#D8E2DE',
  },
  dark: {
    text: '#E9F1EE',
    tint: '#68D3C4',
    background: '#101A1E',
    foreground: '#E9F1EE',
    card: '#1A292E',
    cardForeground: '#E9F1EE',
    primary: '#68D3C4',
    primaryForeground: '#102321',
    secondary: '#203238',
    secondaryForeground: '#D5E4DF',
    muted: '#203238',
    mutedForeground: '#9BAEAA',
    accent: '#F0B568',
    accentForeground: '#382A17',
    destructive: '#F07A6D',
    destructiveForeground: '#30110E',
    border: '#304247',
    input: '#304247',
  },

  // Border radius (in px). Sync from the sibling web artifact's --radius
  // CSS variable. This value applies to cards, buttons, inputs, and modals.
  radius: 8,
};

export default colors;

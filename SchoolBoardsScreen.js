// src/theme/theme.js
// Central place for all colors, spacing, and shared text styles.
// Edit here to re-theme the whole app.

export const colors = {
  navy: "#16285C",
  navyLight: "#22366F",
  marigold: "#F5A623",
  amber: "#E0791A",
  cream: "#FBF7EE",
  white: "#FFFFFF",
  textDark: "#1E2433",
  textMuted: "#5C6378",
  border: "#E7DFCF",
  success: "#2E7D32",
  error: "#C0392B",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 14,
  lg: 20,
  pill: 999,
};

export const typography = {
  h1: { fontSize: 28, fontWeight: "800", color: colors.navy },
  h2: { fontSize: 22, fontWeight: "700", color: colors.navy },
  h3: { fontSize: 18, fontWeight: "700", color: colors.navy },
  body: { fontSize: 15, fontWeight: "400", color: colors.textDark, lineHeight: 22 },
  bodyMuted: { fontSize: 14, fontWeight: "400", color: colors.textMuted, lineHeight: 20 },
  label: { fontSize: 13, fontWeight: "600", color: colors.navy },
  button: { fontSize: 16, fontWeight: "700", color: colors.white },
};

export const shadow = {
  card: {
    shadowColor: "#16285C",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
};

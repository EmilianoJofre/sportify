export const theme = {
  colors: {
    primary: "#D0D6E0",
    accent: "#5E6AD2",
    background: "#08090A",
    textPrimary: "#D0D6E0",
    textSecondary: "#8B93A7",
    link: "#5E6AD2",
    border: "#1B1F27",
    surface: "#0D0F12",
    surfaceRaised: "#111318",
    surfaceMuted: "#0B0D10",
    success: "#4EA77A",
    danger: "#D75E5E"
  },
  spacing: {
    unit: 8,
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    xxl: "48px"
  },
  typography: {
    body: {
      family: "Inter, ui-sans-serif, system-ui, sans-serif",
      size: "15px",
      lineHeight: "1.6"
    },
    heading: {
      family: '"SF Pro Display", "Inter", ui-sans-serif, system-ui, sans-serif'
    },
    h1: {
      size: "64px",
      lineHeight: "1",
      letterSpacing: "-0.04em"
    },
    h2: {
      size: "48px",
      lineHeight: "1.05",
      letterSpacing: "-0.035em"
    }
  },
  radius: {
    sm: "2px",
    md: "2px",
    lg: "2px"
  }
} as const;

export const chartTheme = {
  grid: "rgba(208, 214, 224, 0.08)",
  axis: "rgba(208, 214, 224, 0.45)",
  tooltipBackground: "#111318",
  tooltipBorder: "#1B1F27",
  accent: "#5E6AD2",
  accentSoft: "rgba(94, 106, 210, 0.26)",
  secondary: "rgba(208, 214, 224, 0.65)",
  success: "#4EA77A",
  danger: "#D75E5E"
} as const;

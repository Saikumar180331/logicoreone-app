import { createTheme } from "@mui/material/styles";
import type { PaletteMode } from "@mui/material";

export const createAppTheme = (mode: PaletteMode) =>
  createTheme({
    palette: {
      mode,

      primary: {
        main: "#2563EB",
        dark: "#1D4ED8",
        light: "#60A5FA",
      },

      secondary: {
        main: "#7C3AED",
      },

      background: {
        default:
          mode === "light" ? "#F8FAFC" : "#07111F",

        paper:
          mode === "light" ? "#FFFFFF" : "#0F172A",
      },

      text: {
        primary:
          mode === "light" ? "#0F172A" : "#F8FAFC",

        secondary:
          mode === "light" ? "#64748B" : "#94A3B8",
      },
    },

    typography: {
      fontFamily:
        '"Inter", "Roboto", "Arial", sans-serif',

      h1: {
        fontWeight: 800,
      },

      h2: {
        fontWeight: 800,
      },

      h3: {
        fontWeight: 700,
      },

      h4: {
        fontWeight: 700,
      },

      button: {
        textTransform: "none",
        fontWeight: 600,
      },
    },

    shape: {
      borderRadius: 14,
    },

    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            paddingLeft: 22,
            paddingRight: 22,
            paddingTop: 10,
            paddingBottom: 10,
          },
        },
      },

      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 18,
          },
        },
      },
    },
  });
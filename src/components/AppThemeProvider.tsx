import { useMemo } from "react";

import {
  CssBaseline,
  ThemeProvider,
} from "@mui/material";

import type { ReactNode } from "react";

import { createAppTheme } from "../theme/theme";
import { useAppStore } from "../store/useAppStore";

interface AppThemeProviderProps {
  children: ReactNode;
}

function AppThemeProvider({
  children,
}: AppThemeProviderProps) {
  const themeMode = useAppStore(
    (state) => state.themeMode
  );

  const theme = useMemo(
    () => createAppTheme(themeMode),
    [themeMode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {children}
    </ThemeProvider>
  );
}

export default AppThemeProvider;
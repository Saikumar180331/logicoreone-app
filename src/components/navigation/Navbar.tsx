import {
  AppBar,
  Box,
  Button,
  Container,
  IconButton,
  Toolbar,
  Tooltip,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { Link as RouterLink, useLocation } from "react-router-dom";

import MobileMenu from "./MobileMenu";
import logicoreLogo from "../../assets/logos/logicore-logo.png";
import { useAppStore } from "../../store/useAppStore";
import { COMPANY_NAME, NAV_ITEMS } from "../../utils/constants";

function Navbar() {
  const location = useLocation();
  const openMobileMenu = useAppStore((state) => state.openMobileMenu);
  const themeMode = useAppStore((state) => state.themeMode);
  const toggleTheme = useAppStore((state) => state.toggleTheme);

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: (theme) =>
            alpha(theme.palette.background.paper, theme.palette.mode === "dark" ? 0.82 : 0.86),
          color: "text.primary",
          borderBottom: "1px solid",
          borderColor: "divider",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 64, md: 78 },
              display: "flex",
              alignItems: "center",
              gap: { xs: 0.75, sm: 2 },
            }}
          >
            {/* LogicoreOne Brand Logo */}
            <Box
              component={RouterLink}
              to="/"
              aria-label={`${COMPANY_NAME} Home`}
              sx={{
                display: "inline-flex",
                alignItems: "center",
                textDecoration: "none",
                flexShrink: 0,
                mr: { xs: "auto", md: 3 },
                borderRadius: 2,
                px: (theme) => (theme.palette.mode === "dark" ? 1.2 : 0),
                py: (theme) => (theme.palette.mode === "dark" ? 0.5 : 0),
                backgroundColor: (theme) =>
                  theme.palette.mode === "dark" ? "#FFFFFF" : "transparent",
                boxShadow: (theme) =>
                  theme.palette.mode === "dark"
                    ? "0 4px 16px rgba(0, 0, 0, 0.28)"
                    : "none",
                transition: "background-color 0.2s ease, padding 0.2s ease",
              }}
            >
              <Box
                component="img"
                src={logicoreLogo}
                alt={COMPANY_NAME}
                sx={{
                  display: "block",
                  width: "auto",
                  height: { xs: 38, sm: 48, md: 56 },
                  maxWidth: { xs: 148, sm: 205, md: 245 },
                  objectFit: "contain",
                }}
              />
            </Box>

            {/* Desktop Navigation */}
            <Box
              component="nav"
              aria-label="Primary navigation"
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                justifyContent: "flex-end",
                gap: 0.5,
                ml: "auto",
              }}
            >
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.path === "/"
                    ? location.pathname === "/"
                    : location.pathname.startsWith(item.path);

                return (
                  <Button
                    key={item.path}
                    component={RouterLink}
                    to={item.path}
                    aria-current={isActive ? "page" : undefined}
                    sx={{
                      position: "relative",
                      color: isActive ? "primary.main" : "text.primary",
                      fontWeight: isActive ? 700 : 600,
                      px: 1.5,
                      py: 1,
                      whiteSpace: "nowrap",
                      "&:hover": {
                        color: "primary.main",
                        backgroundColor: "action.hover",
                      },
                      "&::after": {
                        content: '""',
                        position: "absolute",
                        left: "20%",
                        right: "20%",
                        bottom: 2,
                        height: 2,
                        borderRadius: 2,
                        backgroundColor: "primary.main",
                        transform: isActive ? "scaleX(1)" : "scaleX(0)",
                        transition: "transform 0.25s ease",
                      },
                      "&:hover::after": {
                        transform: "scaleX(1)",
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Box>

            {/* Theme Toggle */}
            <Tooltip
              title={
                themeMode === "light" ? "Switch to dark mode" : "Switch to light mode"
              }
            >
              <IconButton
                onClick={toggleTheme}
                aria-label={
                  themeMode === "light"
                    ? "Switch to dark mode"
                    : "Switch to light mode"
                }
                sx={{
                  ml: { xs: 0, md: 1 },
                  color: "text.primary",
                  backgroundColor: "action.hover",
                  border: "1px solid",
                  borderColor: "divider",
                  "&:hover": {
                    backgroundColor: "action.selected",
                    color: "primary.main",
                  },
                }}
              >
                {themeMode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
              </IconButton>
            </Tooltip>

            {/* Mobile Menu Button */}
            <IconButton
              onClick={openMobileMenu}
              aria-label="Open navigation menu"
              sx={{
                display: { xs: "flex", md: "none" },
                color: "text.primary",
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "action.hover",
                "&:hover": {
                  backgroundColor: "action.selected",
                },
              }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <MobileMenu />
    </>
  );
}

export default Navbar;

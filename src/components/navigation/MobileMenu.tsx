import {
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useLocation, useNavigate } from "react-router-dom";

import logicoreLogo from "../../assets/logos/logicore-logo.png";
import { COMPANY_NAME, NAV_ITEMS } from "../../utils/constants";
import { useAppStore } from "../../store/useAppStore";

function MobileMenu() {
  const navigate = useNavigate();
  const location = useLocation();
  const mobileMenuOpen = useAppStore((state) => state.mobileMenuOpen);
  const closeMobileMenu = useAppStore((state) => state.closeMobileMenu);

  const handleNavigation = (path: string) => {
    navigate(path);
    closeMobileMenu();
  };

  return (
    <Drawer anchor="right" open={mobileMenuOpen} onClose={closeMobileMenu}>
      <Box
        sx={{
          width: 280,
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box
          sx={{
            px: 2.5,
            py: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              borderRadius: 2,
              px: (theme) => (theme.palette.mode === "dark" ? 1.1 : 0),
              py: (theme) => (theme.palette.mode === "dark" ? 0.5 : 0),
              backgroundColor: (theme) =>
                theme.palette.mode === "dark" ? "#FFFFFF" : "transparent",
            }}
          >
            <Box
              component="img"
              src={logicoreLogo}
              alt={COMPANY_NAME}
              sx={{
                display: "block",
                width: "auto",
                height: 42,
                maxWidth: 165,
                objectFit: "contain",
              }}
            />
          </Box>
          <IconButton onClick={closeMobileMenu} aria-label="Close navigation menu">
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider />

        <List sx={{ px: 1.5, pt: 2 }}>
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.path === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.path);

            return (
              <ListItemButton
                key={item.path}
                selected={isActive}
                aria-current={isActive ? "page" : undefined}
                onClick={() => handleNavigation(item.path)}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  "&.Mui-selected": {
                    color: "primary.main",
                    backgroundColor: "action.selected",
                  },
                }}
              >
                <ListItemText
                  primary={item.label}
                  slotProps={{
                    primary: {
                      sx: {
                        fontWeight: isActive ? 700 : 600,
                      },
                    },
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>
      </Box>
    </Drawer>
  );
}

export default MobileMenu;

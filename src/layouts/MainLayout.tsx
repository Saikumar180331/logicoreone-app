import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

import Navbar from "../components/navigation/Navbar";
import Footer from "../components/Footer";
import LogicoreAssist from "../components/chat/LogicoreAssist";

function MainLayout() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        overflowX: "clip",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        component="a"
        href="#main-content"
        sx={{
          position: "absolute",
          left: -9999,
          top: "auto",
          width: 1,
          height: 1,
          overflow: "hidden",
          zIndex: 2000,
          "&:focus": {
            position: "fixed",
            top: 12,
            left: 12,
            width: "auto",
            height: "auto",
            px: 2.5,
            py: 1.2,
            borderRadius: 2,
            backgroundColor: "primary.main",
            color: "#FFFFFF",
            fontWeight: 700,
            textDecoration: "none",
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          },
        }}
      >
        Skip to main content
      </Box>

      <Navbar />

      <Box
        component="main"
        id="main-content"
        sx={{ flexGrow: 1, width: "100%", minWidth: 0, overflowX: "clip" }}
      >
        <Outlet />
      </Box>

      <Footer />

      <LogicoreAssist />
    </Box>
  );
}

export default MainLayout;

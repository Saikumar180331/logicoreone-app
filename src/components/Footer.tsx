import { Box, Container, Divider, Link, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

import logicoreLogo from "../assets/logos/logicore-logo.png";
import {
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_NAME,
  NAV_ITEMS,
} from "../utils/constants";

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#07111F",
        color: "white",
        pt: 8,
        pb: 3,
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "2fr 1fr 1fr",
            },
            gap: 6,
            mb: 6,
          }}
        >
          {/* Company Information */}
          <Box>
            <Box
              component={RouterLink}
              to="/"
              aria-label={`${COMPANY_NAME} Home`}
              sx={{
                display: "inline-flex",
                alignItems: "center",
                mb: 2.5,
                px: 1.5,
                py: 0.8,
                borderRadius: 2.5,
                backgroundColor: "#FFFFFF",
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.28)",
                textDecoration: "none",
              }}
            >
              <Box
                component="img"
                src={logicoreLogo}
                alt={COMPANY_NAME}
                sx={{
                  display: "block",
                  width: "auto",
                  height: { xs: 48, md: 58 },
                  maxWidth: { xs: 190, md: 230 },
                  objectFit: "contain",
                }}
              />
            </Box>

            <Typography
              sx={{
                color: "#94A3B8",
                maxWidth: 460,
                lineHeight: 1.8,
              }}
            >
              Building intelligent AI solutions, automation platforms, data
              applications, and modern software for businesses.
            </Typography>
          </Box>

          {/* Quick Links */}
          <Box>
            <Typography sx={{ fontWeight: 700, mb: 2 }}>
              Quick Links
            </Typography>

            {NAV_ITEMS.map((item) => (
              <Box
                key={item.path}
                component={RouterLink}
                to={item.path}
                sx={{
                  display: "block",
                  textDecoration: "none",
                  color: "#94A3B8",
                  mb: 1.2,
                  transition: "color 0.2s ease",
                  "&:hover": {
                    color: "#FFFFFF",
                  },
                }}
              >
                {item.label}
              </Box>
            ))}
          </Box>

          {/* Contact Information */}
          <Box>
            <Typography sx={{ fontWeight: 700, mb: 2 }}>
              Contact
            </Typography>

            <Link
              href={`mailto:${COMPANY_EMAIL}`}
              underline="hover"
              sx={{
                display: "inline-block",
                color: "#CBD5E1",
                mb: 2,
                "&:hover": {
                  color: "#60A5FA",
                },
              }}
            >
              {COMPANY_EMAIL}
            </Link>

            <Typography
              sx={{
                color: "#94A3B8",
                fontSize: "0.92rem",
                lineHeight: 1.7,
              }}
            >
              {COMPANY_ADDRESS.street}
              <br />
              {COMPANY_ADDRESS.cityStateZip}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ borderColor: "#1E293B" }} />

        <Typography
          sx={{
            textAlign: "center",
            color: "#94A3B8",
            mt: 3,
            fontSize: "0.9rem",
          }}
        >
          © {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;

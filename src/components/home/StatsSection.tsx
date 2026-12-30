import {
  Box,
  Container,
  Typography,
} from "@mui/material";

import { motion } from "framer-motion";

const stats = [
  {
    value: "AI",
    label: "Driven Solutions",
  },
  {
    value: "24/7",
    label: "Automation",
  },
  {
    value: "End-to-End",
    label: "Engineering",
  },
  {
    value: "Scalable",
    label: "Architecture",
  },
  {
    value: "Future-Ready",
    label: "Business Innovation",
  },
];

function StatsSection() {
  return (
    <Box
      sx={{
        background:
          "linear-gradient(180deg,#020617,#07111F)",

        py: 6,

        overflowX: "clip",

        borderTop:
          "1px solid rgba(255,255,255,0.08)",

        borderBottom:
          "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "grid",

            gridTemplateColumns: {
              xs: "repeat(2, 1fr)",
              sm: "repeat(3, 1fr)",
              md: "repeat(5, 1fr)",
            },

            gap: 2,
          }}
        >
          {stats.map((stat, index) => (
            <Box
              key={stat.label}
              component={motion.div}
              initial={{
                opacity: 0,
                y: 25,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.1,
              }}
              sx={{
                gridColumn:
                  index === stats.length - 1
                    ? { xs: "1 / -1", sm: "auto" }
                    : "auto",

                minWidth: 0,
                height: "100%",

                display: "flex",
                flexDirection: "column",
                justifyContent: "center",

                p: { xs: 1.8, md: 3 },

                textAlign: "center",

                borderRadius: 3,

                background:
                  "rgba(15,23,42,0.55)",

                border:
                  "1px solid rgba(148,163,184,0.14)",

                backdropFilter:
                  "blur(15px)",
              }}
            >
              <Typography
                sx={{
                  color: "#38BDF8",

                  fontSize: {
                    xs: "1.45rem",
                    md: "clamp(1.45rem, 2.0vw, 2.15rem)",
                  },

                  lineHeight: 1.15,
                  fontWeight: 800,
                  overflowWrap: "break-word",
                }}
              >
                {stat.value}
              </Typography>

              <Typography
                sx={{
                  color: "#CBD5E1",

                  mt: 1,

                  fontSize: "0.9rem",
                  lineHeight: 1.4,
                  overflowWrap: "break-word",
                }}
              >
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

export default StatsSection;
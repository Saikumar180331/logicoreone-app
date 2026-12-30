import {
  Box,
  Typography,
} from "@mui/material";

import { motion } from "framer-motion";

const techItems = [
  "React",
  "Python",
  "AI",
  "LLM",
  "RAG",
  "API",
];

function FloatingTechScene() {
  return (
    <Box
      sx={{
        position: "relative",

        height: {
          xs: 400,
          md: 480,
        },

        maxWidth: 600,

        mx: "auto",

        perspective: "1000px",
      }}
    >
      {/* Center Core */}
      <Box
        sx={{
          position: "absolute",
          top: "32%",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        <Box
          component={motion.div}
          animate={{
            y: [0, -12, 0],
            rotateY: [0, 8, 0, -8, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          sx={{
            width: 170,
            height: 170,
            borderRadius: 5,
            background: "linear-gradient(145deg,#2563EB,#7C3AED)",
            boxShadow: "0 35px 80px rgba(37,99,235,0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#FFFFFF",
            border: "1px solid rgba(255,255,255,0.25)",
          }}
        >
          <Typography
            sx={{
              fontSize: "2.5rem",
              fontWeight: 800,
            }}
          >
            AI
          </Typography>
        </Box>
      </Box>

      {techItems.map(
        (technology, index) => {
          const positions = [
            {
              top: "4%",
              left: "12%",
            },
            {
              top: "6%",
              right: "8%",
            },
            {
              top: "45%",
              left: "2%",
            },
            {
              top: "48%",
              right: "1%",
            },
            {
              bottom: "3%",
              left: "12%",
            },
            {
              bottom: "5%",
              right: "12%",
            },
          ];

          const position =
            positions[index];

          return (
            <Box
              key={technology}
              component={motion.div}
              animate={{
                y: [
                  0,
                  index % 2 === 0
                    ? -14
                    : 14,
                  0,
                ],

                rotate: [
                  0,
                  index % 2 === 0
                    ? 3
                    : -3,
                  0,
                ],
              }}
              transition={{
                duration:
                  4 + index * 0.3,

                repeat: Infinity,

                ease: "easeInOut",
              }}
              sx={{
                position: "absolute",

                ...position,

                width: {
                  xs: 110,
                  md: 135,
                },

                height: {
                  xs: 70,
                  md: 82,
                },

                borderRadius: 3,

                backgroundColor:
                  "background.paper",

                border:
                  "1px solid",

                borderColor:
                  "divider",

                boxShadow:
                  "0 18px 45px rgba(15,23,42,0.15)",

                display: "flex",

                alignItems:
                  "center",

                justifyContent:
                  "center",
              }}
            >
              <Typography
                sx={{
                  fontWeight: 700,

                  color:
                    "text.primary",
                }}
              >
                {technology}
              </Typography>
            </Box>
          );
        }
      )}
    </Box>
  );
}

export default FloatingTechScene;
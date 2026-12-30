import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";

function AIOrb3D() {
  return (
    <Box
      sx={{
        position: "relative",
        width: {
          xs: 280,
          sm: 340,
          md: 420,
        },
        height: {
          xs: 280,
          sm: 340,
          md: 420,
        },
        mx: "auto",
        perspective: "1000px",
      }}
    >
      {/* Outer glowing ring */}
      <Box
        component={motion.div}
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "linear",
        }}
        sx={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          border: "2px solid rgba(96,165,250,0.35)",
          boxShadow:
            "0 0 80px rgba(37,99,235,0.28)",
        }}
      />

      {/* Second ring */}
      <Box
        sx={{
          position: "absolute",
          inset: "12%",
          transform: "rotateX(65deg)",
          transformStyle: "preserve-3d",
        }}
      >
        <Box
          component={motion.div}
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
          sx={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            border: "2px dashed rgba(167,139,250,0.5)",
          }}
        />
      </Box>

      {/* Main sphere */}
      <Box
        component={motion.div}
        animate={{
          y: [0, -14, 0],
          rotateY: [0, 10, 0, -10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        sx={{
          position: "absolute",
          inset: "20%",
          borderRadius: "50%",

          background:
            "radial-gradient(circle at 30% 30%, #67E8F9 0%, #2563EB 35%, #7C3AED 70%, #020617 100%)",

          boxShadow:
            "0 25px 90px rgba(37,99,235,0.55)",

          display: "flex",
          alignItems: "center",
          justifyContent: "center",

          border:
            "1px solid rgba(255,255,255,0.25)",
        }}
      >
        <Typography
          sx={{
            color: "#FFFFFF",
            fontSize: {
              xs: "2.5rem",
              md: "3.6rem",
            },
            fontWeight: 800,
            textShadow:
              "0 0 25px rgba(255,255,255,0.6)",
          }}
        >
          AI
        </Typography>
      </Box>

      {/* Floating Node 1 */}
      <Box
        component={motion.div}
        animate={{
          y: [0, -15, 0],
          x: [0, 8, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        sx={{
          position: "absolute",
          top: "8%",
          left: "12%",
          width: 18,
          height: 18,
          borderRadius: "50%",
          backgroundColor: "#22D3EE",
          boxShadow:
            "0 0 25px rgba(34,211,238,0.8)",
        }}
      />

      {/* Floating Node 2 */}
      <Box
        component={motion.div}
        animate={{
          y: [0, 14, 0],
          x: [0, -10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        sx={{
          position: "absolute",
          bottom: "12%",
          right: "8%",
          width: 22,
          height: 22,
          borderRadius: "50%",
          backgroundColor: "#A78BFA",
          boxShadow:
            "0 0 30px rgba(167,139,250,0.8)",
        }}
      />
    </Box>
  );
}

export default AIOrb3D;
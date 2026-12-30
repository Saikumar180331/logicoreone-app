import { Box, CircularProgress } from "@mui/material";

function LoadingSpinner() {
  return (
    <Box
      sx={{
        minHeight: 300,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <CircularProgress />
    </Box>
  );
}

export default LoadingSpinner;
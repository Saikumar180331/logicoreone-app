import {
  Box,
  Typography,
} from "@mui/material";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  center?: boolean;
  component?: "h2" | "h3" | "h4";
}

function SectionTitle({
  title,
  subtitle,
  center = true,
  component = "h2",
}: SectionTitleProps) {
  return (
    <Box
      sx={{
        textAlign: center ? "center" : "left",
        maxWidth: 720,
        mx: center ? "auto" : 0,
        mb: 6,
      }}
    >
      <Typography
        component={component}
        variant="h3"
        sx={{
          color: "text.primary",
          fontSize: {
            xs: "2rem",
            md: "2.7rem",
          },
          fontWeight: 700,
          mb: 2,
        }}
      >
        {title}
      </Typography>

      {subtitle && (
        <Typography
          sx={{
            color: "text.secondary",
            fontSize: "1.05rem",
            lineHeight: 1.8,
          }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}

export default SectionTitle;
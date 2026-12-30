import { Button } from "@mui/material";
import type { ButtonProps } from "@mui/material";

function PrimaryButton(props: ButtonProps) {
  return (
    <Button
      variant="contained"
      size="large"
      {...props}
      sx={{
        px: 3,
        py: 1.4,
        ...props.sx,
      }}
    />
  );
}

export default PrimaryButton;
import { Button, Box, CircularProgress } from "@mui/material";

function LoadMoreButton({ onClick, loading }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
      <Button
        variant="outlined"
        color="primary"
        onClick={onClick}
        disabled={loading}
        sx={{ fontFamily: "'Space Mono', monospace" }}
      >
        {loading ? <CircularProgress size={20} /> : "Завантажити ще"}
      </Button>
    </Box>
  );
}

export default LoadMoreButton;
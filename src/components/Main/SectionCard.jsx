import { Box, Typography } from "@mui/material";

function SectionCard({ title, description, color }) {
  return (
    <Box
      sx={{
        flex: 1,
        border: "1px solid",
        borderColor: "divider",
        padding: 4,
        transition: "border-color 0.3s, box-shadow 0.3s",
        "&:hover": {
          borderColor: color,
          boxShadow: `0 0 24px -8px ${color}80`,
        },
        height: "30vh",
        
      }}
    >
      <Typography
        sx={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "35px",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          color: color,
          marginBottom: 1,
        }}
      >
        {title}
      </Typography>

      <Typography
        sx={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "25px",
          color: "text.secondary",
        }}
      >
        {description}
      </Typography>
    </Box>
  );
}

export default SectionCard;

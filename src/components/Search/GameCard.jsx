import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

function GameCard({ game }) {
  const navigate = useNavigate();

  return (
    <Box
      onClick={() => navigate(`/game/${game.id}`)}
      sx={{
        cursor: "pointer",
        border: "1px solid",
        borderColor: "divider",
        overflow: "hidden",
        transition: "border-color 0.3s, box-shadow 0.3s",
        "&:hover": {
          borderColor: "primary.main",
          boxShadow: "0 0 24px -8px rgba(255,46,140,0.5)",
        },
      }}
    >
      <Box
        component="img"
        src={game.background_image}
        alt={game.name}
        sx={{ width: "100%", height: "160px", objectFit: "cover", display: "block" }}
      />
      <Box sx={{ p: 2 }}>
        <Typography sx={{ fontFamily: "'Space Mono', monospace", fontSize: "15px", fontWeight: 700 }}>
          {game.name}
        </Typography>
        <Typography sx={{ fontSize: "13px", color: "text.secondary", mt: 0.5 }}>
          ★ {game.rating} · {game.released}
        </Typography>
      </Box>
    </Box>
  );
}

export default GameCard;
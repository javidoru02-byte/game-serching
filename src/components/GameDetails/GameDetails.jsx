import { useParams } from "react-router-dom";
import { Box, Typography, CircularProgress } from "@mui/material";
import { useGetGameDetailsQuery } from "../../store/api/GamesApi";

function GameDetails() {
  const { id } = useParams();
  const { data: game, isLoading, error } = useGetGameDetailsQuery(id);

  if (isLoading) return <CircularProgress sx={{ m: 4 }} />;
  if (error) return <Box sx={{ p: 4 }}>Гру не знайдено</Box>;

  return (
    <Box sx={{ px: { xs: 3, md: "5vw" }, py: 4 }}>
      <Typography
        sx={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "28px",
          fontWeight: 700,
        }}
      >
        {game.name}
        ||| скоро тут буде більше інформації
      </Typography>
    </Box>
  );
}

export default GameDetails;

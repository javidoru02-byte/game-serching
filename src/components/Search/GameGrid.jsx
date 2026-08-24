import { Box } from "@mui/material";
import GameCard from "./GameCard";

function GameGrid({ games }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          md: "repeat(3, 1fr)",
          lg: "repeat(4, 1fr)",
        },
        gap: 3,
        mt: 4,
      }}
    >
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </Box>
  );
}

export default GameGrid;
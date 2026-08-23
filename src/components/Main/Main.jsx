import { Box } from "@mui/material";
import WelcomeBlock from "./WelcomeBlock";
import SectionCard from "./SectionCard";
import { sectionCards } from "../../constant/sectionCard";

function Main() {
  return (
    <Box sx={{ width: "100%", flex: 1 }}>
      <WelcomeBlock />

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: 3,
          mx: 2.5,
          py: 4,
          flex: 1,
        }}
      >
        {sectionCards.map((card) => (
          <SectionCard key={card.title} {...card} />
        ))}
      </Box>
    </Box>
  );
}

export default Main;

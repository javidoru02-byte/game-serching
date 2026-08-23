import { Typography } from "@mui/material";

const welcomeStyle = {
  fontFamily: "'Space Mono', monospace",
  fontSize: "24px",
  letterSpacing: "0.08em",
  border: "1px solid ",
  borderColor: "divider",
  transition: "border-color 0.3s, box-shadow 0.3s",
  "&:hover": {
    border: "1px solid",
    borderColor: "primary.main",
  },
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "justify",
  textAlignLast: "center",
  padding: "20px",
  mx: 2.5,
  height: "30vh",
};

function WelcomeBlock() {
  return (
    <Typography sx={welcomeStyle}>
      Ласкаво просимо до нашого ігрового хабу! Тут ти завжди будеш у курсі
      найгарячіших новин ігрової індустрії, дізнаєшся цікаві деталі про улюблені
      проєкти та знайдеш нові хіти для вечірнього геймінгу. Збирай власну
      колекцію ігор, додавай бажане до списків і просто кайфуй від атмосфери.
    </Typography>
  );
}

export default WelcomeBlock;

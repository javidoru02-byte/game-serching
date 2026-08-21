import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#0a0b12",
      paper: "#12141f",
    },
    primary: { main: "#ff2e8c" },
    secondary: { main: "#26f0e9" },
    warning: { main: "#ffb627" },
    text: {
      primary: "#e8e6f0",
      secondary: "#8a88a3",
    },
    divider: "#262838",
  },
  shape: {
    borderRadius: 0,
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
    h1: { fontFamily: "'Space Mono', monospace", fontWeight: 700 },
    h2: { fontFamily: "'Space Mono', monospace", fontWeight: 700 },
    h3: {
      fontFamily: "'Big Shoulders Text', sans-serif",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
    },
    button: {
      fontFamily: "'Big Shoulders Text', sans-serif",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
    },
    overline: {
      fontFamily: "'Space Mono', monospace",
      letterSpacing: "0.05em",
    },
  },
});

export default theme;

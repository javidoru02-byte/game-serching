import { NavLink } from "react-router-dom";
import { useTheme } from "@mui/material/styles";
import { Box, List, ListItem } from "@mui/material";

function Menu() {
  const theme = useTheme();

  const navLinkStyle = ({ isActive }) => ({
    fontFamily: "'Space Mono', monospace",
    fontSize: "18px",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    textDecoration: "none",
    color: isActive ? theme.palette.primary.main : theme.palette.text.secondary,
    borderBottom: isActive
      ? `1px solid ${theme.palette.primary.main}`
      : "1px solid transparent",
    paddingBottom: "4px",
    transition: "color 0.2s, border-color 0.2s",
  });

  return (
    <Box component="nav">
      <List
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-around",
          width: "100%",
          p: 2,
        }}
      >
        <ListItem sx={{ width: "auto", p: 0 }}>
          <NavLink to="/" style={navLinkStyle}>
            Головна
          </NavLink>
        </ListItem>

        <ListItem sx={{ width: "auto", p: 0 }}>
          <NavLink to="/news" style={navLinkStyle}>
            Новини
          </NavLink>
        </ListItem>

        <ListItem sx={{ width: "auto", p: 0 }}>
          <NavLink to="/liked" style={navLinkStyle}>
            Вподобані ігри
          </NavLink>
        </ListItem>

        <ListItem sx={{ width: "auto", p: 0 }}>
          <NavLink to="/search" style={navLinkStyle}>
            Пошук ігор
          </NavLink>
        </ListItem>
      </List>
    </Box>
  );
}

export default Menu;

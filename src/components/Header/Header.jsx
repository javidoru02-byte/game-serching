import { Box, Typography, Button } from "@mui/material";

function Header() {
  return (
    <Box
      component="header"
      sx={{
        borderBottom: "1px solid",
        borderColor: "divider",
        px: { xs: 3, md: "5vw" },
        py: 2.5,
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", sm: "center" },
        gap: 2,
      }}
    >
      <Typography
        component="div"
        sx={{
          fontFamily: "'Space Mono', monospace",
          fontWeight: 700,
          color: "secondary.main",
          fontSize: "35px",
        }}
      >
        Gamers C.
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
        <Button
          variant="outlined"
          color="primary"
          sx={{ fontFamily: "'Space Mono', monospace", fontSize: "25px" }}
        >
          Авторизація
        </Button>
      </Box>
    </Box>
  );
}

export default Header;

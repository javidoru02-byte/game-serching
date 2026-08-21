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
        variant="h6"
        component="div"
        sx={{
          fontFamily: "'Space Mono', monospace",
          fontWeight: 700,
          color: "secondary.main",
        }}
      >
        Gamers C.
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
        <Button
          sx={{
            fontFamily: "'Space Mono', monospace",
            color: "text.primary",
            "&:hover": { color: "primary.main", bgcolor: "transparent" },
          }}
        >
          Меню
        </Button>

        <Button
          variant="outlined"
          color="primary"
          sx={{ fontFamily: "'Space Mono', monospace" }}
        >
          Авторизація
        </Button>
      </Box>
    </Box>
  );
}

export default Header;

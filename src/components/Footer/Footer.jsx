import { Box, Typography, Link, IconButton } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: "1px solid",
        borderColor: "divider",
        px: { xs: 3, md: "5vw" },
        py: 4,
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", sm: "center" },
        gap: 2,
      }}
    >
      <Typography
        variant="body2"
        sx={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "12px",
          color: "text.secondary",
        }}
      >
        © Ваші права захищені
      </Typography>

      <Typography
        variant="body2"
        sx={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "12px",
          color: "text.secondary",
        }}
      >
        СТВОРЕНО ДЛЯ ТИХ, ХТО ГРАЄ
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <Link
          href="https://github.com/твій-нікнейм"
          target="_blank"
          rel="noopener noreferrer"
          underline="hover"
          sx={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "12px",
            color: "text.secondary",
            "&:hover": { color: "secondary.main" },
          }}
        >
          АВТОР: Жученко Давід
        </Link>

        <IconButton
          component="a"
          href="https://github.com/javidoru02-byte"
          target="_blank"
          rel="noopener noreferrer"
          size="small"
          sx={{
            color: "text.secondary",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 0, 
            "&:hover": {
              color: "secondary.main",
              borderColor: "secondary.main",
              boxShadow: "0 0 16px rgba(38,240,233,0.4)", 
            },
          }}
        >
          <GitHubIcon fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  );
}

export default Footer;

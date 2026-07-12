import { Container, Typography, Box, Button, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import bgOMneImage from "./assets/school.jpg"; // <- uprav podľa skutočného názvu súboru

// Použitie rovnakej palety farieb
const INK = "#1C1B1F";
const MUTED = "#7A7A82";
const HAIRLINE = "#EAEAEA";
const SAGE = "#6E9B85";

function OMne() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg" sx={{ pb: { xs: 6, md: 14 } }}>
      {/* Návrat na hlavnú stránku */}
      <Box sx={{ pt: { xs: 4, md: 6 }, mb: 6 }}>
        <Button
          disableRipple
          startIcon={<ArrowBackIcon sx={{ fontSize: 18 }} />}
          onClick={() => navigate("/")}
          sx={{
            color: MUTED,
            fontFamily: "'Inter', sans-serif",
            fontWeight: 500,
            fontSize: "0.85rem",
            textTransform: "none",
            px: 0,
            minWidth: 0,
            "&:hover": { color: INK, bgcolor: "transparent" },
          }}
        >
          Späť na domovskú stránku
        </Button>
      </Box>

      {/* Hlavný nadpis sekcie - s obrázkom na pozadí */}
      <Box
        sx={{
          backgroundImage: `url(${bgOMneImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          borderRadius: 4,
          overflow: "hidden",
          mb: { xs: 6, md: 10 },
        }}
      >
        <Box
          sx={{
            textAlign: "center",
            pt: { xs: 10, md: 16 },
            pb: { xs: 8, md: 10 },
            px: 2,
            backgroundColor: "rgba(255, 255, 255, 0.65)",
          }}
        >
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontFamily: "'Fraunces', serif",
              fontWeight: 500,
              color: INK,
              mb: 2,
              fontSize: { xs: "2.2rem", md: "3rem" }
            }}
          >
            Naši lektori
          </Typography>
          <Typography
            sx={{
              color: INK,
              maxWidth: 540,
              mx: "auto",
              fontSize: { xs: "0.95rem", md: "1.05rem" },
              lineHeight: 1.6,
            }}
          >
            Sme tím nadšených lektorov, ktorí veria, že učenie nemusí byť strašiak. 
            Pomáhame žiakom aj dospelým objavovať svet vedomostí s úsmevom a jasným plánom.
          </Typography>
        </Box>
      </Box>

      {/* Profil 1: Ema (Fotka vľavo, informácie vpravo - VŽDY vedľa seba) */}
      <Grid container spacing={{ xs: 2, sm: 4, md: 8 }} alignItems="center" sx={{ mb: { xs: 8, md: 12 } }}>
        <Grid size={{ xs: 4, md: 5 }}>
          <Box
            component="img"
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80"
            alt="Ema"
            sx={{
              width: "100%",
              height: { xs: 180, sm: 300, md: 450 },
              objectFit: "cover",
              borderRadius: { xs: 3, md: 6 },
              border: `1px solid ${HAIRLINE}`,
            }}
          />
        </Grid>
        <Grid size={{ xs: 8, md: 7 }}>
          <Typography
            sx={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: { xs: "0.65rem", md: "0.75rem" },
              letterSpacing: "0.08em",
              color: SAGE,
              mb: 0.5,
              fontWeight: 600,
            }}
          >
            LEKTORKA JAZYKOV
          </Typography>
          <Typography
            variant="h4"
            sx={{
              fontFamily: "'Fraunces', serif",
              fontWeight: 500,
              color: INK,
              mb: { xs: 1, md: 2.5 },
              fontSize: { xs: "1.4rem", sm: "2rem", md: "2.2rem" }
            }}
          >
            Ema
          </Typography>
          <Typography sx={{ color: MUTED, lineHeight: 1.6, mb: { xs: 1, md: 2 }, fontSize: { xs: "0.8rem", sm: "0.9rem", md: "0.95rem" } }}>
            Ahoj! Volám sa Ema a špecializujem sa na výučbu slovenského a španielskeho jazyka. Mojou misiou je ukázať vám, že gramatika nie je len o memorovaní poučiek, ale o pochopení jej systému a krásy.
          </Typography>
          <Typography sx={{ color: MUTED, lineHeight: 1.6, fontSize: { xs: "0.8rem", sm: "0.9rem", md: "0.95rem" }, display: { xs: "none", sm: "block" } }}>
            Či už pripravujem žiakov na Testovanie 9 alebo sprevádzam cudzincov ich prvými slovenskými vetami, vždy staviam na priateľskom prístupe a lekciách s jasnou štruktúrou.
          </Typography>
        </Grid>
      </Grid>

      {/* Profil 2: Ivan (Fotka vpravo, informácie vľavo - VŽDY vedľa seba) */}
      <Grid container spacing={{ xs: 2, sm: 4, md: 8 }} alignItems="center">
        
        <Grid size={{ xs: 8, md: 7 }}>
          <Typography
            sx={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: { xs: "0.65rem", md: "0.75rem" },
              letterSpacing: "0.08em",
              color: SAGE,
              mb: 0.5,
              fontWeight: 600,
            }}
          >
            LEKTOR MATEMATIKY
          </Typography>
          <Typography
            variant="h4"
            sx={{
              fontFamily: "'Fraunces', serif",
              fontWeight: 500,
              color: INK,
              mb: { xs: 1, md: 2.5 },
              fontSize: { xs: "1.4rem", sm: "2rem", md: "2.2rem" }
            }}
          >
            Ivan
          </Typography>
          <Typography sx={{ color: MUTED, lineHeight: 1.6, mb: { xs: 1, md: 2 }, fontSize: { xs: "0.8rem", sm: "0.9rem", md: "0.95rem" } }}>
            Zdravím vás! Volám sa Ivan a v našom tíme mám pod palcom svet čísel, rovníc a logiky. Viem, že matematika dokáže potrápiť, no som tu na to, aby som vám ukázal, že za každým zložitým príkladom sa skrýva jednoduchý princíp.
          </Typography>
          <Typography sx={{ color: MUTED, lineHeight: 1.6, fontSize: { xs: "0.8rem", sm: "0.9rem", md: "0.95rem" }, display: { xs: "none", sm: "block" } }}>
            Zameriavam sa na doučovanie matematiky základných a stredných škôl, dôkladnú prípravu na prijímačky a monitor. Mojím cieľom je pomôcť vám vybudovať si logické myslenie a stratiť strach z písomiek.
          </Typography>
        </Grid>
        <Grid size={{ xs: 4, md: 5 }}>
          <Box
            component="img"
            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=80"
            alt="Ivan"
            sx={{
              width: "100%",
              height: { xs: 180, sm: 300, md: 450 },
              objectFit: "cover",
              borderRadius: { xs: 3, md: 6 },
              border: `1px solid ${HAIRLINE}`,
            }}
          />
        </Grid>
      </Grid>
    </Container>
  );
}

export default OMne;
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Grid,
  GlobalStyles,
  CssBaseline, // Pridaný chýbajúci import
} from "@mui/material";

import LanguageIcon from "@mui/icons-material/Language";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlineOutlined";

import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

// Importuj novú stránku
import OMne from "./OMne";
import Kontakt from "./Kontakt";
import Rezervacia from "./Rezervacia";

// Jemná, tlmená paleta
const INK = "#1C1B1F";
const MUTED = "#7A7A82";
const HAIRLINE = "#EAEAEA";
const CLAY = "#C97B5A"; // španielčina
const SAGE = "#6E9B85"; // slovenčina
const OCHRE = "#D9A867"; // osobný prístup

const services = [
  {
    tag: "ES",
    tagColor: CLAY,
    icon: LanguageIcon,
    title: "Španielčina",
    text: "Od úplných začiatočníkov (A1) až po pokročilých. Zameriame sa na konverzáciu, cestovanie a reálny jazyk.",
  },
  {
    tag: "SK",
    tagColor: SAGE,
    icon: MenuBookIcon,
    title: "Slovenčina",
    text: "Doučovanie slovenského jazyka pre žiakov, príprava na monitor, maturity alebo slovenčina pre cudzincov žijúcich na Slovensku.",
  },
  {
    tag: "1:1",
    tagColor: OCHRE,
    icon: PersonOutlineIcon,
    title: "Osobný prístup",
    text: "Učebný plán prispôsobím presne vašim potrebám. Lekcie môžu prebiehať online cez Zoom/Google Meet alebo osobne po dohode.",
  },
];

// 1. SAMOSTATNÁ NAVIGÁCIA (Iba horná lišta)
function NavigationBar() {
  const navigate = useNavigate();
  return (
    <>
      <GlobalStyles
        styles={{
          "@import":
            "url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;1,9..144,500&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap')",
          body: { fontFamily: "'Inter', sans-serif" },
        }}
      />
      <AppBar
        position="static"
        elevation={0}
        sx={{
          bgcolor: "#ffffff",
          color: INK,
          borderBottom: `1px solid ${HAIRLINE}`,
        }}
      >
        <Container>
          <Toolbar disableGutters sx={{ py: 1 }}>
            <Typography
              onClick={() => navigate("/")}
              sx={{
                flexGrow: 1,
                fontFamily: "'Fraunces', serif",
                fontStyle: "italic",
                fontWeight: 500,
                fontSize: "1.4rem",
                letterSpacing: "-0.01em",
                cursor: "pointer", // Pridaný kurzor pre klikateľnosť loga
              }}
            >
              Jazyky s úsmevom
            </Typography>

            {/* Tlačidlo Domov */}
            <Button
              disableRipple
              sx={{
                color: MUTED,
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: "0.85rem",
                textTransform: "none",
                mx: 1.5,
                minWidth: 0,
                p: 0,
                "&:hover": { color: INK, bgcolor: "transparent" },
              }}
              onClick={() => navigate("/")}
            >
              Domov
            </Button>

            {/* Tlačidlo O mne */}
            <Button
              disableRipple
              sx={{
                color: MUTED,
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: "0.85rem",
                textTransform: "none",
                mx: 1.5,
                minWidth: 0,
                p: 0,
                "&:hover": { color: INK, bgcolor: "transparent" },
              }}
              onClick={() => navigate("/omne")}
            >
              O mne
            </Button>

            {/* Tlačidlo Cenník */}
            <Button
              disableRipple
              sx={{
                color: MUTED,
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: "0.85rem",
                textTransform: "none",
                mx: 1.5,
                minWidth: 0,
                p: 0,
                "&:hover": { color: INK, bgcolor: "transparent" },
              }}
              onClick={() => navigate("/rezervacia")}
            >
              Cenník
            </Button>

            <Button
              disableElevation
              sx={{
                ml: 3,
                px: 2.5,
                py: 0.7,
                borderRadius: 100,
                bgcolor: INK,
                color: "#fff",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: "0.85rem",
                textTransform: "none",
                "&:hover": { bgcolor: "#000" },
              }}
              onClick={() => navigate("/kontakt")}
            >
              Kontakt
            </Button>
          </Toolbar>
        </Container>
      </AppBar>
    </>
  );
}

// 2. SAMOSTATNÁ DOMOVSKÁ STRÁNKA (Všetok obsah okrem navigácie)
function HomePage() {
  return (
    <Container>
      {/* Hero */}
      <Box sx={{ textAlign: "center", pt: { xs: 10, md: 16 }, pb: { xs: 8, md: 10 }, px: 2 }}>
        <Box sx={{ display: "flex", justifyContent: "center", gap: 1.5, mb: 4 }}>
          {[
            { label: "ES", color: CLAY },
            { label: "SK", color: SAGE },
          ].map((l) => (
            <Box
              key={l.label}
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.7,
                px: 1.6,
                py: 0.5,
                border: `1px solid ${HAIRLINE}`,
                borderRadius: 100,
              }}
            >
              <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: l.color }} />
              <Typography
                sx={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: "0.7rem",
                  letterSpacing: "0.08em",
                  color: MUTED,
                }}
              >
                {l.label}
              </Typography>
            </Box>
          ))}
        </Box>

        <Typography
          component="h1"
          sx={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 500,
            letterSpacing: "-0.02em",
            lineHeight: 1.08,
            fontSize: { xs: "2.6rem", md: "4.2rem" },
            color: INK,
            mb: 3,
          }}
        >
          Hovorte plynule
          <br />
          <Box component="span" sx={{ fontStyle: "italic", color: MUTED }}>
            a bez stresu
          </Box>
        </Typography>

        <Typography
          sx={{
            mb: 6,
            color: MUTED,
            maxWidth: 560,
            mx: "auto",
            fontSize: "1.05rem",
            lineHeight: 1.7,
            fontWeight: 400,
          }}
        >
          Súkromné hodiny španielčiny a slovenčiny ušité na mieru. Zlepšite svoju konverzáciu, gramatiku alebo sa pripravte na skúšky z pohodlia domova.
        </Typography>

        <Button
          disableElevation
          sx={{
            px: 3.5,
            py: 1.3,
            fontSize: "0.95rem",
            borderRadius: 100,
            textTransform: "none",
            bgcolor: INK,
            color: "#fff",
            fontWeight: 500,
            fontFamily: "'Inter', sans-serif",
            "&:hover": { bgcolor: "#000" },
          }}
        >
          Dohodnúť si prvú lekciu zadarmo
        </Button>
      </Box>

      {/* Služby */}
      <Box sx={{ pb: { xs: 10, md: 14 }, borderTop: `1px solid ${HAIRLINE}` }}>
        <Grid container>
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Grid
                item
                xs={12}
                md={4}
                key={s.title}
                sx={{
                  borderRight: {
                    md: i < services.length - 1 ? `1px solid ${HAIRLINE}` : "none",
                  },
                  borderBottom: {
                    xs: i < services.length - 1 ? `1px solid ${HAIRLINE}` : "none",
                    md: "none",
                  },
                }}
              >
                <Box sx={{ px: { xs: 1, md: 5 }, py: { xs: 5, md: 7 } }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      mb: 3,
                    }}
                  >
                    <Icon sx={{ fontSize: 22, color: s.tagColor }} />
                    <Typography
                      sx={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: "0.7rem",
                        letterSpacing: "0.08em",
                        color: MUTED,
                      }}
                    >
                      {s.tag}
                    </Typography>
                  </Box>

                  <Typography
                    sx={{
                      fontFamily: "'Fraunces', serif",
                      fontWeight: 500,
                      fontSize: "1.4rem",
                      mb: 1.5,
                      color: INK,
                    }}
                  >
                    {s.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: MUTED,
                      lineHeight: 1.75,
                      fontSize: "0.95rem",
                      fontWeight: 400,
                    }}
                  >
                    {s.text}
                  </Typography>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </Container>
  );
}

// 3. HLAVNÝ COMPONENT APP
function App() {
  return (
    <BrowserRouter>
      <CssBaseline />
      <Box sx={{ bgcolor: "#ffffff", minHeight: "100vh", color: INK }}>
        {/* Navigácia bude viditeľná na každej podstránke */}
        <NavigationBar />

        {/* Prepínač stránok podľa URL adresy */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/omne" element={<OMne />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="/rezervacia" element={<Rezervacia />} /> 
        </Routes>
      </Box>
    </BrowserRouter>
  );
}

export default App;
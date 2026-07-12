import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Grid,
  GlobalStyles,
  CssBaseline,
} from "@mui/material";

import LanguageIcon from "@mui/icons-material/Language";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import CalculateIcon from '@mui/icons-material/Calculate';
import PersonOutlineIcon from "@mui/icons-material/PersonOutlineOutlined";
import StarIcon from '@mui/icons-material/Star'; // Pridaná ikona pre hviezdičky
import bgHeroImage from "./background.jpg";

import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

// Importuj novú stránku
import OMne from "./OMne";
import Kontakt from "./Kontakt";
import Rezervacia from "./Rezervacia";
import Slovencina from "./Slovencina";
import Spanielcina from "./Spanielcina";
import Matematika from "./Matematika";

// Jemná, tlmená paleta
const INK = "#1C1B1F";
const MUTED = "#7A7A82";
const HAIRLINE = "#EAEAEA";
const CLAY = "#C97B5A"; // španielčina
const SAGE = "#6E9B85"; // slovenčina
const CALC = "#4a5ea6"; // matematika
const OCHRE = "#D9A867"; // osobný prístup
const GRAY = "#574a1e"; 

const services = [
  {
    tag: "SK",
    tagColor: SAGE,
    icon: MenuBookIcon,
    title: "Slovenčina",
    text: "Doučovanie slovenského jazyka pre žiakov, príprava na monitor, príjimacie skúšky alebo slovenčina pre cudzincov žijúcich na Slovensku.",
    link: "/slovencina",
  },
  {
    tag: "ES",
    tagColor: CLAY,
    icon: LanguageIcon,
    title: "Španielčina",
    text: "Od úplných začiatočníkov (A1) až po pokročilých. Zameriame sa na konverzáciu, cestovanie a reálny jazyk.",
    link: "/spanielcina",
  },
  {
    tag: "MATH",
    tagColor: CALC,
    icon: CalculateIcon,
    title: "Matematika",
    text: "Doučovanie matematiky pre žiakov, príprava na monitor, maturity and prijímacie skúšky na stredné a vysoké školy.",
    link: "/matematika",
  },
  {
    tag: "1:1",
    tagColor: OCHRE,
    icon: PersonOutlineIcon,
    title: "Osobný prístup",
    text: "Učebný plán prispôsobím presne vašim potrebám. Lekcie môžu prebiehať online cez Zoom/Google Meet alebo osobne po dohode.",
  },
];

// TU SI PRIDÁŠ SVOJE REÁLNE RECENZIE
const reviews = [
  {
    name: "Zuzana M.",
    subject: "Matematika (Príprava na monitor)",
    text: "Ivan syna skvelo pripravil na Testovanie 9. Z trojkára sa stal jednotkár a syn išiel na skúšky úplne bez stresu. Veľká spokojnosť!",
    stars: 5,
  },
  {
    name: "Alejandro R.",
    subject: "Slovenčina pre cudzincov",
    text: "Ema je úžasná lektorka. Slovenčina je veľmi ťažká, ale jej lekcie sú zábavné, praktické a veľmi mi pomohli v práci aj v bežnom živote.",
    stars: 5,
  },
  {
    name: "Michala K.",
    subject: "Španielčina A2",
    text: "Lekcie s Emou navštevujem už pol roka kvôli cestovaniu. Konečne sa nebojím hovoriť a prebrať gramatiku s ľahkosťou bol zážitok.",
    stars: 5,
  },
  {
    name: "Peter B.",
    subject: "Matematika a Slovenčina (Prijímačky)",
    text: "Skvelá koordinácia a prístup. Dcéra zvládla prijímačky na bilingválne gymnázium na výbornú. Odporúčam všetkým rodičom.",
    stars: 5,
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
          /* CSS kľúčové snímky pre plynulý nekonečný posun recenzií */
          "@keyframes marquee": {
            "0%": { transform: "translateX(0%)" },
            "100%": { transform: "translateX(-50%)" }
          }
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
                cursor: "pointer",
              }}
            >
              Slová a rovnice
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
              Naši lektori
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
  const navigate = useNavigate();
  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          backgroundImage: `url(${bgHeroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          borderRadius: 4,
          overflow: "hidden",
          mt: 4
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
            Učte sa s porozumením
            <br />
            <Box component="span" sx={{ fontStyle: "italic", color: GRAY }}>
              a bez stresu
            </Box>
          </Typography>

          <Typography
            sx={{
              mb: 6,
              color: GRAY,
              maxWidth: 560,
              mx: "auto",
              fontSize: "1.05rem",
              lineHeight: 1.7,
              fontWeight: 400,
            }}
          >
            Súkromné online doučovanie matematiky, slovenčiny a španielčiny ušité na mieru pre každého študenta. Či už vás čaká príprava na monitor (Testovanie 9), prijímacie skúšky na strednú školu, maturita, alebo chcete len získať sebadôveru v konverzácii a zlepšiť si školské výsledky – všetko zvládnete z pohodlia domova.
          </Typography>

          <Button
            disableElevation
            onClick={() => navigate("/kontakt")}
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
            Dohodnúť si prvú konzultáciu zadarmo
          </Button>
        </Box>
      </Box>

      {/* Služby */}
      <Box sx={{ pb: { xs: 8, md: 10 }, pt: { xs: 8, md: 10 }, borderTop: `1px solid ${HAIRLINE}` }}>
        <Grid container spacing={3} direction="column">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <Grid
                item
                xs={12}
                key={s.title}
                sx={{ display: 'flex', flexDirection: 'column' }} 
              >
                <Box 
                  sx={{ 
                    maxWidth: 680,
                    mx: "auto",
                    width: "100%",
                    px: { xs: 3}, 
                    py: { xs: 4},
                    border: `1px solid ${HAIRLINE}`, 
                    borderRadius: 4,                  
                    bgcolor: 'background.paper',      
                    height: "100%", 
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.03)', 
                    transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-4px)', 
                      boxShadow: '0 8px 24px rgba(0,0,0,0.06)', 
                      borderColor: s.tagColor, 
                    }
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 3 }}>
                    <Box 
                      sx={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        width: 40, 
                        height: 40, 
                        borderRadius: '50%', 
                        bgcolor: `${s.tagColor}15`, 
                      }}
                    >
                      <Icon sx={{ fontSize: 22, color: s.tagColor }} />
                    </Box>
                    <Typography
                      sx={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: "0.75rem", 
                        letterSpacing: "0.08em",
                        textTransform: 'uppercase', 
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
                      fontSize: "1.5rem", 
                      mb: 1.5,
                      color: INK,
                      lineHeight: 1.2,
                    }}
                  >
                    {s.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: MUTED,
                      lineHeight: 1.7,
                      fontSize: "0.95rem",
                      fontWeight: 400,
                      flexGrow: 1, 
                      mb: s.link ? 3 : 0,
                    }}
                  >
                    {s.text}
                  </Typography>
                  {s.link && (
                    <Button
                      disableRipple
                      onClick={() => navigate(s.link)}
                      sx={{
                        alignSelf: "flex-start",
                        px: 0,
                        minWidth: 0,
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 600,
                        fontSize: "0.9rem",
                        textTransform: "none",
                        color: s.tagColor,
                        "&:hover": {
                          bgcolor: "transparent",
                          textDecoration: "underline",
                        },
                      }}
                    >
                      Zistiť viac →
                    </Button>
                  )}
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Box>

      {/* SEKCE RECENZIÍ (Nekonečný bežiaci pás) */}
      <Box sx={{ pb: { xs: 10, md: 14 }, pt: { xs: 6, md: 8 }, borderTop: `1px solid ${HAIRLINE}`, overflow: "hidden" }}>
        <Typography
          sx={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 500,
            fontSize: { xs: "1.6rem", md: "2rem" },
            color: INK,
            mb: 6,
            textAlign: "center",
          }}
        >
          Čo hovoria naši študenti a rodičia
        </Typography>

        {/* Hlavný kontajner, ktorý skryje pretekanie prvkov von z obrazovky */}
        <Box 
          sx={{ 
            display: "flex", 
            width: "100%", 
            overflow: "hidden",
            position: "relative",
            "&:hover .marquee-inner": { animationPlayState: "paused" } // Pri hoveri zastaví pohyb
          }}
        >
          {/* Bežiaci pás rozbalený na dvojnásobok pre bezšvový efekt */}
          <Box 
            className="marquee-inner"
            sx={{ 
              display: "flex", 
              gap: 3, 
              width: "max-content", 
              animation: "marquee 25s linear infinite" 
            }}
          >
            {/* Prvá sada recenzií */}
            {[...reviews, ...reviews].map((r, index) => (
              <Box
                key={index}
                sx={{
                  width: { xs: 280, md: 360 },
                  p: 3,
                  border: `1px solid ${HAIRLINE}`,
                  borderRadius: 4,
                  bgcolor: "#fcfbfa",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between"
                }}
              >
                <Box>
                  {/* Hviezdičky */}
                  <Box sx={{ display: "flex", gap: 0.3, mb: 1.5 }}>
                    {[...Array(r.stars)].map((_, i) => (
                      <StarIcon key={i} sx={{ color: "#D9A867", fontSize: 18 }} />
                    ))}
                  </Box>
                  <Typography sx={{ color: INK, fontSize: "0.9rem", lineHeight: 1.6, mb: 3, fontStyle: "italic" }}>
                    "{r.text}"
                  </Typography>
                </Box>
                
                <Box>
                  <Typography sx={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.9rem", color: INK }}>
                    {r.name}
                  </Typography>
                  <Typography sx={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.7rem", color: SAGE, mt: 0.5 }}>
                    {r.subject}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box> {/* Koniec recenzií */}

    </Container>
  );
}

// 3. HLAVNÝ COMPONENT APP
function App() {
  return (
    <BrowserRouter>
      <CssBaseline />
      <Box sx={{ bgcolor: "#ffffff", minHeight: "100vh", color: INK }}>
        <NavigationBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/omne" element={<OMne />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="/rezervacia" element={<Rezervacia />} /> 
          <Route path="/slovencina" element={<Slovencina />} />
          <Route path="/spanielcina" element={<Spanielcina />} />
          <Route path="/matematika" element={<Matematika />} />
        </Routes>
      </Box>
    </BrowserRouter>
  );
}

export default App;
import { useState } from "react"; // Pridané pre interaktivitu testu
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Chip,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import SchoolIcon from "@mui/icons-material/School";
import PublicIcon from "@mui/icons-material/Public";
import CheckIcon from "@mui/icons-material/Check";
import bgMatImage from "./assets/math1.jpg";

// Rovnaká paleta ako na hlavnej stránke
const INK = "#1C1B1F";
const MUTED = "#7A7A82";
const HAIRLINE = "#EAEAEA";
const SAGE = "#6E9B85"; // farba slovenčiny
const GRAY = "#574a1e"; 

const audiences = [
  {
    icon: SchoolIcon,
    title: "Žiaci základných škôl",
    text: "Pomoc s gramatikou, pravopisom, čítaním s porozumením a domácimi úlohami. Príprava na testovanie deviatakov.",
  },
  {
    icon: MenuBookIcon,
    title: "Stredoškoláci a maturanti",
    text: "Systematická príprava na maturitu zo slovenského jazyka a literatúry – ústna aj písomná časť.",
  },
  {
    icon: PublicIcon,
    title: "Cudzinci na Slovensku",
    text: "Praktická slovenčina pre bežný život, prácu aj úrady – od základov po plynulú konverzáciu.",
  },
];

const topics = [
  "Aritmetika a základy algebry",
  "Geometria a rysovanie",
  "Rovnice, nerovnice a sústavy",
  "Funkcie a ich vlastnosti",
  "Percentá, zlomky a trojčlenka",
  "Príprava na Testovanie 9 / monitor",
  "Príprava na prijímacie skúšky a maturity",
  "Logické úlohy a slovné príklady",
];

const steps = [
  {
    title: "Nezáväzný úvodný rozhovor",
    text: "Spoznáme sa, preberieme vaše ciele a súčasné nedostatky v matematike.",
  },
  {
    title: "Individuálny plán",
    text: "Zostavím učebný plán presne podľa toho, čo potrebujete zlepšiť.",
  },
  {
    title: "Pravidelné lekcie",
    text: "Online cez Zoom/Google Meet alebo osobne, tempom, ktoré Vám vyhovuje.",
  },
];

// TU SI MÔŽEŠ UPRAVIŤ OTÁZKY A SPRÁVNE ODPOVEDE ( POZOR indexy correctAnswer začínajú od 0)
const quizQuestions = [
  {
    id: 1,
    question: "V bufete majú dva druhy pelendrekov: malé a veľké. Malý stojí 60 centov, veľký 1 €. Jakub si kúpil 10 kusov týchto pelendrekov, z každého druhu aspoň jeden. Koľko najmenej a koľko najviac mohol Jakub za tieto pelendreky zaplatiť?",
    options: ["Najmenej 6 € a najviac 10 €.", "Najmenej 5,40 € a najviac 9 €.", "Najmenej 6,40 € a najviac 9,60 €.", "Najmenej 7 € a najviac 10,60 €."],
    correctAnswer: 2, // "Myriády" je správne
  },
  {
    id: 2,
    question: "V trojuholníku ABC je bod S stredom strany AB. Dĺžka úsečky AS je 5 cm. Ktoré z uvedených tvrdení je nesprávne? <br /><i>Ak je trojuholník ABC.</i>",
    options: ["rovnostranný, jeho obvod je 30 cm. ", "pravouhlý, strana AB môže byť jeho preponou.", "rovnoramenný, strana AB musí byť jeho ramenom.", "rôznostranný, úsečka BS má dĺžku 5 cm."],
    correctAnswer: 2, // "Publicistický" je správne
  },
  {
    id: 3,
    question: "Starý otec sledoval na mape s mierkou 1 : 15 000 000 trasu lietadla, v ktorom letel jeho vnuk na dovolenku. Ktoré tvrdenie starého otca je pravdivé, ak trasu lietadla považujeme za priamku? <br /><i>Práve preleteli</i>",
    options: ["2 100 km a na mape je to vzdušnou čiarou 14 cm.", "1 500 km a na mape je to vzdušnou čiarou 12 cm", "1 800 km a na mape je to vzdušnou čiarou 13 cm.", "2 400 km a na mape je to vzdušnou čiarou 15 cm."],
    correctAnswer: 0, // "Pomaly" je príslovka (neohybná)
  },
    {
    id: 4,
    question: "Tlač jednej vysoko kvalitnej fototapety trvá približne 30 minút. Tapety sa tlačia postupne jedna za druhou bez prestávky. Kedy najneskôr musel zadať technik 16. 3. 2026 do tlače 100 fototapiet, ak mali byť pripravené 18. 3. 2026 o 8.00 h ráno?",
    options: ["o 6. hodine ráno", "o 6. hodine večer", "o 8. hodine ráno", "o 8. hodine večer"],
    correctAnswer: 0, // "Pomaly" je príslovka (neohybná)
  },
{
  id: 5,
  question: "Ktoré dve z nasledujúcich štyroch tvrdení sú nepravdivé? <br /><i>T1: Ľubovoľné tri rôzne priamky v rovine prechádzajú vždy jedným spoločným bodom.</i> <br /><i> T2: Ak má uhol veľkosť 47°, tak uhol s ním susedný má veľkosť 47°.</i> <br /><i> T3: Dvomi ľubovoľnými rôznymi bodmi roviny je daná práve jedna priamka.</i> <br /><i> T4: Existujú dve rôzne priamky v rovine, ktoré nemajú spoločný bod.</i>",
  options: ["T1 a T3", "T2 a T3", "T3 a T4", "T1 a T2"],
  correctAnswer: 3,
}
];

function Matematika() {
  const navigate = useNavigate();

  // Stavy pre interaktívny minitest
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const handleSelectOption = (questionId, optionIndex) => {
    if (showResults) return; // Po vyhodnotení už nenecháme klikať
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleEvaluate = () => {
    setShowResults(true);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setShowResults(false);
  };

  // Výpočet skóre
  const score = quizQuestions.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctAnswer ? acc + 1 : acc;
  }, 0);

  return (
    <Container maxWidth="lg">
      {/* Návrat na hlavnú stránku */}
      <Box sx={{ pt: { xs: 4, md: 6 } }}>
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
          Späť na všetky predmety
        </Button>
      </Box>

      {/* Hero s obrázkom na pozadí */}
<Box
  sx={{
    backgroundImage: `url(${bgMatImage})`,
    backgroundSize: "cover",         // Zabezpečí, že obrázok pokryje celú plochu
    backgroundPosition: "center",    // Vycentruje obrázok
    backgroundRepeat: "no-repeat",
    borderRadius: 4,                 // Zaoblí rohy celého bloku pozadia
    overflow: "hidden",
  }}
>
  {/* Vnútorný obsah s polopriehľadným pozadím pre skvelú čitateľnosť textu */}
  <Box 
    sx={{ 
      textAlign: "center", 
      pt: { xs: 10, md: 16 }, 
      pb: { xs: 8, md: 10 }, 
      px: 2,
      backgroundColor: "rgba(255, 255, 255, 0.65)", // 65% biela vrstva cez obrázok, uprav podľa potreby
    }}
  >
    

    <Typography
      component="h1"
      sx={{
        fontFamily: "'Fraunces', serif",
        fontWeight: 500,
        letterSpacing: "-0.02em",
        lineHeight: 1.08,
        fontSize: { xs: "2.6rem", md: "4rem" },
        color: INK,
        mb: 3,
      }}
    >
      Matematika
      <br />
      <Box component="span" sx={{ fontStyle: "italic", color: GRAY }}>
        s logikou a bez strachu
      </Box>
    </Typography>

    <Typography
      sx={{
        mb: 5,
        color: GRAY,
        maxWidth: 560,
        mx: "auto",
        fontSize: "1.05rem",
        lineHeight: 1.7,
      }}
    >
Trpezlivé doučovanie matematiky pre žiakov základných a stredných škôl, systematická príprava na Testovanie 9, prijímacie skúšky a maturity, alebo postupné vysvetlenie učiva tak, aby konečne začalo dávať zmysel.
    </Typography>

    <Button
      disableElevation
      onClick={() => navigate("/rezervacia")}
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
      Rezervovať prvú lekciu
    </Button>
  </Box>
</Box> {/* Koniec Hero */}
      {/* Pre koho je kurz vhodný */}
      

      {/* Čo spolu preberieme */}
      <Box sx={{ pb: { xs: 8, md: 10 }, borderTop: `1px solid ${HAIRLINE}`, pt: { xs: 8, md: 10 } }}>
        <Typography
          sx={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 500,
            fontSize: { xs: "1.6rem", md: "2rem" },
            color: INK,
            mb: 5,
            textAlign: "center",
          }}
        >
          Čo spolu preberieme
        </Typography>

        <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 1.5, maxWidth: 780, mx: "auto" }}>
          {topics.map((t) => (
            <Chip
              key={t}
              label={t}
              icon={<CheckIcon sx={{ fontSize: "16px !important", color: `${SAGE} !important` }} />}
              sx={{
                bgcolor: "transparent",
                border: `1px solid ${HAIRLINE}`,
                color: INK,
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.85rem",
                fontWeight: 500,
                px: 1,
                py: 2.4,
              }}
            />
          ))}
        </Box>
      </Box>

      {/* Ako lekcie prebiehajú */}
<Box 
  sx={{ 
    backgroundColor: "#fcfbfa", // Jemná béžová (teplá off-white), prípadne skús sýtejšiu #f9f6f0
    borderTop: `1px solid ${HAIRLINE}`, 
    borderBottom: `1px solid ${HAIRLINE}`, // Pridaná aj spodná linka, aby to pekne uzatvorila
    pt: { xs: 8, md: 10 },
    pb: { xs: 8, md: 10 }, 
    px: { xs: 2, md: 4 }, // Vnútorný odskok z bokov, aby text na mobile nebol nalepený na kraji obrazovky
    mx: { xs: -2, md: -4 }, // Ak máš nadradený kontajner s paddingom, toto roztiahne béžové pozadie na úplný kraj
  }}
>
  <Typography
    sx={{
      fontFamily: "'Fraunces', serif",
      fontWeight: 500,
      fontSize: { xs: "1.6rem", md: "2rem" },
      color: INK,
      mb: 5,
      textAlign: "center",
    }}
  >
    Ako lekcie prebiehajú
  </Typography>

  <Grid container spacing={4} sx={{ maxWidth: 900, mx: "auto" }}>
    {steps.map((s, i) => (
      <Grid item xs={12} md={4} key={s.title}>
        <Typography
          sx={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: "0.75rem",
            letterSpacing: "0.08em",
            color: SAGE,
            mb: 1.5,
          }}
        >
          {String(i + 1).padStart(2, "0")}
        </Typography>
        <Typography
          sx={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 500,
            fontSize: "1.15rem",
            color: INK,
            mb: 1,
          }}
        >
          {s.title}
        </Typography>
        <Typography sx={{ color: MUTED, lineHeight: 1.7, fontSize: "0.9rem" }}>
          {s.text}
        </Typography>
      </Grid>
    ))}
  </Grid>
</Box>

      {/* Interaktívny Test: Zvládli by ste Monitor 9? */}
      <Box sx={{ pb: { xs: 8, md: 10 }, borderTop: `1px solid ${HAIRLINE}`, pt: { xs: 8, md: 10 } }}>
        <Typography
          sx={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 500,
            fontSize: { xs: "1.6rem", md: "2rem" },
            color: INK,
            mb: 2,
            textAlign: "center",
          }}
        >
          Zvládli by ste Testovanie 9?
        </Typography>
        <Typography
          sx={{
            color: MUTED,
            mb: 6,
            textAlign: "center",
            maxWidth: 500,
            mx: "auto",
            fontSize: "0.95rem",
            lineHeight: 1.6,
          }}
        >
          Vyskúšajte si rýchly interaktívny test s typickými otázkami, s ktorými sa deviataci na ostrom testovaní stretávajú.
        </Typography>

        <Box sx={{ maxWidth: 680, mx: "auto" }}>
          {quizQuestions.map((q, qIndex) => (
            <Box key={q.id} sx={{ mb: 4, p: 3, border: `1px solid ${HAIRLINE}`, borderRadius: 4 }}>
              <Typography
                sx={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: "0.75rem",
                  color: SAGE,
                  mb: 1,
                }}
              >
                Otázka {qIndex + 1} z {quizQuestions.length}
              </Typography>
              <Typography
                sx={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: "1.05rem",
                  color: INK,
                  mb: 2.5,
                }}
               dangerouslySetInnerHTML={{ __html: q.question }}
              >
              
              </Typography>

              <Grid container spacing={1.5}>
                {q.options.map((option, oIndex) => {
                  const isSelected = selectedAnswers[q.id] === oIndex;
                  const isCorrect = q.correctAnswer === oIndex;
                  
                  // Dynamické farby pre vyhodnotenie testu
                  let btnBg = "transparent";
                  let btnBorder = `1px solid ${HAIRLINE}`;
                  let btnColor = INK;

                  if (showResults) {
                    if (isCorrect) {
                      btnBg = `${SAGE}15`;
                      btnBorder = `1px solid ${SAGE}`;
                      btnColor = SAGE;
                    } else if (isSelected && !isCorrect) {
                      btnBg = "#FDE8E8";
                      btnBorder = "1px solid #E53E3E";
                      btnColor = "#E53E3E";
                    }
                  } else if (isSelected) {
                    btnBg = INK;
                    btnColor = "#fff";
                    btnBorder = `1px solid ${INK}`;
                  }

                  return (
                    <Grid item xs={12} sm={6} key={oIndex}>
                      <Button
                        fullWidth
                        disableRipple
                        onClick={() => handleSelectOption(q.id, oIndex)}
                        sx={{
                          justifyContent: "flex-start",
                          textAlign: "left",
                          textTransform: "none",
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "0.9rem",
                          fontWeight: 500,
                          px: 2.5,
                          py: 1.5,
                          borderRadius: 3,
                          bgcolor: btnBg,
                          color: btnColor,
                          border: btnBorder,
                          "&:hover": {
                            bgcolor: showResults ? btnBg : isSelected ? INK : `${SAGE}08`,
                            borderColor: showResults ? btnBorder : SAGE,
                          },
                        }}
                      >
                        {option}
                      </Button>
                    </Grid>
                  );
                })}
              </Grid>
            </Box>
          ))}

          {/* Ovládacie tlačidlá a výsledok */}
          <Box sx={{ mt: 4, textAlign: "center" }}>
            {!showResults ? (
              <Button
                disableElevation
                onClick={handleEvaluate}
                disabled={Object.keys(selectedAnswers).length < quizQuestions.length}
                sx={{
                  px: 4,
                  py: 1.3,
                  borderRadius: 100,
                  textTransform: "none",
                  bgcolor: INK,
                  color: "#fff",
                  fontWeight: 500,
                  fontFamily: "'Inter', sans-serif",
                  "&:hover": { bgcolor: "#000" },
                  "&:disabled": { bgcolor: HAIRLINE, color: MUTED }
                }}
              >
                Vyhodnotiť test
              </Button>
            ) : (
              <Box>
                <Box sx={{ mb: 3, p: 3, bgcolor: `${SAGE}0D`, borderRadius: 4, border: `1px solid ${SAGE}30` }}>
                  <Typography sx={{ fontFamily: "'Fraunces', serif", fontSize: "1.4rem", color: INK, mb: 1 }}>
                    Vaše skóre: {score} / {quizQuestions.length}
                  </Typography>
                  <Typography sx={{ color: MUTED, fontSize: "0.9rem" }}>
                    {score === quizQuestions.length 
                      ? "Skvelé! Testovanie 9 by ste zvládli ľavou zadnou." 
                      : "Slušný pokus! Na lekciách vieme doladiť presne tie miesta, kde robíte chyby."}
                  </Typography>
                </Box>
                <Button
                  variant="text"
                  onClick={handleReset}
                  sx={{
                    color: MUTED,
                    fontFamily: "'Inter', sans-serif",
                    textTransform: "none",
                    "&:hover": { color: INK, bgcolor: "transparent" }
                  }}
                >
                  Skúsiť znova
                </Button>
              </Box>
            )}
          </Box>
        </Box>
      </Box>

      {/* Záverečné CTA */}
      <Box
        sx={{
          textAlign: "center",
          mb: { xs: 10, md: 14 },
          py: { xs: 6, md: 8 },
          px: 3,
          borderRadius: 6,
          bgcolor: `${SAGE}0D`,
        }}
      >
        <Typography
          sx={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 500,
            fontSize: { xs: "1.6rem", md: "2.1rem" },
            color: INK,
            mb: 2,
          }}
        >
          Začnime spolu pracovať na slovenčine
        </Typography>
        <Typography sx={{ color: MUTED, mb: 4, maxWidth: 480, mx: "auto", lineHeight: 1.7 }}>
          Prvá lekcia je nezáväzná – spoznáme sa a spolu nastavíme plán, ktorý vám bude naozaj sedieť.
        </Typography>
        <Button
          disableElevation
          onClick={() => navigate("/rezervacia")}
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
          Rezervovať lekciu
        </Button>
      </Box>
    </Container>
  );
}

export default Matematika;
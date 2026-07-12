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
import bgSpaImage from "./assets/spanielcina.jpg";

// Rovnaká paleta ako na hlavnej stránke
const INK = "#1C1B1F";
const MUTED = "#7A7A82";
const HAIRLINE = "#EAEAEA";
const SAGE = "#6E9B85"; // farba slovenčiny
const GRAY = "#574a1e"; 
const BLACK = "#000000"; 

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
  "Gramatika a slovná zásoba",
  "Plynulá konverzácia a výslovnosť",
  "Čítanie a počúvanie s porozumením",
  "Španielčina na cesty a dovolenku",
  "Príprava na maturitu zo španielčiny",
  "Príprava na certifikáty (DELE / SIELE)",
  "Obchodná španielčina a jazyk pre prácu",
  "Lekcie od úplných základov (A1 - C1)",
];

const steps = [
  {
    title: "Nezáväzný úvodný rozhovor",
    text: "Spoznáme sa, preberieme vaše ciele a súčasnú úroveň španielčiny.",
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
    question: "Ktorá z možností znamená v španielčine správny preklad pozdravu: <br /><i>„Dobré ráno / Dobrý deň (dopoludnia)“</i>?",
    options: ["Buenas noches", "Buenos días", "Buenas tardes", "Hola amigo"],
    correctAnswer: 1, // Buenos días
  },
  {
    id: 2,
    question: "Ako sa v španielčine povie: <br /><i>„Mám 25 rokov.“</i>?",
    options: ["Yo soy 25 años.", "Yo tengo 25 años.", "Yo estoy 25 años.", "Yo vivo 25 años."],
    correctAnswer: 1, // V španielčine sa vek vyjadruje slovesom mat (tener) - tengo
  },
  {
    id: 3,
    question: "Ktorý tvar slovesa <b>ser</b> (byť) správne dopĺňa vetu: <br /><i>Nosotros _______ de Eslovaquia.</i> (My sme zo Slovenska.)",
    options: ["sois", "son", "somos", "eres"],
    correctAnswer: 2, // somos
  },
  {
    id: 4,
    question: "V ktorej z možností sú uvedené len dni v týždni?",
    options: ["lunes, martes, miércoles", "enero, febrero, marzo", "mañana, tarde, noche", "primero, segundo, tercero"],
    correctAnswer: 0, // lunes, martes, miércoles (pondelok, utorok, streda)
  },
  {
    id: 5,
    question: "Doplň správny tvar člena a prídavného mena do vety: <br /><i>_______ casa es _______ .</i> (Ten dom je pekný.)",
    options: ["El / bonito", "La / bonita", "Las / bonitas", "Los / bonitos"],
    correctAnswer: 1, // La casa es bonita (ženský rod)
  },
  {
    id: 6,
    question: "Čo vyjadruje španielske slovesné spojenie <b>„tener que + neurčitok“</b> (napr. <i>Tengo que estudiar</i>)?",
    options: ["Minulý dej, ktorý práve skončil.", "Plánovanú budúcnosť.", "Povinnosť alebo nutnosť niečo urobiť.", "Vyjadrenie záľuby a radosti."],
    correctAnswer: 2, // Povinnosť (Musím sa učiť)
  },
  {
    id: 7,
    question: "Ktorá z nasledujúcich možností správne prekladá vetu in minulom čase: <br /><i>„Včera som bol v kine.“</i>?",
    options: ["Mañana voy al cine.", "Ayer fui al cine.", "Ayer iba al cine.", "Siempre voy al cine."],
    correctAnswer: 1, // Ayer fui al cine (jednoduchý minulý čas)
  },
  {
    id: 8,
    question: "Ktoré zvratné zámeno patrí na vynechané miesto vo vete: <br /><i>¿A qué hora _______ levantas normalmente?</i> (O koľkej zvyčajne vstávaš?)",
    options: ["me", "se", "nos", "te"],
    correctAnswer: 3, // te (ty sa vstávaš)
  },
  {
    id: 9,
    question: "Čo znamená v reálnom živote španielske ustálené spojenie: <br /><i>„Tomar el pelo“</i> (doslova: chytať za vlasy)?",
    options: ["Učesať sa pred odchodom von.", "Uťahovať si z niekoho / vodiť niekoho za nos.", "Dostať strach z nejakej situácie.", "Hovoriť pravdu za každých okolností."],
    correctAnswer: 1, // Uťahovať si z niekoho
  },
  {
    id: 10,
    question: "V ktorej možnosti je správne použitý španielsky spojovací spôsob (subjunktív) po vyjadrení priania: <br /><i>Quiero que tú _______ conmigo.</i> (Chcem, aby si šiel so mnou.)",
    options: ["vas", "vayas", "ir", "fuiste"],
    correctAnswer: 1, // vayas (Subjuntivo presente)
  }
];

const getSpanishEvaluation = (score) => {
  if (score <= 3) {
    return {
      level: "Úroveň A1 (Úplný začiatočník)",
      text: "Skvelý štart! Španielčina je krásna a na lekciách dokážeme rýchlo postaviť pevné základy, odhaliť logiku gramatiky a rozviazať vám jazyk pri prvých konverzáciách."
    };
  }
  if (score <= 5) {
    return {
      level: "Úroveň A2 (Mierne pokročilý)",
      text: "Slušný základ! Už rozumiete základným časom a frázam. Na lekciách sa zameriame na rozšírenie slovnej zásoby a získanie odvahy plynule komunikovať bez strachu z chýb."
    };
  }
  if (score <= 8) {
    return {
      level: "Úroveň B1 (Stredne pokročilý)",
      text: "Výborný výsledok! Máte veľmi dobrý prehľad o gramatických štruktúrach aj minulých časoch. Spoločne doladíme detaily, popracujeme na plynulosti a prejdeme na komplexnejšie témy."
    };
  }
  return {
    level: "Úroveň B2 (Pokročilý)",
    text: "Fantastické! Španielčinu ovládate na vysokej úrovni vrátane subjunktívu a hovorových fráz. Lekcie môžeme viesť formou čistých konverzácií alebo sa zamerať na odborný jazyk a certifikáty."
  };
};

function Spanielcina() {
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
          backgroundImage: `url(${bgSpaImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          borderRadius: 4,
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
              fontSize: { xs: "2.6rem", md: "4rem" },
              color: INK,
              mb: 3,
            }}
          >
            Španielčina
            <br />
            <Box component="span" sx={{ fontStyle: "italic", color: GRAY }}>
              od srdca a s ľahkosťou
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
            Individuálne lekcie španielskeho jazyka pre začiatočníkov aj pokročilých, príprava na maturity a jazykové certifikáty, alebo praktická konverzácia bez stresu na cesty, prácu a bežný život.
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
          backgroundColor: "#fcfbfa",
          borderTop: `1px solid ${HAIRLINE}`, 
          borderBottom: `1px solid ${HAIRLINE}`,
          pt: { xs: 8, md: 10 },
          pb: { xs: 8, md: 10 }, 
          px: { xs: 2, md: 4 },
          mx: { xs: -2, md: -4 },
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

      {/* Interaktívny Test */}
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
          Otestujte svoju španielčinu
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
          Vyskúšajte si rýchly 10-otázkový kvíz, ktorý preverí vaše vedomosti od úplných základov až po pokročilé gramatické javy.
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
                  lineHeight: 1.5,
                }}
                dangerouslySetInnerHTML={{ __html: q.question }}
              />

              <Grid container spacing={1.5}>
                {q.options.map((option, oIndex) => {
                  const isSelected = selectedAnswers[q.id] === oIndex;
                  const isCorrect = q.correctAnswer === oIndex;
                  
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
                  <Typography sx={{ fontFamily: "'Fraunces', serif", fontSize: "1.4rem", color: INK, mb: 0.5 }}>
                    Vaše skóre: {score} / {quizQuestions.length}
                  </Typography>

                  <Typography sx={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "1.05rem", color: SAGE, mb: 1.5 }}>
                    {getSpanishEvaluation(score).level}
                  </Typography>

                  <Typography sx={{ color: MUTED, fontSize: "0.9rem", lineHeight: 1.6 }}>
                    {getSpanishEvaluation(score).text}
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
        </Box> {/* TU CHÝBAL TENTO UZATVÁRACÍ BOX PRE MAXWIDTH OBLASŤ TESTU */}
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
          Začnime spolu pracovať na španielčine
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

export default Spanielcina;
import { useState } from "react";
import { Container, Typography, Box, TextField, Button, Alert } from "@mui/material";

function Kontakt() {
  const [status, setStatus] = useState(""); // Uchováva stav (odosiela sa, úspech, chyba)

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    
    // Zozbierame dáta z formulára
    const formData = new FormData(event.target);
    
    // SEM VLOŽiŤ KĽÚČ, KTORÝ JE NA WEB3FORMS.COM (vytvorenie účtu a získanie kľúča)
    formData.append("access_key", "9574aef1-b6d7-4465-9ce1-abba0f9f3cce"); 

    try {
      // Odošleme dáta na Web3Forms server
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await res.json();
      
      if (data.success) {
        setStatus("success");
        event.target.reset(); // Vymaže políčka po úspešnom odoslaní
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  // Rovnaké farby ako máš v App.jsx
  const INK = "#1C1B1F";
  const MUTED = "#7A7A82";

  return (
    <Container maxWidth="sm">
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Typography 
          variant="h3" 
          component="h1" 
          sx={{ 
            fontFamily: "'Fraunces', serif", 
            fontWeight: 500,
            mb: 2,
            color: INK
          }}
        >
          Napíšte nám
        </Typography>
        
        <Typography sx={{ color: MUTED, mb: 5, fontSize: "1.05rem" }}>
          Máte záujem o úvodnú konzultáciu alebo sa chcete len na niečo spýtať? Vyplňte formulár nižšie a my sa Vám čo najskôr ozveme.
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField 
            fullWidth 
            label="Vaše meno" 
            name="name" 
            required 
            margin="normal" 
            variant="outlined"
          />
          <TextField 
            fullWidth 
            label="Váš e-mail" 
            name="email" 
            type="email" 
            required 
            margin="normal" 
            variant="outlined"
          />
          <TextField 
            fullWidth 
            label="Správa" 
            name="message" 
            multiline 
            rows={5} 
            required 
            margin="normal" 
            variant="outlined"
          />
          
          <Button 
            type="submit" 
            disableElevation
            disabled={status === "sending"}
            sx={{ 
              mt: 3, 
              px: 4,
              py: 1.5,
              borderRadius: 100,
              bgcolor: INK, 
              color: "#fff",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              textTransform: "none",
              fontSize: "1rem",
              "&:hover": { bgcolor: "#000" },
              "&.Mui-disabled": { bgcolor: "#cccccc", color: "#666666" }
            }}
          >
            {status === "sending" ? "Odosiela sa..." : "Odoslať správu"}
          </Button>

          {/* Hlásenia po odoslaní */}
          {status === "success" && (
            <Alert severity="success" sx={{ mt: 3, borderRadius: 2 }}>
              Ďakujem! Vaša správa bola úspešne odoslaná.
            </Alert>
          )}
          {status === "error" && (
            <Alert severity="error" sx={{ mt: 3, borderRadius: 2 }}>
              Ospravedlňujeme sa, nastala chyba. Skúste to prosím neskôr.
            </Alert>
          )}
        </form>
      </Box>
    </Container>
  );
}

export default Kontakt;
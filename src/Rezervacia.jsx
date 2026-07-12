import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { Container, Typography, Box } from "@mui/material";

export default function Rezervacia() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "60min" });
      
      // POVINNÉ NASTAVENIE PRE EURÓPSKU DOMÉNU
      cal("preload", {
        calOrigin: "https://cal.eu"
      });

      cal("ui", {
        theme: "light",
        styles: {
          branding: { brandColor: "#1C1B1F" }
        },
        hideEventTypeDetails: false,
        layout: "month_view"
      });
    })();
  }, []);

  const INK = "#1C1B1F";
  const MUTED = "#7A7A82";

  return (
    <Container maxWidth="md">
      <Box sx={{ py: { xs: 8, md: 12 }, textAlign: "center" }}>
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
          Rezervujte si termín
        </Typography>
        
        <Typography sx={{ color: MUTED, mb: 6, fontSize: "1.05rem", maxWidth: 500, mx: "auto" }}>
          Vyberte si voľný čas na 60-minútovú lekciu. Po úspešnej rezervácii vám e-mailom prídu detaily a odkaz na stretnutie.
        </Typography>

        <Box 
          sx={{ 
            width: "100%", 
            minHeight: "700px",
            border: "1px solid #EAEAEA",
            borderRadius: 4,
            overflow: "hidden",
            bgcolor: "#fff"
          }}
        >
          {/* Pridaný atribút calOrigin priamo do komponentu */}
          <Cal 
            namespace="60min"
            calLink="pokus1/60min"
            calOrigin="https://cal.eu" 
            style={{ width: "100%", height: "100%", minHeight: "700px", overflow: "scroll" }}
            config={{ "layout": "month_view", "useSlotsViewOnSmallScreen": "true" }}
          />
        </Box>
      </Box>
    </Container>
  );
}
import { Container, Typography, Box, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

function OMne() {
  const navigate = useNavigate();

  return (
    <Container>
      <Box sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          O mne
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4, maxWidth: "600px", mx: "auto" }}>
          Ahoj, volám sa... a pomáham ľuďom zamilovať sa do španielčiny a zvládnuť slovenčinu s ľahkosťou.
        </Typography>
        
        {/* Tlačidlo na návrat domov */}
        <Button variant="outlined" onClick={() => navigate("/")}>
          Späť na domovskú stránku
        </Button>
      </Box>
    </Container>
  );
}

export default OMne;
import { useState } from "react";
import Particles from "./reactbit";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Box, Card, TextField, CardContent } from "@mui/material";
import axios from "axios";
import PredictionDialog from "./PredictionDialog";
const Diabetes = () => {
  const [age, setAge] = useState(0);
  const [height, setHeight] = useState(0);
  const [weight, setWeight] = useState(0);
  const [systolicbp, setSystolic] = useState(0);
  const [diastolicbp, setDiastolic] = useState(0);
  const [bloodsugar, setBloodsugar] = useState(0);
  const [cholesterol, setCholesterol] = useState(0);
  const [heartrate, setHeartrate] = useState(0);
  const [BMI, setBmi] = useState(0);
  const [oxygenlevel, setOxygenlevel] = useState(0);
  const [result, setResult] = useState("");
  const [open, setOpen] = useState(false);
  const handleClose = () => {
    setOpen(false);
  };
  const type = "diabetes";
  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const params = {
        type,
        age,
        height,
        weight,
        systolicbp,
        diastolicbp,
        bloodsugar,
        cholesterol,
        heartrate,
        BMI,
        oxygenlevel,
      };
      if (
        !age ||
        !height ||
        !weight ||
        !systolicbp ||
        !diastolicbp ||
        !bloodsugar ||
        !cholesterol ||
        !heartrate ||
        !BMI ||
        !oxygenlevel
      ) {
        alert("Please fill all fields");
        return;
      }
      axios.get("http://localhost:8080/diabetes", { params }).then((res) => {
        console.log(res.data);
        setResult(res.data);
        setOpen(true);
      });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(135deg, #0F172A, #1E3A8A, #2563EB)",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
        }}
      >
        <Particles
          particleColors={["#ffffff"]}
          particleCount={500}
          particleSpread={10}
          speed={0.2}
          particleBaseSize={100}
          moveParticlesOnHover={false}
          alphaParticles={false}
          disableRotation={false}
          pixelRatio={1}
        />
      </div>

      {/* Main Container */}
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: 2,
        }}
      >
        <Card
          sx={{
            width: {
              xs: "92%",
              sm: "75%",
              md: "55%",
              lg: "42%",
            },
            maxWidth: 700,
            borderRadius: 5,
            boxShadow: 10,
            backgroundColor: "rgba(255,255,255,0.88)",
            backdropFilter: "blur(6px)",
            padding: 3,
          }}
        >
          <CardContent>
            <Typography
              variant="h4"
              textAlign="center"
              sx={{
                marginBottom: 4,
                fontWeight: "bold",
                color: "#1E3A8A",
              }}
            >
              Diabetes Risk Prediction
            </Typography>

            <form
              style={{
                display: "grid",
                gridTemplateColumns:
                  window.innerWidth < 768 ? "1fr" : "1fr 1fr",
                gap: "18px",
              }}
            >
              <TextField
                fullWidth
                label="Age"
                type="number"
                onChange={(e) => setAge(e.target.value)}
              />
              <TextField
                fullWidth
                label="Height"
                type="number"
                onChange={(e) => setHeight(e.target.value)}
              />
              <TextField
                fullWidth
                label="Weight"
                type="number"
                onChange={(e) => setWeight(e.target.value)}
              />
              <TextField
                fullWidth
                label="BMI"
                type="number"
                onChange={(e) => setBmi(e.target.value)}
              />
              <TextField
                fullWidth
                label="Systolic"
                type="number"
                onChange={(e) => setSystolic(e.target.value)}
              />
              <TextField
                fullWidth
                label="Diastolic"
                type="number"
                onChange={(e) => setDiastolic(e.target.value)}
              />
              <TextField
                fullWidth
                label="Blood Sugar"
                type="number"
                onChange={(e) => setBloodsugar(e.target.value)}
              />
              <TextField
                fullWidth
                label="Cholesterol"
                type="number"
                onChange={(e) => setCholesterol(e.target.value)}
              />
              <TextField
                fullWidth
                label="Heart Rate"
                type="number"
                onChange={(e) => setHeartrate(e.target.value)}
              />
              <TextField
                fullWidth
                label="Oxygen Level"
                type="number"
                onChange={(e) => setOxygenlevel(e.target.value)}
              />
            </form>
            <Button
              fullWidth
              variant="contained"
              sx={{
                marginTop: 4,
                backgroundColor: "#2563EB",
                padding: "12px",
                fontSize: "16px",
                fontWeight: "bold",
                borderRadius: "10px",
                "&:hover": {
                  backgroundColor: "#1D4ED8",
                },
              }}
              onClick={handleSubmit}
            >
              Predict Risk
            </Button>
            <PredictionDialog
              open={open}
              handleClose={handleClose}
              result={result}
            />
          </CardContent>
        </Card>
      </Box>
    </div>
  );
};
export default Diabetes;

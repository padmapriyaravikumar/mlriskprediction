import { useState } from "react";
import {
  Box,
  Card,
  TextField,
  Button,
  CardContent,
  Typography,
  MenuItem,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import Particles from "./reactbit";
const Front = () => {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    if (type === "diabetes") {
      navigate("/diabetes");
    } else if (type === "pregnancy") {
      navigate("/pregnancy");
    }

    console.log({ name, type });
  };
  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#2B6CB0",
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
          particleCount={350}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={false}
          alphaParticles={false}
          disableRotation={false}
          pixelRatio={1}
        />
      </div>

      {/* Form Section */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: 2,
          zIndex: 1,
        }}
      >
        <Card
          sx={{
            width: {
              xs: "95%",
              sm: "80%",
              md: "55%",
              lg: "35%",
            },
            maxWidth: 450,
            boxShadow: 5,
            borderRadius: 4,
            padding: 2,
            backgroundColor: "#fff",
          }}
        >
          <CardContent>
            <Typography
              variant="h5"
              textAlign="center"
              sx={{
                marginBottom: "1.5rem",
                fontWeight: "bold",
              }}
            >
              Risk Prediction
            </Typography>

            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                sx={{ marginBottom: "1rem" }}
              />

              <TextField
                select
                fullWidth
                label="Select Type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                sx={{ marginBottom: "1.5rem" }}
              >
                <MenuItem value="diabetes">Diabetes</MenuItem>
                <MenuItem value="pregnancy">Pregnancy</MenuItem>
              </TextField>

              <Button
                fullWidth
                variant="contained"
                type="submit"
                sx={{
                  backgroundColor: "#2B6CB0",
                  padding: "10px",
                  fontSize: "16px",
                  "&:hover": {
                    backgroundColor: "#1E4E8C",
                  },
                }}
              >
                Submit
              </Button>
            </form>
          </CardContent>
        </Card>
      </Box>
    </div>
  );
};
export default Front;

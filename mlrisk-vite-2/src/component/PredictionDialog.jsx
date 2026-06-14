import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
}));
const PredictionDialog = ({ handleClose, result, open }) => {
  return (
    <div>
      <React.Fragment>
        <BootstrapDialog
          onClose={handleClose}
          aria-labelledby="customized-dialog-title"
          open={open}
        >
          <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
            Modal title
          </DialogTitle>
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={(theme) => ({
              position: "absolute",
              right: 8,
              top: 8,
              color: theme.palette.grey[500],
            })}
          >
            <CloseIcon />
          </IconButton>
          <DialogContent dividers>
            <Typography gutterBottom>
              {result && (
                <div>
                  <h3
                    style={{
                      borderRadius: 10,
                      border: "2px solid #990073",

                      width: "150px",
                      height: "40px",
                      padding: "10px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      margin: "0 auto",
                    }}
                  >
                    <span style={{ fontWeight: "normal" }}>Prediction:</span>
                    <span
                      style={{
                        color:
                          result.risk === "High"
                            ? "red"
                            : result.risk === "Low"
                              ? "yellow"
                              : result.risk === "Moderate"
                                ? "green"
                                : "black",
                      }}
                    >
                      {result.risk}
                    </span>
                  </h3>

                  <div
                    style={{
                      alignItems: "center",
                      display: "flex",
                      justifyContent: "center",
                      marginLeft: "20px",
                    }}
                  >
                    <p>
                      <span>Diet Advice:</span>
                      <span style={{ color: "#990073" }}>
                        <textarea
                          style={{
                            height: "50px",
                            width: "500px",
                            backgroundColor: "white",
                            color: "#990073",
                            fontStyle: "italic",
                          }}
                        >
                          {result.guidance.diet}
                        </textarea>
                      </span>
                    </p>
                  </div>
                  <div style={{ marginLeft: "20px" }}>
                    <p>
                      <span>Medical Advice:</span>
                      <span style={{ color: "#990073" }}>
                        <textarea
                          style={{
                            height: "50px",
                            width: "500px",
                            backgroundColor: "white",
                            color: "#990073",
                            fontStyle: "italic",
                          }}
                        >
                          {result.guidance.medical}
                        </textarea>
                      </span>
                    </p>
                  </div>
                </div>
              )}
            </Typography>
          </DialogContent>
          <DialogActions></DialogActions>
        </BootstrapDialog>
      </React.Fragment>
    </div>
  );
};
export default PredictionDialog;

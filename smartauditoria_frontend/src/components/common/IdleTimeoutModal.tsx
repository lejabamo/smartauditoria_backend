import React from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Box } from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

interface IdleTimeoutModalProps {
  open: boolean;
  secondsRemaining: number;
  onStayLoggedIn: () => void;
  onLogoutNow: () => void;
}

export const IdleTimeoutModal: React.FC<IdleTimeoutModalProps> = ({
  open,
  secondsRemaining,
  onStayLoggedIn,
  onLogoutNow,
}) => {
  return (
    <Dialog open={open} maxWidth="xs" fullWidth>
      <DialogTitle component="div" sx={{ display: "flex", alignItems: "center", gap: 1, color: "#1D3867" }}>
        <AccessTimeIcon color="warning" />
        <Typography component="span" variant="h6" fontWeight={700}>
          Aviso de Inactividad
        </Typography>
      </DialogTitle>
      <DialogContent>
        <Typography variant="body1" sx={{ color: "#475569", mb: 2 }}>
          Tu sesión está a punto de expirar por inactividad. Por motivos de seguridad institucional, se cerrará automáticamente en:
        </Typography>
        <Box
          sx={{
            p: 2,
            bgcolor: "rgba(235, 100, 8, 0.08)",
            borderRadius: 2,
            textAlign: "center",
            border: "1px solid rgba(235, 100, 8, 0.2)",
          }}
        >
          <Typography variant="h3" fontWeight={800} sx={{ color: "#eb6408" }}>
            {secondsRemaining}s
          </Typography>
          <Typography variant="caption" sx={{ color: "#64748b" }}>
            segundos restantes
          </Typography>
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 2, gap: 1 }}>
        <Button variant="outlined" color="inherit" onClick={onLogoutNow} sx={{ textTransform: "none" }}>
          Cerrar sesión ahora
        </Button>
        <Button variant="contained" color="primary" onClick={onStayLoggedIn} sx={{ textTransform: "none" }} autoFocus>
          Continuar sesión
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default IdleTimeoutModal;

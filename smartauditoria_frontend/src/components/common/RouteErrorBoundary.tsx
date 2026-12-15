import React, { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";
import { Box, Typography, Button, Paper, Alert } from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import DashboardIcon from "@mui/icons-material/Dashboard";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class RouteErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("RouteErrorBoundary capturó una excepción en la vista:", error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  private handleGoDashboard = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = "/dashboard";
  };

  public render() {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "60vh",
            p: 3,
          }}
        >
          <Paper
            elevation={3}
            sx={{
              p: 4,
              maxWidth: 600,
              width: "100%",
              textAlign: "center",
              borderRadius: 3,
            }}
          >
            <Alert severity="warning" sx={{ mb: 3, textAlign: "left" }}>
              <Typography variant="subtitle1" fontWeight={600}>
                Atención requerida en la vista actual
              </Typography>
              <Typography variant="body2" sx={{ mt: 0.5 }}>
                {this.state.error?.message ||
                  "Ocurrió un error inesperado al renderizar este módulo. El menú lateral y el resto del sistema siguen disponibles."}
              </Typography>
            </Alert>

            <Box sx={{ display: "flex", gap: 2, justifyContent: "center", mt: 2 }}>
              <Button
                variant="contained"
                color="primary"
                startIcon={<RefreshIcon />}
                onClick={this.handleReset}
                sx={{ textTransform: "none", borderRadius: 2 }}
              >
                Reintentar vista
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                startIcon={<DashboardIcon />}
                onClick={this.handleGoDashboard}
                sx={{ textTransform: "none", borderRadius: 2 }}
              >
                Ir al Dashboard
              </Button>
            </Box>
          </Paper>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default RouteErrorBoundary;

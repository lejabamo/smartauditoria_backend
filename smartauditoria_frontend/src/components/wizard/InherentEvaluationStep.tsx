import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Chip,
  Grid,
  Paper,
  Tooltip,
  IconButton,
  Alert,
  Fade,
  Stack,
  Button,
} from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import WarningIcon from '@mui/icons-material/Warning';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HelpIcon from '@mui/icons-material/Help';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import '../../styles/design-system.css';

interface InherentEvaluationStepProps {
  data: {
    probabilidad: string;
    impacto: string;
    nivelRiesgo: string;
    justificacion: string;
  };
  onUpdate: (data: {
    probabilidad: string;
    impacto: string;
    nivelRiesgo: string;
    justificacion: string;
  }) => void;
  // Props opcionales para sugerencias de normatividad
  amenaza?: string;
  controles?: string[];
}

interface LevelDefinition {
  value: string;
  label: string;
  description: string;
  color: string;
  icon: React.ReactNode;
  examples: string[];
}

const InherentEvaluationStep: React.FC<InherentEvaluationStepProps> = ({
  data,
  onUpdate,
  amenaza = '',
  controles = []
}) => {
  const [currentStep, setCurrentStep] = useState<'probability' | 'impact' | 'justification'>('probability');
  const [probabilityValue, setProbabilityValue] = useState(0);
  const [impactValue, setImpactValue] = useState(0);
  const [justification, setJustification] = useState(data.justificacion || '');

  // Definiciones de niveles con contexto
  const probabilityLevels: LevelDefinition[] = [
    {
      value: 'Frecuente',
      label: 'Frecuente',
      description: 'Ocurre varias veces al año',
      color: '#EF4444',
      icon: <WarningIcon />,
      examples: ['Fallas diarias de sistema', 'Ataques de phishing semanales', 'Errores de usuario frecuentes']
    },
    {
      value: 'Probable',
      label: 'Probable',
      description: 'Ocurre al menos una vez al año',
      color: '#F59E0B',
      icon: <TrendingUpIcon />,
      examples: ['Fallas mensuales', 'Incidentes de seguridad trimestrales', 'Errores de configuración']
    },
    {
      value: 'Ocasional',
      label: 'Ocasional',
      description: 'Ocurre cada 2-3 años',
      color: '#F59E0B',
      icon: <InfoIcon />,
      examples: ['Fallas de hardware', 'Ataques dirigidos', 'Errores de software críticos']
    },
    {
      value: 'Posible',
      label: 'Posible',
      description: 'Ocurre cada 5-10 años',
      color: '#10B981',
      icon: <CheckCircleIcon />,
      examples: ['Desastres naturales', 'Ataques avanzados', 'Fallas de infraestructura']
    },
    {
      value: 'Improbable',
      label: 'Improbable',
      description: 'Muy raro, menos de una vez cada 10 años',
      color: '#10B981',
      icon: <CheckCircleIcon />,
      examples: ['Ataques de estado', 'Desastres catastróficos', 'Fallas múltiples simultáneas']
    }
  ];

  const impactLevels: LevelDefinition[] = [
    {
      value: 'Insignificante',
      label: 'Insignificante',
      description: 'Sin impacto significativo en la operación',
      color: '#10B981',
      icon: <CheckCircleIcon />,
      examples: ['Interrupción menor', 'Pérdida de datos no críticos', 'Retraso mínimo']
    },
    {
      value: 'Menor',
      label: 'Menor',
      description: 'Impacto limitado, recuperación rápida',
      color: '#10B981',
      icon: <CheckCircleIcon />,
      examples: ['Interrupción de horas', 'Pérdida de datos recuperables', 'Retraso de días']
    },
    {
      value: 'Moderado',
      label: 'Moderado',
      description: 'Impacto significativo pero manejable',
      color: '#F59E0B',
      icon: <WarningIcon />,
      examples: ['Interrupción de días', 'Pérdida de datos parcial', 'Retraso de semanas']
    },
    {
      value: 'Mayor',
      label: 'Mayor',
      description: 'Impacto severo en operaciones críticas',
      color: '#EF4444',
      icon: <WarningIcon />,
      examples: ['Interrupción de semanas', 'Pérdida de datos importantes', 'Retraso de meses']
    },
    {
      value: 'Catastrofico',
      label: 'Catastrófico',
      description: 'Pérdida total o impacto crítico',
      color: '#EF4444',
      icon: <WarningIcon />,
      examples: ['Pérdida total del activo', 'Interrupción permanente', 'Impacto legal severo']
    }
  ];

  // Funcion para calcular el nivel de riesgo
  const calculateRiskLevel = (prob: string, imp: string): string => {
    const probIndex = probabilityLevels.findIndex(p => p.value === prob);
    const impIndex = impactLevels.findIndex(i => i.value === imp);
    
    if (probIndex === -1 || impIndex === -1) return 'LOW';
    
    // Matriz de riesgo (probabilidad x impacto)
    // Orden: Insignificante, Menor, Moderado, Mayor, Catastrofico
    const riskMatrix = [
      ['MEDIUM', 'HIGH', 'HIGH', 'HIGH', 'HIGH'],      // Frecuente
      ['MEDIUM', 'MEDIUM', 'HIGH', 'HIGH', 'HIGH'],    // Probable
      ['LOW', 'MEDIUM', 'MEDIUM', 'HIGH', 'HIGH'],     // Ocasional
      ['LOW', 'LOW', 'MEDIUM', 'MEDIUM', 'HIGH'],      // Posible
      ['LOW', 'LOW', 'LOW', 'MEDIUM', 'MEDIUM']        // Improbable
    ];
    
    return riskMatrix[probIndex][impIndex];
  };

  // Funcion para obtener el color del nivel de riesgo
  const getRiskColor = (level: string): string => {
    switch (level) {
      case 'LOW': return '#10B981';
      case 'MEDIUM': return '#F59E0B';
      case 'HIGH': return '#EF4444';
      default: return '#6B7280';
    }
  };

  // Funcion para obtener el texto del nivel de riesgo
  const getRiskText = (level: string): string => {
    switch (level) {
      case 'LOW': return 'BAJO';
      case 'MEDIUM': return 'MEDIO';
      case 'HIGH': return 'ALTO';
      default: return 'NO DEFINIDO';
    }
  };

  // Efectos para sincronizar con datos externos utilizando valores primitivos
  useEffect(() => {
    const probIndex = probabilityLevels.findIndex(p => p.value === data.probabilidad);
    const impIndex = impactLevels.findIndex(i => i.value === data.impacto);
    
    const targetProbIndex = probIndex >= 0 ? probIndex : 0;
    const targetImpIndex = impIndex >= 0 ? impIndex : 0;
    const targetJustification = data.justificacion || '';
    
    setProbabilityValue(prev => prev !== targetProbIndex ? targetProbIndex : prev);
    setImpactValue(prev => prev !== targetImpIndex ? targetImpIndex : prev);
    setJustification(prev => prev !== targetJustification ? targetJustification : prev);
  }, [data.probabilidad, data.impacto, data.justificacion]);



  const handleProbabilityChange = (event: Event, newValue: number | number[]) => {
    setProbabilityValue(newValue as number);
    setCurrentStep('impact');
  };

  const handleImpactChange = (event: Event, newValue: number | number[]) => {
    setImpactValue(newValue as number);
    setCurrentStep('justification');
  };

  const handleJustificationChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    setJustification(newValue);
    // Actualizar inmediatamente sin esperar al useEffect para evitar bucles
    if (probabilityValue >= 0 && impactValue >= 0) {
      const selectedProb = probabilityLevels[probabilityValue];
      const selectedImp = impactLevels[impactValue];
      const riskLevel = calculateRiskLevel(selectedProb.value, selectedImp.value);
      
      onUpdate({
        probabilidad: selectedProb.value,
        impacto: selectedImp.value,
        nivelRiesgo: riskLevel,
        justificacion: newValue
      });
    }
  };

  const selectedProbability = probabilityLevels[probabilityValue];
  const selectedImpact = impactLevels[impactValue];
  const currentRiskLevel = calculateRiskLevel(selectedProbability?.value || '', selectedImpact?.value || '');

  return (
    <Box>
      {/* Header con progreso */}
      <Box sx={{ mb: 1.5 }}>
        <Typography variant="h6" className="font-poppins" sx={{ color: '#1E3A8A', mb: 1 }}>
          Evaluación Inherente del Riesgo
        </Typography>
        
        {/* Indicador de pasos ELIMINADO para reducir sobrecarga cognitiva */}
      </Box>
      <Grid container spacing={2}>
        {/* Panel Principal - evaluación Unificada */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
            <CardContent sx={{ p: 2.5, pt: 2.5, minHeight: '400px' }}>
              <Box>
                <Alert severity="info" sx={{ mb: 3, borderRadius: '12px' }}>
                  <strong>Interacción Rápida:</strong> Puedes establecer la probabilidad y el impacto haciendo clic directamente en las celdas de la <b>Matriz de Riesgo</b> del panel derecho, o seleccionándolos en las listas.
                </Alert>
                
                  <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <FormControl fullWidth variant="outlined">
                      <InputLabel id="probabilidad-label">Probabilidad de Ocurrencia</InputLabel>
                      <Select
                        labelId="probabilidad-label"
                        id="probabilidad-select"
                        value={probabilityValue ?? 0}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setProbabilityValue(val);
                          if (val >= 0 && impactValue >= 0) {
                            const selectedProb = probabilityLevels[val];
                            const selectedImp = impactLevels[impactValue];
                            const riskLevel = calculateRiskLevel(selectedProb.value, selectedImp.value);
                            onUpdate({
                              probabilidad: selectedProb.value,
                              impacto: selectedImp.value,
                              nivelRiesgo: riskLevel,
                              justificacion: justification
                            });
                          }
                        }}
                        label="Probabilidad de Ocurrencia"
                      >
                        {probabilityLevels.map((lvl, idx) => (
                          <MenuItem key={`prob-item-${idx}`} value={idx}>{lvl.label} - {lvl.description}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <FormControl fullWidth variant="outlined">
                      <InputLabel id="impacto-label">Nivel de Impacto</InputLabel>
                      <Select
                        labelId="impacto-label"
                        id="impacto-select"
                        value={impactValue ?? 0}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setImpactValue(val);
                          if (probabilityValue >= 0 && val >= 0) {
                            const selectedProb = probabilityLevels[probabilityValue];
                            const selectedImp = impactLevels[val];
                            const riskLevel = calculateRiskLevel(selectedProb.value, selectedImp.value);
                            onUpdate({
                              probabilidad: selectedProb.value,
                              impacto: selectedImp.value,
                              nivelRiesgo: riskLevel,
                              justificacion: justification
                            });
                          }
                        }}
                        label="Nivel de Impacto"
                      >
                        {impactLevels.map((lvl, idx) => (
                          <MenuItem key={`imp-item-${idx}`} value={idx}>{lvl.label} - {lvl.description}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>

                <Box sx={{ mt: 3 }}>
                  <Typography variant="h6" className="font-poppins" sx={{ color: '#1E3A8A', mb: 1.5 }}>
                    Justifica tu evaluación
                  </Typography>
                  
                  {/* Asistente de Justificación Técnica ISO 27005 / DAFP V7 */}
                  <Box sx={{
                    mb: 2.5,
                    p: 2,
                    borderRadius: 2,
                    backgroundColor: '#F0F9FF',
                    border: '1px solid #BAE6FD',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 1.5
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <AutoAwesomeIcon sx={{ color: '#0284C7' }} />
                      <Typography variant="body2" sx={{ color: '#0369A1', fontWeight: 500 }}>
                        Asistente Normativo ISO 27005:2022 & DAFP V7 disponible para estructurar la justificación.
                      </Typography>
                    </Box>
                    <Button
                      size="small"
                      variant="contained"
                      startIcon={<AutoAwesomeIcon />}
                      onClick={() => {
                        const selectedProb = probabilityLevels[probabilityValue]?.value || data.probabilidad || 'Probable';
                        const selectedImp = impactLevels[impactValue]?.value || data.impacto || 'Mayor';
                        const riskLevel = calculateRiskLevel(selectedProb, selectedImp);
                        const autoJust = `Evaluación realizada conforme a la Guía Integral de Riesgos DAFP V7 y el estándar internacional ISO/IEC 27005:2022 (Cláusula 8.2). ` +
                          `Para el vector de riesgo "${amenaza || 'Amenaza identificada'}", la probabilidad se califica como "${selectedProb}" considerando los vectores de exposición y controles preventivos actuales. ` +
                          `El impacto se califica como "${selectedImp}" evaluando las consecuencias sobre la confidencialidad, integridad y disponibilidad de la información misional. ` +
                          `El nivel de riesgo inherente resultante se ubica en zona "${riskLevel}".`;
                        setJustification(autoJust);
                        onUpdate({
                          probabilidad: selectedProb,
                          impacto: selectedImp,
                          nivelRiesgo: riskLevel,
                          justificacion: autoJust
                        });
                      }}
                      sx={{
                        textTransform: 'none',
                        borderRadius: 2,
                        backgroundColor: '#0284C7',
                        '&:hover': { backgroundColor: '#0369A1' }
                      }}
                    >
                      Autocompletar Justificación ISO 27005
                    </Button>
                  </Box>
                  
                  {/* Campo de texto para justificación */}
                  <TextField
                    fullWidth
                    multiline
                    rows={6}
                    value={justification}
                    onChange={handleJustificationChange}
                    placeholder="Explica por qué seleccionaste estos niveles de probabilidad e impacto. Incluye evidencia, datos históricos, o análisis que respalde tu evaluación. Puedes usar las sugerencias de normatividad ISO arriba..."
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#1E3A8A',
                        },
                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#1E3A8A',
                          borderWidth: 2,
                        },
                      },
                    }}
                  />
                  
                  <Typography variant="caption" className="font-roboto" sx={{ color: '#6B7280', mt: 1, display: 'block' }}>
                    💡 Tip: Usa las sugerencias de normatividad ISO arriba para crear una justificación sólida basada en estándares reconocidos.
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Panel Lateral - Resultado y Referencia */}
        <Grid  size={{ xs: 12, md: 4 }}>
          <Stack spacing={3}>
            {/* Resultado en Tiempo Real */}
            <Card sx={{ borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" className="font-poppins" sx={{ color: '#1E3A8A', mb: 3 }}>
                  Resultado de la Evaluación
                </Typography>
                
                {selectedProbability && selectedImpact ? (
                  <Box>
                    <Box sx={{ 
                      p: 3, 
                      borderRadius: '12px', 
                      backgroundColor: `${getRiskColor(currentRiskLevel)}20`,
                      border: `2px solid ${getRiskColor(currentRiskLevel)}`,
                      textAlign: 'center',
                      mb: 3
                    }}>
                      <Typography variant="h4" className="font-poppins" sx={{ 
                        color: getRiskColor(currentRiskLevel),
                        fontWeight: 700,
                        mb: 1
                      }}>
                        {getRiskText(currentRiskLevel)}
                      </Typography>
                      <Typography variant="body2" className="font-roboto" sx={{ color: '#6B7280' }}>
                        Nivel de Riesgo Inherente
                      </Typography>
                    </Box>
                    
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" className="font-poppins" sx={{ color: '#374151', mb: 1 }}>
                        Probabilidad: {selectedProbability.label}
                      </Typography>
                      <Typography variant="body2" className="font-roboto" sx={{ color: '#6B7280', mb: 2 }}>
                        {selectedProbability.description}
                      </Typography>
                    </Box>
                    
                    <Box>
                      <Typography variant="subtitle2" className="font-poppins" sx={{ color: '#374151', mb: 1 }}>
                        Impacto: {selectedImpact.label}
                      </Typography>
                      <Typography variant="body2" className="font-roboto" sx={{ color: '#6B7280' }}>
                        {selectedImpact.description}
                      </Typography>
                    </Box>
                  </Box>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <Typography variant="body1" className="font-roboto" sx={{ color: '#6B7280' }}>
                      Completa la evaluación para ver el resultado
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>

            {/* Matriz de Referencia Mejorada */}
            <Card sx={{ borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6" className="font-poppins" sx={{ color: '#1E3A8A' }}>
                    Matriz de Riesgo
                  </Typography>
                  <Tooltip 
                    title={
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                          ¿Cómo usar esta matriz?
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          <strong>1. Visualización:</strong> Cada celda muestra el nivel de riesgo resultante de combinar probabilidad (filas) e impacto (columnas).
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          <strong>2. Selección rápida:</strong> Haz clic en cualquier celda para seleccionar esa combinación directamente.
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          <strong>3. Interpretación:</strong> Los colores indican la criticidad: Verde (Bajo), Naranja (Medio), Rojo (Alto).
                        </Typography>
                        <Typography variant="body2">
                          <strong>4. Referencia:</strong> Úsala para validar tu evaluación o para selección rápida si ya conoces los valores.
                        </Typography>
                      </Box>
                    }
                    arrow
                    placement="left"
                  >
                    <IconButton size="small" sx={{ color: '#1E3A8A' }}>
                      <HelpIcon />
                    </IconButton>
                  </Tooltip>
                </Box>
                
                <Alert severity="info" sx={{ mb: 2, borderRadius: '8px', fontSize: '0.75rem' }}>
                  <Typography variant="caption" className="font-roboto">
                    <strong>Tip:</strong> Haz clic en cualquier celda para seleccionar esa combinación de probabilidad e impacto. La celda resaltada muestra tu selección actual.
                  </Typography>
                </Alert>
                
                <Box sx={{ fontSize: '0.75rem' }}>
                  {/* Encabezado de columnas (Impacto) */}
                  <Box sx={{ display: 'grid', gridTemplateColumns: '100px repeat(5, 1fr)', gap: 0.5, mb: 1 }}>
                    <Box></Box>
                    {impactLevels.map((level, index) => (
                      <Tooltip
                        key={`impact-header-${level.value}-${index}`}
                        title={
                          <Box>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                              {level.label}
                            </Typography>
                            <Typography variant="body2">{level.description}</Typography>
                            {level.examples.length > 0 && (
                              <Typography variant="caption" sx={{ mt: 0.5, display: 'block', fontStyle: 'italic' }}>
                                Ej: {level.examples[0]}
                              </Typography>
                            )}
                          </Box>
                        }
                        arrow
                      >
                        <Typography 
                          variant="caption" 
                          className="font-roboto" 
                          sx={{ 
                            textAlign: 'center', 
                            fontWeight: 600,
                            color: '#374151',
                            cursor: 'help',
                            fontSize: '0.7rem',
                            lineHeight: 1.2
                          }}
                        >
                          {level.label}
                        </Typography>
                      </Tooltip>
                    ))}
                  </Box>
                  
                  {/* Filas de probabilidad */}
                  {probabilityLevels.map((probLevel, probIndex) => (
                    <Box key={`prob-row-${probLevel.value}-${probIndex}`} sx={{ display: 'grid', gridTemplateColumns: '100px repeat(5, 1fr)', gap: 0.5, mb: 0.5 }}>
                      <Tooltip
                        title={
                          <Box>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                              {probLevel.label}
                            </Typography>
                            <Typography variant="body2">{probLevel.description}</Typography>
                            {probLevel.examples.length > 0 && (
                              <Typography variant="caption" sx={{ mt: 0.5, display: 'block', fontStyle: 'italic' }}>
                                Ej: {probLevel.examples[0]}
                              </Typography>
                            )}
                          </Box>
                        }
                        arrow
                        placement="left"
                      >
                        <Typography 
                          variant="caption" 
                          className="font-roboto" 
                          sx={{ 
                            fontWeight: 600,
                            color: '#374151',
                            display: 'flex',
                            alignItems: 'center',
                            cursor: 'help',
                            fontSize: '0.7rem',
                            lineHeight: 1.2
                          }}
                        >
                          {probLevel.label}
                        </Typography>
                      </Tooltip>
                      {impactLevels.map((impLevel, impIndex) => {
                        const riskLevel = calculateRiskLevel(probLevel.value, impLevel.value);
                        const isSelected = selectedProbability?.value === probLevel.value && selectedImpact?.value === impLevel.value;
                        const riskText = getRiskText(riskLevel);
                        const riskColor = getRiskColor(riskLevel);
                        
                        // Obtener recomendacion segun el nivel
                        const getRecommendation = (level: string) => {
                          switch(level) {
                            case 'HIGH':
                              return 'Accion inmediata requerida';
                            case 'MEDIUM':
                              return 'Monitoreo y plan de mitigacion';
                            case 'LOW':
                              return 'Aceptable con monitoreo';
                            default:
                              return '';
                          }
                        };
                        
                        return (
                          <Tooltip
                            key={`cell-tooltip-${probLevel.value}-${impLevel.value}`}
                            title={
                              <Box>
                                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                                  Riesgo {riskText}
                                </Typography>
                                <Typography variant="body2" sx={{ mb: 0.5 }}>
                                  <strong>Probabilidad:</strong> {probLevel.label}
                                </Typography>
                                <Typography variant="body2" sx={{ mb: 0.5 }}>
                                  <strong>Impacto:</strong> {impLevel.label}
                                </Typography>
                                <Typography variant="caption" sx={{ 
                                  display: 'block', 
                                  mt: 1, 
                                  pt: 1, 
                                  borderTop: '1px solid rgba(255,255,255,0.2)',
                                  fontStyle: 'italic'
                                }}>
                                  {getRecommendation(riskLevel)}
                                </Typography>
                              </Box>
                            }
                            arrow
                          >
                            <Box
                              sx={{
                                width: '100%',
                                minHeight: 32,
                                backgroundColor: riskColor,
                                borderRadius: '6px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: isSelected ? '3px solid #1E3A8A' : '2px solid rgba(255,255,255,0.3)',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                position: 'relative',
                                boxShadow: isSelected ? '0 4px 12px rgba(30, 58, 138, 0.3)' : 'none',
                                '&:hover': {
                                  transform: 'scale(1.05)',
                                  boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                                  zIndex: 1
                                }
                              }}
                              onClick={() => {
                                setProbabilityValue(probIndex);
                                setImpactValue(impIndex);
                                setCurrentStep('justification');
                              }}
                            >
                              <Typography variant="caption" sx={{ 
                                color: 'white', 
                                fontWeight: 700,
                                fontSize: '0.7rem',
                                textShadow: '0 1px 2px rgba(0,0,0,0.2)'
                              }}>
                                {riskText}
                              </Typography>
                              {isSelected && (
                                <Box sx={{
                                  position: 'absolute',
                                  top: -8,
                                  right: -8,
                                  width: 20,
                                  height: 20,
                                  borderRadius: '50%',
                                  backgroundColor: '#1E3A8A',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  border: '2px solid white',
                                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                                }}>
                                  <CheckCircleIcon sx={{ fontSize: 12, color: 'white' }} />
                                </Box>
                              )}
                            </Box>
                          </Tooltip>
                        );
                      })}
                    </Box>
                  ))}
                </Box>
                
                {/* Leyenda mejorada */}
                <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid #E5E7EB' }}>
                  <Typography variant="caption" className="font-roboto" sx={{ fontWeight: 600, color: '#374151', mb: 1, display: 'block' }}>
                    Niveles de Riesgo:
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ width: 16, height: 16, backgroundColor: '#10B981', borderRadius: '4px', border: '1px solid rgba(0,0,0,0.1)' }}></Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="caption" className="font-roboto" sx={{ fontWeight: 600 }}>Bajo</Typography>
                        <Typography variant="caption" className="font-roboto" sx={{ color: '#6B7280', display: 'block', fontSize: '0.65rem' }}>
                          Riesgo aceptable, monitoreo rutinario
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ width: 16, height: 16, backgroundColor: '#F59E0B', borderRadius: '4px', border: '1px solid rgba(0,0,0,0.1)' }}></Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="caption" className="font-roboto" sx={{ fontWeight: 600 }}>Medio</Typography>
                        <Typography variant="caption" className="font-roboto" sx={{ color: '#6B7280', display: 'block', fontSize: '0.65rem' }}>
                          Requiere plan de mitigacion y monitoreo
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ width: 16, height: 16, backgroundColor: '#EF4444', borderRadius: '4px', border: '1px solid rgba(0,0,0,0.1)' }}></Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="caption" className="font-roboto" sx={{ fontWeight: 600 }}>Alto</Typography>
                        <Typography variant="caption" className="font-roboto" sx={{ color: '#6B7280', display: 'block', fontSize: '0.65rem' }}>
                          Accion inmediata requerida, prioridad alta
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default InherentEvaluationStep;






import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Typography,
  Grid,
  Chip,
  CircularProgress,
  Alert,
  Stack,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SecurityIcon from '@mui/icons-material/Security';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ShieldIcon from '@mui/icons-material/Shield';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { dashboardService } from '../../services/backend';
import '../../styles/design-system.css';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

const TendenciasSeguridad: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [tendenciasData, setTendenciasData] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoriaFilter, setCategoriaFilter] = useState('');
  const [nivelFilter, setNivelFilter] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    cargarTendencias();
  }, []);

  const cargarTendencias = async () => {
    try {
      setLoading(true);
      const data = await dashboardService.getTendenciasSeguridad();
      setTendenciasData(data);
    } catch (error: any) {
      console.error('Error cargando tendencias:', error);
      toast.error('Error al cargar las tendencias de seguridad');
    } finally {
      setLoading(false);
    }
  };

  // Preparar datos para graficos
  const datosPorCategoria = React.useMemo(() => {
    if (!tendenciasData?.estadisticas?.por_categoria) return [];
    return Object.entries(tendenciasData.estadisticas.por_categoria).map(([categoria, data]: [string, any]) => ({
      categoria,
      total: data.total,
      con_controles: data.con_controles,
      sin_controles: data.total - data.con_controles,
    }));
  }, [tendenciasData]);

  const datosComparacionRiesgo = React.useMemo(() => {
    if (!tendenciasData?.riesgos) return [];
    const niveles = { 'Bajo': 1, 'Medio': 2, 'Alto': 3 };
    const inherente = { 'Bajo': 0, 'Medio': 0, 'Alto': 0 };
    const residual = { 'Bajo': 0, 'Medio': 0, 'Alto': 0 };

    tendenciasData.riesgos.forEach((riesgo: any) => {
      if (riesgo.evaluacion_inherente?.nivel) {
        const nivel = riesgo.evaluacion_inherente.nivel;
        if (nivel in inherente) {
          inherente[nivel as keyof typeof inherente]++;
        }
      }
      if (riesgo.evaluacion_residual?.nivel) {
        const nivel = riesgo.evaluacion_residual.nivel;
        if (nivel in residual) {
          residual[nivel as keyof typeof residual]++;
        }
      }
    });

    return [
      { nivel: 'Bajo', Inherente: inherente.Bajo, Residual: residual.Bajo },
      { nivel: 'Medio', Inherente: inherente.Medio, Residual: residual.Medio },
      { nivel: 'Alto', Inherente: inherente.Alto, Residual: residual.Alto },
    ];
  }, [tendenciasData]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!tendenciasData) {
    return (
      <Box p={3}>
        <Alert severity="error">
          No se pudieron cargar las tendencias de seguridad. Intente de nuevo mas tarde.
        </Alert>
      </Box>
    );
  }

  const { estadisticas, riesgos } = tendenciasData;

  const categoriasDisponibles = Array.from(
    new Set((riesgos || []).map((r: any) => r.categoria).filter(Boolean))
  ) as string[];

  const riesgosFiltrados = (riesgos || []).filter((r: any) => {
    const term = searchQuery.trim().toLowerCase();
    const matchText =
      !term ||
      String(r.nombre_riesgo || '').toLowerCase().includes(term) ||
      String(r.activo?.nombre || '').toLowerCase().includes(term);
    const matchCat = !categoriaFilter || r.categoria === categoriaFilter;
    const matchNivel =
      !nivelFilter ||
      String(r.evaluacion_inherente?.nivel || '').toLowerCase() === nivelFilter.toLowerCase() ||
      String(r.evaluacion_residual?.nivel || '').toLowerCase() === nivelFilter.toLowerCase();
    return matchText && matchCat && matchNivel;
  });

  const riesgosPaginados = riesgosFiltrados.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" spacing={2} mb={4}>
        <IconButton onClick={() => navigate('/reportes')} sx={{ color: '#1E3A8A' }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" className="font-poppins" sx={{ color: '#1E3A8A', fontWeight: 600 }}>
          Tendencias de Seguridad
        </Typography>
      </Stack>

      <Typography variant="body1" className="font-roboto" sx={{ color: '#6B7280', mb: 4 }}>
        Análisis de riesgos identificados, controles aplicados y efectividad de las medidas de mitigación.
      </Typography>

      {/* Cards de Resumen */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid  size={{ xs: 12, md: 3, sm: 6 }}>
          <Card sx={{ borderRadius: '12px', boxShadow: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h5" className="font-poppins" sx={{ fontWeight: 700, color: '#1E3A8A' }}>
                    {estadisticas?.total_riesgos || 0}
                  </Typography>
                  <Typography variant="body2" className="font-roboto" sx={{ color: '#6B7280' }}>
                    Total Riesgos Evaluados
                  </Typography>
                </Box>
                <SecurityIcon sx={{ fontSize: 40, color: '#3B82F6' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid  size={{ xs: 12, md: 3, sm: 6 }}>
          <Card sx={{ borderRadius: '12px', boxShadow: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h5" className="font-poppins" sx={{ fontWeight: 700, color: '#1E3A8A' }}>
                    {estadisticas?.con_controles || 0}
                  </Typography>
                  <Typography variant="body2" className="font-roboto" sx={{ color: '#6B7280' }}>
                    Con Controles Aplicados
                  </Typography>
                  <Typography variant="caption" className="font-roboto" sx={{ color: '#10B981' }}>
                    {estadisticas?.total_riesgos > 0
                      ? ((estadisticas.con_controles / estadisticas.total_riesgos) * 100).toFixed(1)
                      : 0}%
                  </Typography>
                </Box>
                <ShieldIcon sx={{ fontSize: 40, color: '#10B981' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid  size={{ xs: 12, md: 3, sm: 6 }}>
          <Card sx={{ borderRadius: '12px', boxShadow: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h5" className="font-poppins" sx={{ fontWeight: 700, color: '#1E3A8A' }}>
                    {estadisticas?.sin_controles || 0}
                  </Typography>
                  <Typography variant="body2" className="font-roboto" sx={{ color: '#6B7280' }}>
                    Sin Controles
                  </Typography>
                </Box>
                <CancelIcon sx={{ fontSize: 40, color: '#EF4444' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid  size={{ xs: 12, md: 3, sm: 6 }}>
          <Card sx={{ borderRadius: '12px', boxShadow: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h5" className="font-poppins" sx={{ fontWeight: 700, color: '#1E3A8A' }}>
                    {estadisticas?.mejora_riesgo || 0}
                  </Typography>
                  <Typography variant="body2" className="font-roboto" sx={{ color: '#6B7280' }}>
                    Riesgos Mejorados
                  </Typography>
                  <Typography variant="caption" className="font-roboto" sx={{ color: '#10B981' }}>
                    Inherente → Residual
                  </Typography>
                </Box>
                <TrendingUpIcon sx={{ fontSize: 40, color: '#10B981' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Graficos */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid  size={{ xs: 12, md: 6 }}>
          <Card sx={{ borderRadius: '12px', boxShadow: 3 }}>
            <CardHeader
              title="Riesgos por Categoría"
              titleTypographyProps={{ className: 'font-poppins', fontWeight: 600, color: '#1E3A8A' }}
            />
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={datosPorCategoria}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="categoria" tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="con_controles" name="Con Controles" fill="#10B981" radius={[10, 10, 0, 0]} />
                  <Bar dataKey="sin_controles" name="Sin Controles" fill="#EF4444" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid  size={{ xs: 12, md: 6 }}>
          <Card sx={{ borderRadius: '12px', boxShadow: 3 }}>
            <CardHeader
              title="Comparación Inherente vs Residual"
              titleTypographyProps={{ className: 'font-poppins', fontWeight: 600, color: '#1E3A8A' }}
            />
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={datosComparacionRiesgo}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="nivel" tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Inherente" name="Riesgo Inherente" fill="#F59E0B" radius={[10, 10, 0, 0]} />
                  <Bar dataKey="Residual" name="Riesgo Residual" fill="#10B981" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabla de Riesgos con filtros, chips y paginación (SCRUM-61 / HU-040) */}
      <Card sx={{ borderRadius: '12px', boxShadow: 3 }}>
        <CardHeader
          title={`Detalle de Riesgos y Controles (${riesgosFiltrados.length})`}
          titleTypographyProps={{ className: 'font-poppins', fontWeight: 600, color: '#1E3A8A' }}
        />
        <CardContent>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid size={{ xs: 12, md: 5 }}>
              <TextField
                fullWidth
                size="small"
                label="Buscar riesgo o activo"
                placeholder="Filtrar por nombre de riesgo o activo..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setPage(0); }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <FormControl fullWidth size="small">
                <InputLabel>Categoría</InputLabel>
                <Select
                  value={categoriaFilter}
                  label="Categoría"
                  onChange={(e) => { setCategoriaFilter(e.target.value); setPage(0); }}
                >
                  <MenuItem value="">Todas las categorías</MenuItem>
                  {categoriasDisponibles.map((c) => (
                    <MenuItem key={c} value={c}>{c}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FormControl fullWidth size="small">
                <InputLabel>Nivel</InputLabel>
                <Select
                  value={nivelFilter}
                  label="Nivel"
                  onChange={(e) => { setNivelFilter(e.target.value); setPage(0); }}
                >
                  <MenuItem value="">Todos</MenuItem>
                  <MenuItem value="Alto">Alto</MenuItem>
                  <MenuItem value="Medio">Medio</MenuItem>
                  <MenuItem value="Bajo">Bajo</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          {(searchQuery || categoriaFilter || nivelFilter) && (
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
              {searchQuery && (
                <Chip
                  label={`Búsqueda: "${searchQuery}"`}
                  size="small"
                  color="primary"
                  variant="outlined"
                  onDelete={() => { setSearchQuery(''); setPage(0); }}
                />
              )}
              {categoriaFilter && (
                <Chip
                  label={`Categoría: ${categoriaFilter}`}
                  size="small"
                  color="primary"
                  variant="outlined"
                  onDelete={() => { setCategoriaFilter(''); setPage(0); }}
                />
              )}
              {nivelFilter && (
                <Chip
                  label={`Nivel: ${nivelFilter}`}
                  size="small"
                  color="primary"
                  variant="outlined"
                  onDelete={() => { setNivelFilter(''); setPage(0); }}
                />
              )}
              <Button
                size="small"
                onClick={() => { setSearchQuery(''); setCategoriaFilter(''); setNivelFilter(''); setPage(0); }}
              >
                Limpiar filtros
              </Button>
            </Stack>
          )}

          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell className="font-poppins" sx={{ fontWeight: 600, color: '#1E3A8A' }}>
                    Riesgo
                  </TableCell>
                  <TableCell className="font-poppins" sx={{ fontWeight: 600, color: '#1E3A8A' }}>
                    Activo
                  </TableCell>
                  <TableCell className="font-poppins" sx={{ fontWeight: 600, color: '#1E3A8A' }}>
                    Nivel Inherente
                  </TableCell>
                  <TableCell className="font-poppins" sx={{ fontWeight: 600, color: '#1E3A8A' }}>
                    Nivel Residual
                  </TableCell>
                  <TableCell className="font-poppins" sx={{ fontWeight: 600, color: '#1E3A8A' }}>
                    Controles
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {riesgosPaginados.length > 0 ? (
                  riesgosPaginados.map((riesgo: any, index: number) => (
                    <TableRow key={`riesgo-${riesgo.id_riesgo}-${index}`}>
                      <TableCell>
                        <Typography variant="body2" className="font-poppins" sx={{ fontWeight: 500 }}>
                          {riesgo.nombre_riesgo}
                        </Typography>
                        <Typography variant="caption" className="font-roboto" sx={{ color: '#6B7280' }}>
                          {riesgo.categoria}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" className="font-roboto">
                          {riesgo.activo?.nombre || 'N/A'}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={riesgo.evaluacion_inherente?.nivel || 'N/A'}
                          size="small"
                          sx={{
                            backgroundColor:
                              riesgo.evaluacion_inherente?.nivel === 'Alto'
                                ? '#FEE2E2'
                                : riesgo.evaluacion_inherente?.nivel === 'Medio'
                                ? '#FEF3C7'
                                : '#D1FAE5',
                            color:
                              riesgo.evaluacion_inherente?.nivel === 'Alto'
                                ? '#DC2626'
                                : riesgo.evaluacion_inherente?.nivel === 'Medio'
                                ? '#D97706'
                                : '#059669',
                            fontWeight: 500,
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        {riesgo.evaluacion_residual ? (
                          <Chip
                            label={riesgo.evaluacion_residual.nivel}
                            size="small"
                            sx={{
                              backgroundColor:
                                riesgo.evaluacion_residual.nivel === 'Alto'
                                  ? '#FEE2E2'
                                  : riesgo.evaluacion_residual.nivel === 'Medio'
                                  ? '#FEF3C7'
                                  : '#D1FAE5',
                            color:
                              riesgo.evaluacion_residual.nivel === 'Alto'
                                ? '#DC2626'
                                : riesgo.evaluacion_residual.nivel === 'Medio'
                                ? '#D97706'
                                : '#059669',
                              fontWeight: 500,
                            }}
                          />
                        ) : (
                          <Typography variant="body2" className="font-roboto" sx={{ color: '#9CA3AF', fontStyle: 'italic' }}>
                            No evaluado
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell>
                        {riesgo.controles?.aplicados > 0 ? (
                          <Box>
                            <Chip
                              icon={<CheckCircleIcon />}
                              label={`${riesgo.controles.aplicados} aplicado(s)`}
                              size="small"
                              sx={{
                                backgroundColor: '#D1FAE5',
                                color: '#059669',
                                fontWeight: 500,
                                mb: 0.5,
                              }}
                            />
                            {riesgo.controles.nombres && riesgo.controles.nombres.length > 0 && (
                              <Typography variant="caption" className="font-roboto" sx={{ color: '#6B7280', display: 'block' }}>
                                {riesgo.controles.nombres.slice(0, 2).join(', ')}
                                {riesgo.controles.nombres.length > 2 && '...'}
                              </Typography>
                            )}
                          </Box>
                        ) : (
                          <Chip
                            icon={<CancelIcon />}
                            label="Sin controles"
                            size="small"
                            sx={{
                              backgroundColor: '#FEE2E2',
                              color: '#DC2626',
                              fontWeight: 500,
                            }}
                          />
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} align="center">
                      <Typography variant="body2" className="font-roboto" sx={{ color: '#6B7280', fontStyle: 'italic' }}>
                        No hay riesgos evaluados para mostrar
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            component="div"
            count={riesgosFiltrados.length}
            page={page}
            onPageChange={(_e, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            rowsPerPageOptions={[5, 10, 20, 50]}
            labelRowsPerPage="Filas por página:"
          />
        </CardContent>
      </Card>
    </Box>
  );
};

export default TendenciasSeguridad;






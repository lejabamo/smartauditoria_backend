import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Dashboard from '../pages/dashboard/Dashboard';

vi.mock('../contexts/AuthContext', () => ({
  useAuth: () => ({
    user: { username: 'operador_sgsi', rol_nombre: 'OPERADOR' },
  }),
}));

vi.mock('../components/riesgos/RiskMatrix4x5', () => ({
  default: () => <div data-testid="risk-matrix-mock">Matriz Mock</div>,
}));

const mockGetStats = vi.fn();
const mockGetSalud = vi.fn();
const mockGetBreakdown = vi.fn();
const mockGetEvaluaciones = vi.fn();

vi.mock('../services/backend', () => ({
  dashboardService: {
    getStats: (...args: any[]) => mockGetStats(...args),
    getSaludInstitucional: (...args: any[]) => mockGetSalud(...args),
    getSistemasInfoBreakdown: (...args: any[]) => mockGetBreakdown(...args),
  },
}));

vi.mock('../services/evaluacionRiesgos', () => ({
  evaluacionRiesgosService: {
    getEstadisticas: (...args: any[]) => mockGetEvaluaciones(...args),
  },
}));

describe('Dashboard Resiliente y Categorías Homologadas (SCRUM-56 / HU-035)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('mantiene visibles los KPIs y categorías homologadas aunque falle el servicio de salud institucional (Promise.allSettled)', async () => {
    mockGetStats.mockResolvedValue({
      riesgos_identificados: 14,
      riesgos_mitigados: 6,
      tendencia: 12,
      activos_por_tipo: { Software: 5 },
      riesgos_por_estado: { Alto: 4, Medio: 10 },
    });
    mockGetEvaluaciones.mockResolvedValue({
      total_riesgos: 14,
      riesgos_evaluados: 14,
      riesgos_pendientes: 0,
      porcentaje_evaluacion: 100,
      distribucion_niveles: { Alto: 4, Medio: 10 },
    });
    mockGetBreakdown.mockResolvedValue({ data: {} });
    mockGetSalud.mockRejectedValue(new Error('Timeout 504'));

    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('14')).toBeInTheDocument();
      expect(screen.getByText('El servicio de salud institucional no respondió.')).toBeInTheDocument();
    });

    // Verifica que todas las categorías institucionales homologadas se muestran incluso con 0
    expect(screen.getByText('Información y datos')).toBeInTheDocument();
    expect(screen.getByText('Infraestructura Tecnológica')).toBeInTheDocument();
    expect(screen.getByText('Software')).toBeInTheDocument();

    // Verifica botón de reintento funcional
    const retryBtn = screen.getByRole('button', { name: /Reintentar carga/i });
    mockGetSalud.mockResolvedValueOnce({
      porcentaje: 85,
      estado: 'BUENO',
      porcentaje_evaluacion: 80,
      activos_evaluados: 8,
      total_activos: 10,
      distribucion: { altos: 1, medios: 3, bajos: 4, total: 8 },
    });
    fireEvent.click(retryBtn);

    await waitFor(() => {
      expect(screen.getByText('CUMPLIMIENTO ÓPTIMO')).toBeInTheDocument();
    });
  });

  it('muestra estado vacío claro cuando no existen riesgos evaluados', async () => {
    mockGetStats.mockResolvedValue({
      riesgos_identificados: 0,
      riesgos_mitigados: 0,
      tendencia: 0,
      activos_por_tipo: {},
      riesgos_por_estado: {},
    });
    mockGetEvaluaciones.mockResolvedValue({
      total_riesgos: 0,
      riesgos_evaluados: 0,
      riesgos_pendientes: 0,
      porcentaje_evaluacion: 0,
      distribucion_niveles: {},
    });
    mockGetBreakdown.mockResolvedValue({ data: {} });
    mockGetSalud.mockResolvedValue(null);

    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('No hay riesgos evaluados registrados todavía.')).toBeInTheDocument();
    });
  });
});

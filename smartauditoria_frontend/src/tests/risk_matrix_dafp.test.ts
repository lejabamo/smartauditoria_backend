import { describe, it, expect } from 'vitest';
import {
  DAFP_PROBABILITIES,
  DAFP_IMPACTS,
  classifyDafpRisk5x5,
  resolveProbabilityValue,
  resolveImpactValue,
} from '../utils/riskMatrixDafp';

describe('Tabla de Decisión Unificada Matriz DAFP V7 5x5 (SCRUM-57 / HU-036)', () => {
  it('expone exactamente 5 niveles de probabilidad y 5 niveles de impacto (25 celdas)', () => {
    expect(DAFP_PROBABILITIES).toHaveLength(5);
    expect(DAFP_IMPACTS).toHaveLength(5);
  });

  const parameterizedCases: Array<[number, number, number, string]> = [
    [1, 1, 1, 'BAJO'],
    [1, 4, 4, 'BAJO'],
    [2, 2, 4, 'BAJO'],
    [1, 5, 5, 'MODERADO'],
    [3, 3, 9, 'MODERADO'],
    [2, 5, 10, 'ALTO'],
    [3, 5, 15, 'ALTO'],
    [4, 4, 16, 'EXTREMO'],
    [5, 5, 25, 'EXTREMO'],
  ];

  it.each(parameterizedCases)(
    'clasifica P=%i × I=%i con puntaje %i en zona %s',
    (p, i, expectedScore, expectedZone) => {
      const res = classifyDafpRisk5x5(p, i);
      expect(res.score).toBe(expectedScore);
      expect(res.zone).toBe(expectedZone);
    }
  );

  it('mantiene coherencia entre etiquetas textuales heredadas (Frecuente/Ocasional) y DAFP V7', () => {
    expect(resolveProbabilityValue('Frecuente')).toBe(5);
    expect(resolveProbabilityValue('Casi seguro')).toBe(5);
    expect(resolveProbabilityValue('Probable')).toBe(4);
    expect(resolveProbabilityValue('Ocasional')).toBe(3);
    expect(resolveImpactValue('Catastrófico')).toBe(5);
    expect(resolveImpactValue('Catastrofico')).toBe(5);
    expect(classifyDafpRisk5x5('Probable', 'Mayor').zone).toBe('EXTREMO');
  });
});

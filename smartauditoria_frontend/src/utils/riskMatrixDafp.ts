/**
 * riskMatrixDafp.ts — Tabla de decisión canónica unificada (DAFP Guía V7 — Matriz 5×5)
 * Garantiza clasificación idéntica entre Dashboard, Riesgos y Wizard (SCRUM-57 / HU-036).
 */

export type DafpProbabilityLabel =
  | 'Casi seguro'
  | 'Probable'
  | 'Posible'
  | 'Improbable'
  | 'Rara vez';

export type DafpImpactLabel =
  | 'Insignificante'
  | 'Menor'
  | 'Moderado'
  | 'Mayor'
  | 'Catastrófico';

export type DafpRiskZone = 'BAJO' | 'MODERADO' | 'ALTO' | 'EXTREMO';

export const DAFP_PROBABILITIES: ReadonlyArray<{ label: DafpProbabilityLabel; value: number; aliases: string[] }> = [
  { label: 'Casi seguro', value: 5, aliases: ['casi seguro', 'frecuente', '5'] },
  { label: 'Probable', value: 4, aliases: ['probable', '4'] },
  { label: 'Posible', value: 3, aliases: ['posible', 'ocasional', '3'] },
  { label: 'Improbable', value: 2, aliases: ['improbable', '2'] },
  { label: 'Rara vez', value: 1, aliases: ['rara vez', 'raro', '1'] },
];

export const DAFP_IMPACTS: ReadonlyArray<{ label: DafpImpactLabel; value: number; aliases: string[] }> = [
  { label: 'Insignificante', value: 1, aliases: ['insignificante', '1'] },
  { label: 'Menor', value: 2, aliases: ['menor', '2'] },
  { label: 'Moderado', value: 3, aliases: ['moderado', '3'] },
  { label: 'Mayor', value: 4, aliases: ['mayor', '4'] },
  { label: 'Catastrófico', value: 5, aliases: ['catastrofico', 'catastrófico', '5'] },
];

export const DAFP_ZONE_META: Record<DafpRiskZone, { label: string; color: string; bgColor: string; action: string }> = {
  BAJO: {
    label: 'BAJO',
    color: '#15803D',
    bgColor: '#DCFCE7',
    action: 'Aceptar y monitorear periódicamente',
  },
  MODERADO: {
    label: 'MODERADO',
    color: '#B45309',
    bgColor: '#FEF3C7',
    action: 'Revisar controles existentes y planificar tratamiento',
  },
  ALTO: {
    label: 'ALTO',
    color: '#C2410C',
    bgColor: '#FFEDD5',
    action: 'Reducir riesgo con plan de mitigación prioritario',
  },
  EXTREMO: {
    label: 'EXTREMO',
    color: '#B91C1C',
    bgColor: '#FEE2E2',
    action: 'Intervención inmediata y escalamiento directivo',
  },
};

function normalizeText(raw: string | number): string {
  return String(raw)
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function resolveProbabilityValue(input: string | number): number {
  const norm = normalizeText(input);
  const found = DAFP_PROBABILITIES.find((p) => p.aliases.includes(norm));
  if (found) return found.value;
  const num = Number(norm);
  if (num >= 1 && num <= 5) return Math.round(num);
  return 1;
}

export function resolveImpactValue(input: string | number): number {
  const norm = normalizeText(input);
  const found = DAFP_IMPACTS.find((imp) => imp.aliases.includes(norm));
  if (found) return found.value;
  const num = Number(norm);
  if (num >= 1 && num <= 5) return Math.round(num);
  return 1;
}

/**
 * Clasifica una celda (probabilidad 1..5 × impacto 1..5) según Guía DAFP V7:
 * - Score 1..4: BAJO
 * - Score 5..9: MODERADO
 * - Score 10..15: ALTO
 * - Score 16..25: EXTREMO
 */
export function classifyDafpRisk5x5(
  probability: string | number,
  impact: string | number
): { score: number; zone: DafpRiskZone; color: string; bgColor: string; action: string } {
  const p = resolveProbabilityValue(probability);
  const i = resolveImpactValue(impact);
  const score = p * i;

  let zone: DafpRiskZone = 'BAJO';
  if (score >= 16) {
    zone = 'EXTREMO';
  } else if (score >= 10) {
    zone = 'ALTO';
  } else if (score >= 5) {
    zone = 'MODERADO';
  }

  return {
    score,
    zone,
    ...DAFP_ZONE_META[zone],
  };
}

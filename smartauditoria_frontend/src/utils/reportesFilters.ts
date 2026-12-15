/**
 * reportesFilters.ts — Utilidades puras de filtrado, paginación y cálculo de porcentajes
 * para InformeRiesgos y TendenciasSeguridad (SCRUM-61 / HU-040).
 */

export interface PieDatum {
  nivel: string;
  cantidad: number;
  color: string;
}

export function formatPiePercentage(value: number, total: number): string {
  if (!total || total <= 0) return '0.0%';
  return `${((value / total) * 100).toFixed(1)}%`;
}

export function formatPieLegendLabel(nivel: string, cantidad: number, total: number): string {
  return `${nivel}: ${cantidad} (${formatPiePercentage(cantidad, total)})`;
}

export function paginateItems<T>(items: T[], page: number, pageSize: number): {
  pageItems: T[];
  totalPages: number;
  safePage: number;
} {
  const totalPages = Math.max(1, Math.ceil(items.length / Math.max(1, pageSize)));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  return {
    pageItems: items.slice(start, start + pageSize),
    totalPages,
    safePage,
  };
}

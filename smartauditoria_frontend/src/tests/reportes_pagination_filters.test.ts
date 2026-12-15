import { describe, it, expect } from 'vitest';
import { formatPiePercentage, formatPieLegendLabel, paginateItems } from '../utils/reportesFilters';

describe('Reportes: paginación y etiquetas Recharts con porcentajes (SCRUM-61 / HU-040)', () => {
  it('formatea leyenda y porcentaje con nombre, cantidad y porcentaje exacto', () => {
    expect(formatPiePercentage(2, 3)).toBe('66.7%');
    expect(formatPiePercentage(0, 0)).toBe('0.0%');
    expect(formatPieLegendLabel('Alto', 2, 4)).toBe('Alto: 2 (50.0%)');
    expect(formatPieLegendLabel('Bajo', 1, 3)).toBe('Bajo: 1 (33.3%)');
  });

  it('pagina listados y ajusta la página activa al reducir resultados filtrados', () => {
    const items = Array.from({ length: 25 }, (_, i) => i + 1);
    const p1 = paginateItems(items, 1, 10);
    expect(p1.totalPages).toBe(3);
    expect(p1.pageItems).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

    const pOut = paginateItems(items.slice(0, 5), 3, 10);
    expect(pOut.safePage).toBe(1);
    expect(pOut.pageItems).toEqual([1, 2, 3, 4, 5]);
  });
});

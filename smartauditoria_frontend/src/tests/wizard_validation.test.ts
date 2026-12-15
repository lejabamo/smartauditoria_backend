import { describe, it, expect } from 'vitest';
import { validateWizardStep, getDisplayName } from '../utils/wizardValidation';

describe('Validación estricta de pasos 1-6 del Wizard (SCRUM-60 / HU-039)', () => {
  const baseData = {
    selectedActivo: null,
    newRiesgo: { amenaza: '', vulnerabilidad: '', tipoRiesgo: '', descripcion: '' },
    evaluacionInherente: { probabilidad: '', impacto: '' },
    controles: { seleccionados: [], eficacia: '' },
    evaluacionResidual: { probabilidad: '', impacto: '' },
    tratamiento: { opcion: '', responsable: '', estrategia: '' },
  };

  it('bloquea Paso 1 sin activo seleccionado y habilita con activo válido', () => {
    expect(validateWizardStep(0, baseData).valid).toBe(false);
    expect(validateWizardStep(0, { ...baseData, selectedActivo: { ID_Activo: 1, Nombre: 'BD' } }).valid).toBe(true);
  });

  it('bloquea Paso 2 sin amenaza, vulnerabilidad o tipoRiesgo', () => {
    expect(validateWizardStep(1, baseData).valid).toBe(false);
    expect(
      validateWizardStep(1, {
        ...baseData,
        newRiesgo: { amenaza: 'Ransomware', vulnerabilidad: 'Sin MFA', tipoRiesgo: '' },
      }).valid
    ).toBe(false);
    expect(
      validateWizardStep(1, {
        ...baseData,
        newRiesgo: { amenaza: 'Ransomware', vulnerabilidad: 'Sin MFA', tipoRiesgo: 'Tecnológico' },
      }).valid
    ).toBe(true);
  });

  it('bloquea Paso 3 (Inherente) sin probabilidad o impacto', () => {
    expect(validateWizardStep(2, baseData).valid).toBe(false);
    expect(
      validateWizardStep(2, {
        ...baseData,
        evaluacionInherente: { probabilidad: 'Probable', impacto: 'Mayor' },
      }).valid
    ).toBe(true);
  });

  it('bloquea Paso 4 (Controles) sin controles o sin eficacia', () => {
    expect(validateWizardStep(3, baseData).valid).toBe(false);
    expect(
      validateWizardStep(3, {
        ...baseData,
        controles: { seleccionados: ['A.8.5'], eficacia: 'Alta' },
      }).valid
    ).toBe(true);
  });

  it('bloquea Paso 5 (Residual) sin probabilidad o impacto residual', () => {
    expect(validateWizardStep(4, baseData).valid).toBe(false);
    expect(
      validateWizardStep(4, {
        ...baseData,
        evaluacionResidual: { probabilidad: 'Improbable', impacto: 'Menor' },
      }).valid
    ).toBe(true);
  });

  it('bloquea Paso 6 (Tratamiento) sin opción o sin responsable/estrategia', () => {
    expect(validateWizardStep(5, baseData).valid).toBe(false);
    expect(
      validateWizardStep(5, {
        ...baseData,
        tratamiento: { opcion: 'Mitigar', responsable: '', estrategia: '' },
      }).valid
    ).toBe(false);
    expect(
      validateWizardStep(5, {
        ...baseData,
        tratamiento: { opcion: 'Mitigar', responsable: 'Líder SGSI', estrategia: '' },
      }).valid
    ).toBe(true);
    expect(
      validateWizardStep(5, {
        ...baseData,
        tratamiento: { opcion: 'Aceptar', responsable: '', estrategia: '' },
      }).valid
    ).toBe(true);
  });

  it('resuelve Nombre (mayúscula backend) antes que nombre en getDisplayName', () => {
    expect(getDisplayName({ Nombre: 'Acceso no autorizado' })).toBe('Acceso no autorizado');
    expect(getDisplayName({ nombre: 'Riesgo minúscula' })).toBe('Riesgo minúscula');
    expect(getDisplayName(null, 'N/A')).toBe('N/A');
  });
});

/**
 * wizardValidation.ts — Validación determinística por paso (Pasos 1 a 6 / índices 0..5)
 * para el Wizard de Evaluación de Riesgos DAFP V7 / ISO 27005 (SCRUM-60 / HU-039).
 */

export interface WizardValidationResult {
  valid: boolean;
  reason?: string;
}

export function getDisplayName(entity: any, fallback = ''): string {
  if (!entity) return fallback;
  if (typeof entity === 'string') return entity;
  return (
    entity.Nombre ||
    entity.nombre ||
    entity.nombre_Activo ||
    entity.nombre_riesgo ||
    fallback
  );
}

export function validateWizardStep(stepIndex: number, wizardData: any): WizardValidationResult {
  switch (stepIndex) {
    case 0: {
      if (!wizardData?.selectedActivo) {
        return {
          valid: false,
          reason: 'Selecciona un activo de información antes de continuar.',
        };
      }
      return { valid: true };
    }

    case 1: {
      const r = wizardData?.newRiesgo || {};
      if (!String(r.amenaza || '').trim() || !String(r.vulnerabilidad || '').trim()) {
        return {
          valid: false,
          reason: 'Completa la amenaza y la vulnerabilidad antes de continuar.',
        };
      }
      if (!String(r.tipoRiesgo || '').trim()) {
        return {
          valid: false,
          reason: 'Selecciona el tipo de riesgo antes de continuar.',
        };
      }
      return { valid: true };
    }

    case 2: {
      const inh = wizardData?.evaluacionInherente || {};
      if (!inh.probabilidad || !inh.impacto) {
        return {
          valid: false,
          reason: 'Define probabilidad e impacto inherente (DAFP V7) antes de continuar.',
        };
      }
      return { valid: true };
    }

    case 3: {
      const ctrl = wizardData?.controles || {};
      if (!Array.isArray(ctrl.seleccionados) || ctrl.seleccionados.length === 0) {
        return {
          valid: false,
          reason: 'Selecciona al menos un control mitigante ISO 27002:2022.',
        };
      }
      if (!String(ctrl.eficacia || '').trim()) {
        return {
          valid: false,
          reason: 'Selecciona el nivel de eficacia de los controles.',
        };
      }
      return { valid: true };
    }

    case 4: {
      const res = wizardData?.evaluacionResidual || {};
      if (!res.probabilidad || !res.impacto) {
        return {
          valid: false,
          reason: 'Define probabilidad e impacto residual (DAFP V7) antes de continuar.',
        };
      }
      return { valid: true };
    }

    case 5: {
      const tr = wizardData?.tratamiento || {};
      if (!String(tr.opcion || '').trim()) {
        return {
          valid: false,
          reason: 'Selecciona una opción de tratamiento (Mitigar, Transferir, Evitar o Aceptar).',
        };
      }
      if (
        tr.opcion !== 'Aceptar' &&
        !String(tr.responsable || '').trim() &&
        !String(tr.estrategia || '').trim()
      ) {
        return {
          valid: false,
          reason: 'Indica el responsable o la estrategia del plan de tratamiento.',
        };
      }
      return { valid: true };
    }

    default:
      return { valid: true };
  }
}

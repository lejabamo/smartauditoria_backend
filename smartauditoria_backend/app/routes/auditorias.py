from flask import Blueprint, request, jsonify
from ..models import db, Auditoria, HallazgoAuditoria, PlanAccionCorreccion
from ..auth.decorators import consultant_required, write_required
from datetime import datetime

auditorias_bp = Blueprint('auditorias', __name__)

@auditorias_bp.route('/', methods=['GET'])
def get_auditorias():
    query = Auditoria.query
    estado = request.args.get('estado')
    search = request.args.get('q') or request.args.get('search')
    if estado:
        query = query.filter(Auditoria.estado == estado)
    if search:
        like_term = f"%{search.strip()}%"
        query = query.filter(
            (Auditoria.titulo.ilike(like_term)) |
            (Auditoria.codigo_auditoria.ilike(like_term)) |
            (Auditoria.descripcion.ilike(like_term))
        )
    auditorias = query.order_by(Auditoria.id_auditoria.desc()).all()
    return jsonify([a.to_dict() for a in auditorias])


@auditorias_bp.route('/<int:id_auditoria>', methods=['GET'])
@consultant_required
def get_auditoria_detalle(id_auditoria):
    """Consulta detallada de una auditoría junto con sus hallazgos asociados (RBAC: ADMIN/OPERADOR/CONSULTOR)."""
    auditoria = db.session.get(Auditoria, id_auditoria)
    if not auditoria:
        return jsonify({'error': f'Auditoría {id_auditoria} no encontrada'}), 404
    hallazgos = HallazgoAuditoria.query.filter_by(id_auditoria=id_auditoria).all()
    data = auditoria.to_dict()
    data['hallazgos'] = [h.to_dict() for h in hallazgos]
    data['total_hallazgos'] = len(hallazgos)
    return jsonify(data), 200


@auditorias_bp.route('/<int:id_auditoria>', methods=['PUT'])
@write_required
def actualizar_auditoria(id_auditoria):
    """Actualiza una auditoría existente con control RBAC (solo ADMIN/OPERADOR; CONSULTOR -> 403)."""
    auditoria = db.session.get(Auditoria, id_auditoria)
    if not auditoria:
        return jsonify({'error': f'Auditoría {id_auditoria} no encontrada'}), 404
    try:
        data = request.get_json() or {}
        cambios = []
        if 'titulo' in data or 'nombre_auditoria' in data:
            nuevo_titulo = data.get('titulo') or data.get('nombre_auditoria')
            if nuevo_titulo and nuevo_titulo != auditoria.titulo:
                auditoria.titulo = nuevo_titulo
                cambios.append('titulo')
        if 'descripcion' in data or 'alcance_auditoria' in data:
            nueva_desc = data.get('descripcion') or data.get('alcance_auditoria')
            if nueva_desc is not None and nueva_desc != auditoria.descripcion:
                auditoria.descripcion = nueva_desc
                cambios.append('descripcion')
        if 'estado' in data or 'estado_auditoria' in data:
            nuevo_estado = data.get('estado') or data.get('estado_auditoria')
            if nuevo_estado == 'En Proceso':
                nuevo_estado = 'En curso'
            estados_validos = ['Planificada', 'En curso', 'Completada', 'Cerrada', 'Cancelada']
            if nuevo_estado not in estados_validos:
                return jsonify({'error': f'Estado inválido. Permitidos: {estados_validos}'}), 400
            if nuevo_estado != auditoria.estado:
                auditoria.estado = nuevo_estado
                cambios.append('estado')
        if 'objetivos_auditoria' in data:
            auditoria.objetivos_auditoria = data['objetivos_auditoria']
            cambios.append('objetivos_auditoria')
        if 'criterios_auditoria' in data:
            auditoria.criterios_auditoria = data['criterios_auditoria']
            cambios.append('criterios_auditoria')

        db.session.commit()
        resp = auditoria.to_dict()
        resp['campos_actualizados'] = cambios
        resp['actualizado_por'] = getattr(getattr(request, 'current_user', None), 'username', 'sistema')
        return jsonify(resp), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@auditorias_bp.route('/', methods=['POST'])
def crear_auditoria():
    try:
        data = request.json or {}
        codigo = data.get('codigo_auditoria') or f"AUD-{datetime.utcnow().strftime('%Y%m%d%H%M%S')}"
        titulo = data.get('titulo') or data.get('nombre_auditoria') or 'Auditoría Interna SGSI'
        descripcion = data.get('descripcion') or data.get('alcance_auditoria') or 'Revisión periódica de controles y cumplimiento'
        tipo = data.get('tipo_auditoria') or 'Interna ISO27001'
        
        tipos_validos = ['Interna ISO27001', 'Externa ISO27001', 'Cumplimiento MinTIC', 'Interna SGSI General', 'Especifica de Proceso', 'Otro']
        if tipo not in tipos_validos:
            tipo = 'Interna ISO27001'
            
        id_auditor = data.get('id_auditor_responsable') or data.get('id_auditor') or 1
        estado = data.get('estado') or data.get('estado_auditoria') or 'Planificada'
        if estado == 'En Proceso':
            estado = 'En curso'

        nueva_audit = Auditoria(
            codigo_auditoria=codigo,
            titulo=titulo,
            tipo_auditoria=tipo,
            descripcion=descripcion,
            fecha_inicio=datetime.utcnow(),
            estado=estado,
            id_auditor_responsable=id_auditor,
            objetivos_auditoria=data.get('objetivos_auditoria', 'Verificar eficacia de controles de seguridad y cumplimiento normativo'),
            criterios_auditoria=data.get('criterios_auditoria', 'Norma ISO/IEC 27001:2022 y Guía DAFP V7')
        )
        db.session.add(nueva_audit)
        db.session.commit()
        return jsonify(nueva_audit.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@auditorias_bp.route('/hallazgos', methods=['GET'])
def get_hallazgos():
    hallazgos = HallazgoAuditoria.query.all()
    return jsonify([h.to_dict() for h in hallazgos])

@auditorias_bp.route('/hallazgos', methods=['POST'])
def crear_hallazgo():
    try:
        data = request.json or {}
        id_audit = data.get('id_auditoria')
        if not id_audit:
            primera = Auditoria.query.first()
            id_audit = primera.id_auditoria if primera else 1

        tipo_in = data.get('tipo_hallazgo') or 'No Conformidad Menor'
        severidad = data.get('severidad', 'Menor')
        tipos_validos = ['No Conformidad Mayor', 'No Conformidad Menor', 'Oportunidad de Mejora', 'Observacion', 'Fortaleza']
        
        if tipo_in not in tipos_validos:
            if 'Mayor' in tipo_in or severidad in ('Mayor', 'Crítica', 'Critica'):
                tipo = 'No Conformidad Mayor'
            elif 'Menor' in tipo_in:
                tipo = 'No Conformidad Menor'
            elif 'Mejora' in tipo_in:
                tipo = 'Oportunidad de Mejora'
            elif 'Observ' in tipo_in:
                tipo = 'Observacion'
            else:
                tipo = 'No Conformidad Menor'
        else:
            tipo = tipo_in

        codigo = data.get('codigo_hallazgo') or f"HAL-{datetime.utcnow().strftime('%Y%m%d%H%M%S')}"

        nuevo_hallazgo = HallazgoAuditoria(
            codigo_hallazgo=codigo,
            id_auditoria=id_audit,
            descripcion=data.get('descripcion') or data.get('descripcion_hallazgo', 'Hallazgo detectado en auditoría'),
            tipo_hallazgo=tipo,
            requisito_iso=data.get('requisito_iso') or data.get('clausula_norma_referencia', 'ISO 27001'),
            analisis_causa_raiz=data.get('analisis_causa_raiz', ''),
            estado='Abierto'
        )
        db.session.add(nuevo_hallazgo)
        db.session.commit()
        return jsonify(nuevo_hallazgo.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@auditorias_bp.route('/planes-accion', methods=['POST'])
def crear_plan_accion():
    data = request.json or {}
    try:
        nuevo_plan = PlanAccionCorreccion(
            id_hallazgo=data.get('id_hallazgo'),
            descripcion_accion=data.get('descripcion_accion'),
            responsable=data.get('responsable'),
            fecha_compromiso=datetime.strptime(data.get('fecha_compromiso'), '%Y-%m-%d').date() if data.get('fecha_compromiso') else None,
            estado='Abierto'
        )
        db.session.add(nuevo_plan)
        db.session.commit()
        return jsonify(nuevo_plan.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


# ============================================================================
# DECLARACIÓN DE APLICABILIDAD (SoA ISO/IEC 27001 / 27002:2022)
# ============================================================================

@auditorias_bp.route('/soa', methods=['GET'])
def get_statement_of_applicability():
    """Consulta la Declaración de Aplicabilidad con métricas oficiales."""
    try:
        from ..services.soa_service import SoAService
        tema = request.args.get('tema')
        soa_data = SoAService.get_soa_data(tema=tema)
        return jsonify(soa_data), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@auditorias_bp.route('/soa/<int:id_control>', methods=['PUT'])
def update_control_soa(id_control):
    """Actualiza la aplicabilidad, justificación o evidencia de un control en el SoA."""
    try:
        from ..services.soa_service import SoAService
        data = request.get_json() or {}
        updated = SoAService.update_control(id_control, data)
        return jsonify({
            'message': 'Control SoA actualizado exitosamente',
            'control': updated
        }), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@auditorias_bp.route('/soa/copilot-audit', methods=['POST'])
def copilot_audit_soa():
    """Auditoría agéntica de la Declaración de Aplicabilidad con Auditor Copilot."""
    try:
        from ..services.soa_service import SoAService
        from ..infrastructure.ia_client.rag_client import rag_client
        
        # Obtener métricas actuales del SoA
        soa_data = SoAService.get_soa_data()
        metrics = soa_data.get("metricas", {})
        
        audit_reply = (
            f"Dictamen de Auditoría SoA ISO/IEC 27002:2022:\n"
            f"• Cobertura de Aplicabilidad: {metrics.get('porcentaje_aplicabilidad')}%\n"
            f"• Madurez de Implementación: {metrics.get('porcentaje_implementacion')}%\n"
            f"• Controles Implementados: {metrics.get('implementados')} de {metrics.get('aplicables')} aplicables.\n"
            f"Se recomienda focalizar esfuerzos de auditoría en los controles de la Cláusula 8 (Tecnológicos) "
            f"asociados a la protección de datos reservados según la Ley 1712 de 2014 y la Guía DAFP V7."
        )

        chips = [
            {
                "label": "Descargar SoA Oficial (.xlsx)",
                "action": "EXPORT_SOA_EXCEL"
            },
            {
                "label": "Revisar Controles Parciales",
                "action": "FILTER_PARTIAL_CONTROLS"
            }
        ]

        return jsonify({
            "dictamen_auditor": audit_reply,
            "metricas": metrics,
            "action_chips": chips,
            "norma_referencia": "ISO/IEC 27001:2022 Anexo A & DAFP V7"
        }), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


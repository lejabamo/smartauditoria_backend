import pytest
from datetime import datetime, timedelta
from app import create_app, db
from app.models import UsuarioAuth, Rol, SesionUsuario, UsuarioSistema
from tests.mariadb_test_helper import (
    build_mariadb_test_config,
    reset_mariadb_test_schema,
    teardown_mariadb_test_schema,
)

SessionTestConfig = build_mariadb_test_config("test-jwt-secret-key-12345", "test-jwt-secret-key-12345")

@pytest.fixture
def test_app():
    app = create_app(SessionTestConfig)
    with app.app_context():
        reset_mariadb_test_schema(db)
        # Ensure role and user exist
        admin_role = Rol.query.filter_by(nombre_rol='ADMIN').first()
        if not admin_role:
            admin_role = Rol(nombre_rol='ADMIN', descripcion='Administrador', activo=True)
            db.session.add(admin_role)
            db.session.commit()

        user = UsuarioAuth.query.filter_by(username='admin_session_test').first()
        if not user:
            u_sis = UsuarioSistema(
                nombre_completo='Admin Session Test',
                email_institucional='admin_session_test@smartauditoria.co',
                puesto_organizacion='Seguridad TI',
                estado_usuario='Activo'
            )
            db.session.add(u_sis)
            db.session.flush()

            user = UsuarioAuth(
                username='admin_session_test',
                id_usuario_sistema=u_sis.id_usuario,
                id_rol=admin_role.id_rol,
                activo=True
            )
            user.set_password('AdminTest123!')
            db.session.add(user)
            db.session.commit()

        yield app
        teardown_mariadb_test_schema(db)

@pytest.fixture
def client(test_app):
    return test_app.test_client()

def test_login_and_server_side_session_revocation_on_logout(client, test_app):
    """Verifica que el logout invalida la sesión en base de datos y @require_auth rechaza el token con 401"""
    # 1. Login
    login_resp = client.post('/api/auth/login', json={
        'username': 'admin_session_test',
        'password': 'AdminTest123!'
    })
    assert login_resp.status_code == 200
    token = login_resp.get_json()['token']

    # 2. Verificar que existe la SesionUsuario activa
    with test_app.app_context():
        sesion = SesionUsuario.query.filter_by(token=token).first()
        assert sesion is not None
        assert sesion.activa is True

    # 3. Acceder a un endpoint protegido
    auth_headers = {'Authorization': f'Bearer {token}'}
    me_resp = client.get('/api/auth/me', headers=auth_headers)
    assert me_resp.status_code == 200

    # 4. Extender la sesión con refresh-session
    refresh_resp = client.post('/api/auth/refresh-session', headers=auth_headers)
    assert refresh_resp.status_code == 200
    assert 'fecha_expiracion' in refresh_resp.get_json()

    # 5. Ejecutar Logout
    logout_resp = client.post('/api/auth/logout', headers=auth_headers)
    assert logout_resp.status_code == 200

    # 6. Verificar que la sesión en base de datos ahora está inactiva
    with test_app.app_context():
        sesion_after = SesionUsuario.query.filter_by(token=token).first()
        assert sesion_after is not None
        assert sesion_after.activa is False

    # 7. Intentar acceder de nuevo con el mismo token -> DEBE RETORNAR 401 (HU-031 / C-01)
    protected_resp_after = client.get('/api/auth/me', headers=auth_headers)
    assert protected_resp_after.status_code == 401
    assert protected_resp_after.get_json().get('code') == 'SESSION_REVOKED'

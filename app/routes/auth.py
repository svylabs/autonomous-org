import os
import requests
import jwt
from flask import Blueprint, redirect, url_for, session, request, abort, jsonify
from authlib.integrations.flask_client import OAuth
from app.models import db, User

auth_bp = Blueprint('auth', __name__)

def verify_firebase_token(id_token, project_id="saproe-app-test"):
    certs_url = "https://www.googleapis.com/robot/v1/metadata/x509/securetoken%40system.gserviceaccount.com"
    try:
        res = requests.get(certs_url)
        res.raise_for_status()
        public_keys = res.json()
    except Exception as e:
        raise ValueError(f"Failed to fetch public keys: {e}")
        
    try:
        unverified_header = jwt.get_unverified_header(id_token)
    except Exception as e:
        raise ValueError(f"Failed to decode token header: {e}")

    kid = unverified_header.get('kid')
    if not kid or kid not in public_keys:
        raise ValueError("Invalid token header kid")
        
    cert = public_keys[kid]
    
    try:
        from cryptography.x509 import load_pem_x509_certificate
        cert_obj = load_pem_x509_certificate(cert.encode())
        public_key = cert_obj.public_key()

        decoded = jwt.decode(
            id_token,
            public_key,
            algorithms=["RS256"],
            audience=project_id,
            issuer=f"https://securetoken.google.com/{project_id}"
        )
        return decoded
    except Exception as e:
        raise ValueError(f"Invalid token signature or claims: {e}")
oauth = OAuth()

FRONTEND_URL = os.getenv('FRONTEND_URL', 'http://localhost:5173')

def init_oauth(app):
    oauth.init_app(app)
    oauth.register(
        name='google',
        client_id=os.getenv('GOOGLE_CLIENT_ID', 'mock-google-client-id'),
        client_secret=os.getenv('GOOGLE_CLIENT_SECRET', 'mock-google-client-secret'),
        server_metadata_url='https://accounts.google.com/.well-known/openid-configuration',
        client_kwargs={
            'scope': 'openid email profile'
        }
    )

    oauth.register(
        name='fathom',
        client_id=os.getenv('FATHOM_CLIENT_ID', 'mock-fathom-client-id'),
        client_secret=os.getenv('FATHOM_CLIENT_SECRET', 'mock-fathom-client-secret'),
        authorize_url='https://fathom.video/oauth/authorize',
        access_token_url='https://fathom.video/oauth/token',
        client_kwargs={
            'scope': 'mcp'
        }
    )

@auth_bp.route('/api/auth/me')
def me():
    if 'user_id' not in session:
        return jsonify({"authenticated": False}), 401
    user = User.query.get(session['user_id'])
    if not user:
        session.pop('user_id', None)
        return jsonify({"authenticated": False}), 401
    return jsonify({
        "authenticated": True,
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "fathom_connected": bool(user.fathom_access_token)
        }
    })

@auth_bp.route('/api/auth/firebase', methods=['POST'])
def firebase_login():
    data = request.json
    if not data or 'id_token' not in data:
        return jsonify({"error": "Missing id_token"}), 400
    
    id_token = data['id_token']
    try:
        decoded_token = verify_firebase_token(id_token)
        email = decoded_token.get('email')
        name = decoded_token.get('name')
        uid = decoded_token.get('user_id') or decoded_token.get('sub')

        if not email:
            return jsonify({"error": "Email not found in token"}), 400

        user = User.query.filter_by(email=email).first()
        if not user:
            user = User(email=email, name=name, google_id=uid)
            db.session.add(user)
            db.session.commit()
        elif not user.google_id:
            user.google_id = uid
            db.session.commit()

        session['user_id'] = user.id
        return jsonify({
            "success": True,
            "user": {
                "id": user.id,
                "name": user.name,
                "email": user.email,
                "fathom_connected": bool(user.fathom_access_token)
            }
        })
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({"error": str(e)}), 401

@auth_bp.route('/login/google')
def login_google():
    if os.getenv('FLASK_ENV') == 'development' or 'mock' in os.getenv('GOOGLE_CLIENT_ID', 'mock'):
        return redirect(url_for('auth.authorize_google_mock'))
    redirect_uri = url_for('auth.authorize_google', _external=True)
    return oauth.google.authorize_redirect(redirect_uri)

@auth_bp.route('/auth/google/callback/mock')
def authorize_google_mock():
    if os.getenv('FLASK_ENV') != 'development' and 'mock' not in os.getenv('GOOGLE_CLIENT_ID', 'mock'):
        abort(404)
    # Mock login for testing/sandbox
    email = "testfounder@yc.com"
    name = "Test Founder"
    google_id = "mock_google_123"

    user = User.query.filter_by(email=email).first()
    if not user:
        user = User(email=email, name=name, google_id=google_id)
        db.session.add(user)
        db.session.commit()

    session['user_id'] = user.id
    return redirect(f"{FRONTEND_URL}/dashboard")

@auth_bp.route('/auth/google/callback')
def authorize_google():
    token = oauth.google.authorize_access_token()
    userinfo = token.get('userinfo')

    if userinfo:
        email = userinfo.get('email')
        name = userinfo.get('name')
        google_id = userinfo.get('sub')

        user = User.query.filter_by(email=email).first()
        if not user:
            user = User(email=email, name=name, google_id=google_id)
            db.session.add(user)
            db.session.commit()

        session['user_id'] = user.id

    return redirect(f"{FRONTEND_URL}/dashboard")

@auth_bp.route('/api/auth/logout', methods=['POST'])
def logout():
    session.pop('user_id', None)
    return jsonify({"success": True})

@auth_bp.route('/login/fathom')
def login_fathom():
    if 'user_id' not in session:
        return redirect(f"{FRONTEND_URL}/login")

    if os.getenv('FLASK_ENV') == 'development' or 'mock' in os.getenv('FATHOM_CLIENT_ID', 'mock'):
        return redirect(url_for('auth.authorize_fathom_mock'))

    redirect_uri = url_for('auth.authorize_fathom', _external=True)
    return oauth.fathom.authorize_redirect(redirect_uri)

@auth_bp.route('/auth/fathom/callback/mock')
def authorize_fathom_mock():
    if os.getenv('FLASK_ENV') != 'development' and 'mock' not in os.getenv('FATHOM_CLIENT_ID', 'mock'):
        abort(404)
    if 'user_id' not in session:
        return redirect(f"{FRONTEND_URL}/login")

    user = User.query.get(session['user_id'])
    user.fathom_access_token = 'mock_fathom_access_token_123'
    user.fathom_refresh_token = 'mock_fathom_refresh_token_456'
    user.fathom_expires_at = 9999999999
    db.session.commit()
    return redirect(f"{FRONTEND_URL}/dashboard")

@auth_bp.route('/auth/fathom/callback')
def authorize_fathom():
    if 'user_id' not in session:
        return redirect(f"{FRONTEND_URL}/login")

    token = oauth.fathom.authorize_access_token()
    user = User.query.get(session['user_id'])
    if user and token:
        user.fathom_access_token = token.get('access_token')
        user.fathom_refresh_token = token.get('refresh_token')
        user.fathom_expires_at = token.get('expires_at')
        db.session.commit()

    return redirect(f"{FRONTEND_URL}/dashboard")

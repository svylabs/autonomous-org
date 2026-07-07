import os
from flask import Flask
from app.models import db
from dotenv import load_dotenv
from flask_migrate import Migrate
from flask_cors import CORS

load_dotenv()

migrate = Migrate()

def create_app():
    app = Flask(__name__)

    # Enable CORS for React frontend (default vite port is 5173, fallback is 5174, etc.)
    frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173")
    allowed_origins = [
        frontend_url,
        "http://localhost:5173", "http://127.0.0.1:5173",
        "http://localhost:5174", "http://127.0.0.1:5174",
        "http://localhost:5175", "http://127.0.0.1:5175",
        "http://localhost:3000", "http://127.0.0.1:3000"
    ]
    CORS(app, supports_credentials=True, origins=allowed_origins)

    secret = os.getenv('SECRET_KEY')
    if not secret and os.getenv('FLASK_ENV') == 'production':
        raise ValueError("No SECRET_KEY set for production application")
    app.config['SECRET_KEY'] = secret or 'default-dev-key'

    # Check DATABASE_URL first, then SUPABASE_DB_URL, fallback to SQLite
    db_url = os.getenv('DATABASE_URL')
    if not db_url:
        db_url = os.getenv('SUPABASE_DB_URL')
    if not db_url:
        db_url = 'sqlite:///saproe.db'

    # Handle postgres:// vs postgresql:// (SQLAlchemy 1.4+ requires postgresql://)
    if db_url.startswith("postgres://"):
        db_url = db_url.replace("postgres://", "postgresql://", 1)

    app.config['SQLALCHEMY_DATABASE_URI'] = db_url
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    db.init_app(app)
    migrate.init_app(app, db)

    # Register Blueprints
    from app.routes.auth import auth_bp, init_oauth
    init_oauth(app)
    app.register_blueprint(auth_bp)

    from app.routes.main import main_bp
    app.register_blueprint(main_bp)

    from app.routes.dashboard import dashboard_bp
    app.register_blueprint(dashboard_bp)

    return app

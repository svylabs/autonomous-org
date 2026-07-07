import os
from flask import Flask
from app.models import db
from dotenv import load_dotenv
from flask_migrate import Migrate

load_dotenv()

migrate = Migrate()

def create_app():
    app = Flask(__name__, template_folder='templates')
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

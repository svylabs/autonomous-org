import os
from flask import Flask
from app.models import db
from dotenv import load_dotenv

load_dotenv()

def create_app():
    app = Flask(__name__, template_folder='templates')
    app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'default-dev-key')

    # Use Supabase Postgres if available, else fallback to local SQLite
    db_url = os.getenv('SUPABASE_DB_URL')
    if not db_url:
        db_url = 'sqlite:///dealsure.db'

    app.config['SQLALCHEMY_DATABASE_URI'] = db_url
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    db.init_app(app)

    with app.app_context():
        from app import models
        db.create_all()

    # Register Blueprints
    from app.routes.auth import auth_bp, init_oauth
    init_oauth(app)
    app.register_blueprint(auth_bp)

    from app.routes.main import main_bp
    app.register_blueprint(main_bp)

    from app.routes.dashboard import dashboard_bp
    app.register_blueprint(dashboard_bp)

    return app

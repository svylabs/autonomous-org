from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    google_id = db.Column(db.String(255), unique=True, nullable=True)
    email = db.Column(db.String(255), unique=True, nullable=False)
    name = db.Column(db.String(255), nullable=True)

    # Fathom Integration
    fathom_access_token = db.Column(db.String(1024), nullable=True)
    fathom_refresh_token = db.Column(db.String(1024), nullable=True)
    fathom_expires_at = db.Column(db.Integer, nullable=True)

class FeaturePromise(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    prospect_name = db.Column(db.String(255), nullable=False)
    prospect_email = db.Column(db.String(255), nullable=False)
    requested_feature = db.Column(db.String(255), nullable=False)
    blocked_mrr = db.Column(db.Integer, nullable=False)
    is_shipped = db.Column(db.Boolean, default=False, nullable=False)

    user = db.relationship('User', backref=db.backref('promises', lazy=True))

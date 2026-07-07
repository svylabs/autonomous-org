from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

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

class FeatureCluster(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    name = db.Column(db.String(255), nullable=False) # e.g. "Enterprise SSO"

    # Aggregated stats
    blocked_arr = db.Column(db.Integer, default=0, nullable=False)
    deals_count = db.Column(db.Integer, default=0, nullable=False)
    mentions = db.Column(db.Integer, default=0, nullable=False)
    last_mentioned = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    trend = db.Column(db.String(50), default='neutral') # increasing, decreasing, neutral

    user = db.relationship('User', backref=db.backref('clusters', lazy=True))

class FeatureSignal(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    cluster_id = db.Column(db.Integer, db.ForeignKey('feature_cluster.id'), nullable=False)

    raw_feature_name = db.Column(db.String(255), nullable=False) # e.g. "SAML", "Okta"
    evidence_quote = db.Column(db.Text, nullable=True)
    confidence_score = db.Column(db.Float, nullable=False, default=1.0)
    is_hard_blocker = db.Column(db.Boolean, default=True, nullable=False)
    arr_value = db.Column(db.Integer, default=0, nullable=False)
    meeting_date = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    cluster = db.relationship('FeatureCluster', backref=db.backref('signals', lazy=True))

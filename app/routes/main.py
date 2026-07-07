from flask import Blueprint, jsonify, session
from app.models import User, FeatureCluster, db

main_bp = Blueprint('main', __name__)

@main_bp.route('/api/dashboard')
def dashboard_data():
    if 'user_id' not in session:
        return jsonify({"error": "Unauthorized"}), 401

    user = User.query.get(session['user_id'])
    if not user:
        session.pop('user_id', None)
        return jsonify({"error": "Unauthorized"}), 401

    clusters = FeatureCluster.query.filter_by(user_id=user.id).order_by(FeatureCluster.blocked_arr.desc()).all()

    total_blocked_arr = sum(c.blocked_arr for c in clusters)

    clusters_data = []
    for c in clusters:
        signals_data = []
        for s in c.signals:
            signals_data.append({
                "id": s.id,
                "raw_feature_name": s.raw_feature_name,
                "evidence_quote": s.evidence_quote,
                "confidence_score": s.confidence_score,
                "is_hard_blocker": s.is_hard_blocker,
                "arr_value": s.arr_value,
                "meeting_date": s.meeting_date.isoformat()
            })

        clusters_data.append({
            "id": c.id,
            "name": c.name,
            "blocked_arr": c.blocked_arr,
            "deals_count": c.deals_count,
            "mentions": c.mentions,
            "last_mentioned": c.last_mentioned.isoformat(),
            "trend": c.trend,
            "signals": signals_data
        })

    return jsonify({
        "total_blocked_arr": total_blocked_arr,
        "clusters": clusters_data
    })

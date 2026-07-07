from flask import Blueprint, jsonify, session
from app.models import db, User, FeatureCluster, FeatureSignal
from app.services.fathom import fetch_recent_meetings, process_fathom_meeting

dashboard_bp = Blueprint('dashboard', __name__)

@dashboard_bp.route('/api/fetch_fathom', methods=['POST'])
def fetch_fathom_data():
    if 'user_id' not in session:
        return jsonify({"error": "Unauthorized"}), 401

    user = User.query.get(session['user_id'])
    if not user:
        session.pop('user_id', None)
        return jsonify({"error": "Unauthorized"}), 401

    if not user.fathom_access_token:
        return jsonify({"error": "Fathom account not connected"}), 400

    try:
        meetings = fetch_recent_meetings(user.fathom_access_token)

        added_signals = 0
        for meeting in meetings:
            if process_fathom_meeting(user.id, meeting):
                added_signals += 1

        return jsonify({
            "success": True,
            "added_signals": added_signals,
            "message": f"Successfully imported {added_signals} new product signals." if added_signals > 0 else "No new signals found."
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

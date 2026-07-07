from flask import Blueprint, render_template, session, redirect, url_for
from app.models import User, FeatureCluster, db

main_bp = Blueprint('main', __name__)

@main_bp.route('/')
def index():
    if 'user_id' in session:
        return redirect(url_for('main.dashboard'))
    return render_template('landing.html')

@main_bp.route('/pricing')
def pricing():
    return render_template('pricing.html')

@main_bp.route('/dashboard')
def dashboard():
    if 'user_id' not in session:
        return redirect(url_for('main.index'))

    user = User.query.get(session['user_id'])
    if not user:
        session.pop('user_id', None)
        return redirect(url_for('main.index'))
    clusters = FeatureCluster.query.filter_by(user_id=user.id).order_by(FeatureCluster.blocked_arr.desc()).all()

    total_blocked_arr = sum(c.blocked_arr for c in clusters)

    return render_template('dashboard.html', user=user, clusters=clusters, total_blocked_arr=total_blocked_arr)

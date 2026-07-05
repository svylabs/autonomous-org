from flask import Blueprint, render_template, session, redirect, url_for
from app.models import User, FeaturePromise, db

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
    promises = FeaturePromise.query.filter_by(user_id=user.id).order_by(FeaturePromise.is_shipped.asc(), FeaturePromise.blocked_mrr.desc()).all()

    total_blocked_mrr = sum(p.blocked_mrr for p in promises if not p.is_shipped)

    import urllib.parse
    processed_promises = []
    for p in promises:
        p_dict = {
            'id': p.id,
            'prospect_name': p.prospect_name,
            'prospect_email': p.prospect_email,
            'requested_feature': p.requested_feature,
            'blocked_mrr': p.blocked_mrr,
            'is_shipped': p.is_shipped
        }
        if p.is_shipped:
            subject = urllib.parse.quote(f"Update regarding {p.requested_feature}")
            body = urllib.parse.quote(f"Hi {p.prospect_name},\n\nGreat news! We just shipped the {p.requested_feature} feature we discussed. I'd love to show it to you.\n\nBest,\nFounder")
            p_dict['mailto_link'] = f"mailto:{p.prospect_email}?subject={subject}&body={body}"
        processed_promises.append(p_dict)

    return render_template('dashboard.html', user=user, promises=processed_promises, total_blocked_mrr=total_blocked_mrr)

@main_bp.route('/ship/<int:promise_id>', methods=('POST',))
def ship_feature(promise_id):
    if 'user_id' not in session:
        return redirect(url_for('main.index'))

    promise = FeaturePromise.query.filter_by(id=promise_id, user_id=session['user_id']).first()
    if promise:
        promise.is_shipped = True
        db.session.commit()

    return redirect(url_for('main.dashboard'))

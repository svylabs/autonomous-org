from flask import Blueprint, redirect, url_for, session, flash
from app.models import db, User, FeatureCluster, FeatureSignal
from app.services.fathom import fetch_recent_meetings, process_fathom_meeting

dashboard_bp = Blueprint('dashboard', __name__)

@dashboard_bp.route('/fetch_fathom')
def fetch_fathom_data():
    if 'user_id' not in session:
        return redirect(url_for('main.index'))

    user = User.query.get(session['user_id'])
    if not user:
        session.pop('user_id', None)
        return redirect(url_for('main.index'))

    if not user.fathom_access_token:
        flash('You must connect your Fathom account first.', 'error')
        return redirect(url_for('main.dashboard'))

    try:
        meetings = fetch_recent_meetings(user.fathom_access_token)

        added_signals = 0
        for meeting in meetings:
            # We defer the actual logic of extracting and clustering to the service layer
            if process_fathom_meeting(user.id, meeting):
                added_signals += 1

        if added_signals > 0:
            flash(f'Successfully imported {added_signals} new product signals from Fathom!', 'success')
        else:
            flash('No new product signals found in recent meetings.', 'info')

    except Exception as e:
        flash(f'Error fetching Fathom data: {str(e)}', 'error')

    return redirect(url_for('main.dashboard'))

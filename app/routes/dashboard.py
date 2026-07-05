from flask import Blueprint, redirect, url_for, session, flash, render_template
from app.models import db, User, FeaturePromise
from app.services.fathom import fetch_recent_meetings, mock_fathom_ai_extraction

dashboard_bp = Blueprint('dashboard', __name__)

@dashboard_bp.route('/fetch_fathom')
def fetch_fathom_data():
    if 'user_id' not in session:
        return redirect(url_for('main.index'))

    user = User.query.get(session['user_id'])

    if not user.fathom_access_token:
        flash('You must connect your Fathom account first.', 'error')
        return redirect(url_for('main.dashboard'))

    try:
        meetings = fetch_recent_meetings(user.fathom_access_token)

        added_count = 0
        for meeting in meetings:
            extracted = mock_fathom_ai_extraction(meeting['summary'])

            # Check if we already have this prospect blocking on this feature to avoid dupes
            existing = FeaturePromise.query.filter_by(
                user_id=user.id,
                prospect_email=extracted['email'],
                requested_feature=extracted['feature']
            ).first()

            if not existing and extracted['mrr'] > 0:
                promise = FeaturePromise(
                    user_id=user.id,
                    prospect_name=extracted['name'],
                    prospect_email=extracted['email'],
                    requested_feature=extracted['feature'],
                    blocked_mrr=extracted['mrr']
                )
                db.session.add(promise)
                added_count += 1

        db.session.commit()
        if added_count > 0:
            flash(f'Successfully imported {added_count} new feature promises from Fathom!', 'success')
        else:
            flash('No new feature promises found in recent meetings.', 'info')

    except Exception as e:
        flash(f'Error fetching Fathom data: {str(e)}', 'error')

    return redirect(url_for('main.dashboard'))

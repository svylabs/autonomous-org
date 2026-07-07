import re
from datetime import datetime
from app.models import db, FeatureCluster, FeatureSignal

def fetch_recent_meetings(access_token):
    """
    In production, this would make an authenticated request to Fathom's API:
    https://api.fathom.ai/mcp/meetings or similar endpoints to get recent transcripts.
    For this MVP prototype, it returns a mock list of recent calls with varied signals.
    """
    if not access_token:
        raise Exception("Not authenticated with Fathom")

    return [
        {
            "id": "meeting_1",
            "title": "Discovery Call with Acme Corp",
            "transcript_snippet": "We love the product, but we really need SAML integration before we can roll it out to the whole team. That's a hard blocker for us to sign the $40,000 annual contract.",
            "date": datetime.utcnow()
        },
        {
            "id": "meeting_2",
            "title": "Follow up with StartupX",
            "transcript_snippet": "Security review said we must have Okta support. We can't move forward on the $24,000 tier without it.",
            "date": datetime.utcnow()
        },
        {
            "id": "meeting_3",
            "title": "Demo - TechCorp",
            "transcript_snippet": "It would be nice to have SOC 2 compliance, but we can probably start on the $15,000 plan anyway.",
            "date": datetime.utcnow()
        },
        {
            "id": "meeting_4",
            "title": "Closing call - HugeInc",
            "transcript_snippet": "To finalize this $60,000 deal, we require Enterprise SSO. Our IT team is strict on that.",
            "date": datetime.utcnow()
        }
    ]

def mock_llm_signal_extraction(transcript_snippet):
    """
    Simulates an LLM parsing a Fathom meeting transcript to extract product signals.
    """
    # Simple keyword-based mock for the prototype
    lower_snippet = transcript_snippet.lower()

    signals = []

    # Mocking extraction for SSO cluster
    if "saml" in lower_snippet or "okta" in lower_snippet or "sso" in lower_snippet:
        raw_name = "SAML" if "saml" in lower_snippet else "Okta" if "okta" in lower_snippet else "Enterprise SSO"

        # Extract ARR (mock logic)
        arr = 0
        arr_match = re.search(r'\$\s*([\d,]+)', transcript_snippet)
        if arr_match:
            arr = int(arr_match.group(1).replace(',', ''))

        is_blocker = "blocker" in lower_snippet or "must" in lower_snippet or "require" in lower_snippet or "can't move forward" in lower_snippet

        signals.append({
            "raw_feature_name": raw_name,
            "cluster_name": "Enterprise SSO",
            "evidence_quote": transcript_snippet,
            "confidence_score": 0.95,
            "is_hard_blocker": is_blocker,
            "arr_value": arr
        })

    # Mocking extraction for SOC 2 cluster
    if "soc 2" in lower_snippet or "soc2" in lower_snippet:
        arr = 0
        arr_match = re.search(r'\$\s*([\d,]+)', transcript_snippet)
        if arr_match:
            arr = int(arr_match.group(1).replace(',', ''))

        is_blocker = "blocker" in lower_snippet or "must have" in lower_snippet

        signals.append({
            "raw_feature_name": "SOC 2",
            "cluster_name": "SOC 2 Compliance",
            "evidence_quote": transcript_snippet,
            "confidence_score": 0.88,
            "is_hard_blocker": is_blocker,
            "arr_value": arr
        })

    return signals

def process_fathom_meeting(user_id, meeting):
    """
    Processes a single meeting: extracts signals, clusters them, and updates stats.
    Returns True if new signals were added.
    """
    signals_extracted = mock_llm_signal_extraction(meeting.get('transcript_snippet', ''))
    added = False

    for sig in signals_extracted:
        # Find or create the cluster
        cluster = FeatureCluster.query.filter_by(user_id=user_id, name=sig['cluster_name']).first()
        if not cluster:
            cluster = FeatureCluster(
                user_id=user_id,
                name=sig['cluster_name'],
                blocked_arr=0,
                deals_count=0,
                mentions=0
            )
            db.session.add(cluster)
            db.session.flush() # Get ID

        # Check if we already processed this exact signal (rudimentary deduplication by quote for prototype)
        existing_signal = FeatureSignal.query.filter_by(cluster_id=cluster.id, evidence_quote=sig['evidence_quote']).first()

        if not existing_signal:
            new_signal = FeatureSignal(
                cluster_id=cluster.id,
                raw_feature_name=sig['raw_feature_name'],
                evidence_quote=sig['evidence_quote'],
                confidence_score=sig['confidence_score'],
                is_hard_blocker=sig['is_hard_blocker'],
                arr_value=sig['arr_value'],
                meeting_date=meeting.get('date', datetime.utcnow())
            )
            db.session.add(new_signal)

            # Update Cluster Aggregates
            cluster.mentions += 1
            if sig['is_hard_blocker']:
                cluster.deals_count += 1
                cluster.blocked_arr += sig['arr_value']

            cluster.last_mentioned = meeting.get('date', datetime.utcnow())
            cluster.trend = 'increasing' # Mock trend

            added = True

    db.session.commit()
    return added

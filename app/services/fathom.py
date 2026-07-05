import re

def mock_fathom_ai_extraction(summary):
    """
    Simulates an LLM parsing a Fathom meeting summary to extract feature requests blocking MRR.
    """
    name = "Unknown Prospect"
    email = "unknown@example.com"
    feature = "Missing Feature"
    mrr = 0

    email_match = re.search(r'[\w\.-]+@[\w\.-]+', summary)
    if email_match:
        email = email_match.group(0)
        name = email.split('@')[0].replace('.', ' ').title()

    mrr_match = re.search(r'\$\s*([\d,]+)', summary)
    if mrr_match:
        mrr = int(mrr_match.group(1).replace(',', ''))

    feature_match = re.search(r'(?:needs|feature|blocking on)\s+(.+?)(?:\.|,|\n|$)', summary, re.IGNORECASE)
    if feature_match:
        feature = feature_match.group(1).strip()

    return {
        "name": name,
        "email": email,
        "feature": feature,
        "mrr": mrr
    }

def fetch_recent_meetings(access_token):
    """
    In production, this would make an authenticated request to Fathom's API:
    https://api.fathom.ai/mcp/meetings or similar endpoints to get recent transcripts.
    For this prototype, it returns a mock list of recent calls.
    """
    if not access_token:
        raise Exception("Not authenticated with Fathom")

    # Simulating API response
    return [
        {
            "id": "meeting_123",
            "title": "Discovery Call with Acme Corp",
            "summary": "Had a great call with jane.doe@acme.com. They are ready to sign a $12,000 contract, but the deal is currently blocking on SAML Auth."
        },
        {
            "id": "meeting_456",
            "title": "Follow up with StartupX",
            "summary": "Met with founder@startupx.io. They like the product but needs custom data export before they can commit to the $5,000 tier."
        }
    ]

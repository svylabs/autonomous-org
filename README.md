# Saproe

Saproe analyzes your sales calls, detects the features customers are waiting for, and shows exactly how much revenue those missing features are blocking.

## The Vision
Turn customer conversations into prioritized product work backed by revenue.
Product teams need to make roadmap decisions based on actual customer feedback and blocked revenue, rather than relying on whoever yells the loudest.

## The MVP
- **Fathom Integration:** Automatically connects to your Fathom Video account to listen to your sales calls.
- **AI Extraction:** Extracts product signals, identifying missing features, compliance requests, and integrations.
- **Clustering:** Automatically merges similar requests (e.g., "SAML", "Okta", "Azure AD" merge into "Enterprise SSO").
- **Revenue Attribution:** Ranks the clustered features by blocked ARR, number of customers affected, and provides the raw transcript evidence.

## Stack
- Python / Flask
- Supabase (PostgreSQL) / Alembic (Flask-Migrate)
- Authlib (Google & Fathom OAuth)
- Tailwind CSS

## Installation
See `API_KEYS.md` for environment setup, then run:

```bash
pip install -r requirements.txt
flask db upgrade
python3 run.py
```

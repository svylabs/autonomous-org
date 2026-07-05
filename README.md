# DealSure

DealSure is an AI-powered B2B SaaS tool that automatically tracks feature requests blocking your sales pipeline and helps you close the deal the moment engineering ships the code.

## The Problem
Founders and sales teams often lose deals because a prospect needs a specific feature (like SAML SSO or a custom integration). By the time engineering builds the feature 3 months later, sales has forgotten who asked for it, and the revenue is lost forever.

## The Solution
DealSure connects to your Fathom Video account to passively listen to your sales calls.
1. **Auto-Extraction:** It detects when a missing feature blocks a deal and extracts the prospect's info, the feature, and the blocked MRR.
2. **Prioritization:** It gives product teams a dashboard of exactly how much MRR is blocked by each feature in the backlog.
3. **Closing:** When a feature is marked "Shipped," DealSure instantly drafts a context-aware email to re-engage the prospect and close the deal.

## Stack
- Python / Flask
- Supabase (PostgreSQL)
- Authlib (Google & Fathom OAuth)
- Tailwind CSS

## Installation
See `API_KEYS.md` for environment setup, then run:

```bash
pip install -r requirements.txt
python3 run.py
```
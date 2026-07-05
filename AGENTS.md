# Agents.md

This document provides instructions for AI agents working in this repository.

## Repository Structure
- **app/**: The main application package.
  - **models.py**: Defines SQLAlchemy ORM models (User, FeaturePromise).
  - **routes/**: Contains Flask Blueprint definitions for routing logic (`auth.py`, `dashboard.py`, `main.py`).
  - **services/**: Contains business logic and external API integrations (e.g., `fathom.py`).
  - **templates/**: Contains Jinja2 HTML templates using Tailwind CSS.
- **run.py**: The entry point for running the Flask application.
- **feature_close.db**: The local SQLite database (created on init).
- **.env**: Contains environment variables (Client IDs, Secrets, Secret Key).

## Coding Conventions
1. **Modularity**: Code should be organized into Blueprints. Do not put all logic in `app.py` or `run.py`.
2. **Database**: Use `Flask-SQLAlchemy`. Ensure models are correctly imported when the app is initialized.
3. **Authentication**: Use `Authlib` for OAuth integration. The user model should map OAuth identifiers (Google ID, Fathom API tokens) securely.
4. **Environment Variables**: Use `python-dotenv` to load secrets. Never hardcode Client IDs or Client Secrets in the Python files.

## Running the Application
Ensure dependencies are installed:
```bash
pip install -r requirements.txt
```

Run the application:
```bash
python3 run.py
```

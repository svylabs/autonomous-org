# Saproe - API Keys and Environment Setup

To run Saproe in production (or a full development environment), you need to configure several API keys and integrations.

Create a `.env` file in the root directory based on the following required keys.

## 1. PostgreSQL Database
We use Postgres (e.g., Supabase, Heroku, Render) for the backend database.
- Provide the connection string. Saproe checks for `DATABASE_URL` first, then falls back to `SUPABASE_DB_URL`.
- **Keys required (Provide one):**
  - `DATABASE_URL`: e.g., `postgresql://user:pass@host:5432/dbname`
  - `SUPABASE_DB_URL`: e.g., `postgresql://postgres.[YOUR_PROJECT_ID]:[YOUR_PASSWORD]@aws-0-us-west-1.pooler.supabase.com:6543/postgres`

## 2. Google OAuth
Used for authenticating users.
- Go to the [Google Cloud Console](https://console.cloud.google.com/).
- Navigate to **APIs & Services -> Credentials**.
- Create an **OAuth Client ID** (Web Application).
- Set the Authorized Redirect URI to `https://[YOUR_DOMAIN]/auth/google/callback` (or `http://localhost:5000/auth/google/callback` for local dev).
- **Keys required:**
  - `GOOGLE_CLIENT_ID`
  - `GOOGLE_CLIENT_SECRET`

## 3. Fathom Video OAuth
Used for auto-extracting missing features and blocked MRR from sales calls.
- Go to your Fathom Developer settings to register a new OAuth app.
- Request the `mcp` scope for access to meeting summaries and transcripts.
- Set the Redirect URI to `https://[YOUR_DOMAIN]/auth/fathom/callback`.
- **Keys required:**
  - `FATHOM_CLIENT_ID`
  - `FATHOM_CLIENT_SECRET`

## 4. Flask Secret Key
Required for secure session cookies.
- **Key required:**
  - `SECRET_KEY`: Generate a secure random string (e.g., `python -c "import secrets; print(secrets.token_hex(32))"`).

---

### Example `.env` File
```env
SECRET_KEY=your_secure_random_string

DATABASE_URL=postgresql://...

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

FATHOM_CLIENT_ID=your_fathom_client_id
FATHOM_CLIENT_SECRET=your_fathom_client_secret
```

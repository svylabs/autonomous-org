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
- **Backend:** Python / Flask, Supabase (PostgreSQL), Authlib, Flask-Migrate
- **Frontend:** React, Vite, Tailwind CSS

---

## Local Development

See `API_KEYS.md` for environment setup, then follow these steps to run the application locally:

### 1. Start the Flask Backend
The backend runs on `http://localhost:5000` and acts as a JSON API.
```bash
pip install -r requirements.txt
flask db upgrade
python3 run.py
```

### 2. Start the React Frontend
In a new terminal window, start the Vite development server. It will automatically proxy API requests to the Flask backend.
```bash
cd frontend
npm install
npm run dev # (Note: run with '&' or in a separate terminal)
```
Open `http://localhost:5173` in your browser.

---

## Deployment

Saproe is designed as a monorepo that deploys the frontend and backend to separate services.

### Deploying the Backend (Railway)
1. Connect your GitHub repository to Railway.
2. Railway will automatically detect the `Procfile` (`web: gunicorn run:app`) and build the Python environment using `requirements.txt`.
3. Add your environment variables (from `API_KEYS.md`) to the Railway project variables. Include `DATABASE_URL` pointing to your Supabase Postgres instance.
4. Set `FRONTEND_URL` to your Vercel deployment URL (e.g., `https://saproe.vercel.app`).

### Deploying the Frontend (Vercel)
1. Connect your GitHub repository to Vercel.
2. In the Vercel project settings, set the **Root Directory** to `frontend`.
3. Vercel will automatically detect the Vite build settings. The `vercel.json` file ensures that all React Router navigation falls back to `index.html`.
4. Add the backend API URL as an environment variable (e.g., `VITE_API_URL=https://your-railway-app.up.railway.app`) if needed for production builds, or rely on CORS. Ensure you update Google/Fathom OAuth redirect URIs to match your Vercel domain.

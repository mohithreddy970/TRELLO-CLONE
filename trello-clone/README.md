# Trello Clone (React + Express + Supabase)

A simple starter Trello-style board app: create lists and cards, and delete cards/lists. The frontend talks to the Express API; Express connects to Supabase.

## Requirements
- Node.js 18+ and npm
- A Supabase project

## 1. Set up Supabase database
1. Open your Supabase project → SQL Editor → New query.
2. Paste and run `supabase/schema.sql`.
3. In Project Settings → API, copy the Project URL and `service_role` key (keep it secret; never put it in frontend code).

## 2. Set up backend
Open a terminal in `backend`:
```bash
npm install
copy .env.example .env
```
Edit `.env` and fill in `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
Then run:
```bash
npm run dev
```
Backend runs at http://localhost:5000.

## 3. Set up frontend
In a second terminal, open `frontend`:
```bash
npm install
npm run dev
```
Open the Vite URL shown (usually http://localhost:5173).

## Commands (quick reference)
Backend (from `backend`): `npm install`, `npm run dev`, `npm start`
Frontend (from `frontend`): `npm install`, `npm run dev`, `npm run build`, `npm run preview`

## Notes
This starter is intentionally a simple demo and does not include user authentication, drag-and-drop, or multi-user permissions. Add Supabase Auth and Row Level Security before deploying publicly. Do not publish the service-role key.

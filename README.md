# CBSEBA Frontend — F1 (Project Scaffold)

Base React + Vite + Tailwind + React Router + Axios scaffold for the CBSEBA
e-commerce frontend. This step only sets up structure and routing with
placeholder pages — no real UI yet.

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Environment variables

`.env`:
```
VITE_API_URL=http://localhost:5000/api
```

## Notes

- All pages under `src/pages` are placeholders (`PagePlaceholder` component).
- `src/services/api.js` exports a configured Axios instance using `VITE_API_URL`.
- No backend, real UI, or business logic has been implemented yet — see chat
  reply for what's next.

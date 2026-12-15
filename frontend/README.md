# TeamForge Frontend

React + Vite frontend for TeamForge.

## Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- The TeamForge backend running locally on port 5000
- MongoDB connection configured in the backend `.env`

## Run locally
```bash
npm install
npm run dev
```
Open the URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Backend connection
The existing page components call the backend at `http://localhost:5000`. Start the backend in a separate terminal from the repository's backend directory:
```bash
npm install
npm start
```
If your backend uses a different start script, check `backend/package.json`.

## Included improvements
- Redesigned responsive landing page.
- Shared visual system for existing pages and forms.
- Consistent dark navy / violet palette, typography, spacing, controls, and cards.
- Existing React routes, API calls, and page workflows retained.

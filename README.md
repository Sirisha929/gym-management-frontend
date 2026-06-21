# Gym Management SaaS — Full Stack

Premium 3D Gym Management System with React + R3F frontend and Node/Express + SQLite backend.

## Project Structure

```
gym-saas/
├── gym-saas-backend/   # Node.js + Express + SQLite + JWT
└── gym-saas-frontend/  # React + Vite + TS + Tailwind + Framer Motion + R3F
```

## How to Run (VS Code)

### 1. Backend
```bash
cd gym-saas-backend
npm install
npm run init-db        # creates database/db.sqlite and seeds an admin user
npm run dev            # starts http://localhost:5000
```
Default admin: `admin@gym.com` / `admin123`

### 2. Frontend
Open a new terminal:
```bash
cd gym-saas-frontend
npm install
npm run dev            # starts http://localhost:5173
```

Open `http://localhost:5173` and log in with the admin credentials above.

### Environment
Backend `.env` (auto-created by `init-db` if missing):
```
PORT=5000
JWT_SECRET=change-me-in-production
```

Frontend uses `VITE_API_URL` (defaults to `http://localhost:5000/api`). To override, create `gym-saas-frontend/.env`:
```
VITE_API_URL=http://localhost:5000/api
```

## Modules
Authentication · Members · Trainers · Plans · Attendance · Payments · Analytics · Notifications

## Tech
React 18, TypeScript, Vite, TailwindCSS, Framer Motion, Three.js / @react-three/fiber / drei, Zustand, Recharts, Axios, React Router · Express, better-sqlite3, JWT, bcryptjs.

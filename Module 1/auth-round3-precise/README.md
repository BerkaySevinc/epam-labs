# auth-round3-precise

Email-based authentication demo with React + TypeScript frontend, Node.js/Express backend, and PostgreSQL.

## Features

- Email registration and login
- Password validation: min 8 chars, 1 uppercase, 1 number
- Password hashing with bcrypt
- JWT token issuance
- Password reset via email with expiring reset tokens

## Setup

1. Copy `.env.example` to `backend/.env` and set `DATABASE_URL`, `JWT_SECRET`, and optional SMTP values.
2. Create PostgreSQL database and run backend server.

Backend:

```bash
cd backend
npm install
npm run dev
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

## Notes

- The backend initializes the `users` table automatically.
- If SMTP configuration is unavailable, the server falls back to Ethereal mail and logs a preview URL.
- Frontend sends requests to `http://localhost:4000/api/auth` by default.

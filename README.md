# Campus Lost & Found Management System

This workspace contains a React frontend and an Express + PostgreSQL backend for a Campus Lost & Found project.

Quick start (local, without Docker):

1. Start PostgreSQL and create a database `lostfounddb`.
2. Backend:

```bash
cd backend
npm install
cp .env.example .env
# edit .env to set DATABASE_URL and JWT_SECRET
npm run migrate
npm run dev
```

3. Frontend:

```bash
cd frontend
npm install
npm run dev
```

Quick start (with Docker):

```bash
docker-compose up --build
```

Notes:
- Configure `.env` values before running migrations.
- Use the smoke test: `cd backend && npm run test-api` (server must be running).

# Backend - Campus Lost & Found Management System

Quick start:

1. Install dependencies

```bash
cd backend
npm install
```

2. Configure environment

Copy `.env.example` to `.env` and update `DATABASE_URL` and `JWT_SECRET`.

3. Run in development

```bash
npm run dev
```

Endpoints are mounted under `/api/*` (auth, lost, found, claims).

Database migration

After setting `DATABASE_URL` in `.env`, run:

```bash
npm run migrate
```

Run smoke tests (server must be running):

```bash
npm run test-api
```


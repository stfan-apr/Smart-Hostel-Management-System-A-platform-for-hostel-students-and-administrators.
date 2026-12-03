# Architecture
Browser (React + TypeScript) → JSON API (Express + JWT role checks) → Prisma ORM → SQLite local demo / PostgreSQL hosted database. Never expose database credentials in browser code.
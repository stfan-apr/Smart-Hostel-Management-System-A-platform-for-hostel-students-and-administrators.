
# StaySphere
A GitHub-ready course-project MVP for smart hostel management.

## Stack
React + TypeScript + Vite frontend; Express + TypeScript API; Prisma + SQLite local database.

## Open in VS Code
Extract this ZIP and open the `StaySphere` folder (the folder containing the root `package.json`).

## Requirements
Node.js 22 LTS, npm, VS Code and Git.

## Install and configure
```bash
npm install
npm run install:all
```
Windows PowerShell:
```powershell
Copy-Item backend/.env.example backend/.env
```
Then:
```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

## Run
Terminal 1: `npm run dev:api`
Terminal 2: `npm run dev:web`
Open `http://localhost:5173`.

## Demo accounts
Student: `student@staysphere.demo` / `Student123!`
Admin: `admin@staysphere.demo` / `Admin123!`
Demo credentials only. Never reuse in production.

## GitHub
```bash
git init
git add .
git commit -m "Initial StaySphere project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

## Deployment outline
Deploy `frontend` to Vercel/Netlify and `backend` to Render/Railway. Use managed PostgreSQL for hosted use; change Prisma datasource provider to `postgresql`, set `DATABASE_URL` and `JWT_SECRET` in the backend host dashboard, run migrations, and restrict CORS to the deployed frontend URL. Deployment has not been performed.

## Included modules
Dashboard, laundry queue, facility booking, complaints, mess, notices, lost & found, marketplace, parcels, events, reminders and sustainability demo views. The React list interactions are a browser-session prototype; persistent API endpoints are supplied for queue, bookings, complaints, notices and generic records. Connect the UI to those endpoints before treating it as a multi-user system.

## Programming paradigms
OOP: `backend/src/services/QueueService.ts`; functional: `backend/src/domain/calculations.ts`; event-driven: React handlers in `frontend/src/App.tsx`; procedural: Express request handlers.

## Limitations
This is an educational MVP, not a production-ready hostel service. Add full owner-level authorization, transaction-safe booking/queue constraints, audit logs, notifications, secure production session management, backups, file storage, privacy review and comprehensive integration tests before real use. Use fictional data only.

# Smart-Hostel-Management-System-A-platform-for-hostel-students-and-administrators.
StaySphere is a Smart Hostel Management System designed to simplify hostel life by providing a centralized platform for students and hostel administrators. It includes features such as washing machine slot booking, queue management, student services, and hostel administration tools to improve convenience, organization, and resource management.


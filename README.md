# ✈ Astra Air — Airlines Management System

A fullstack Airlines Management System built with **Node.js + Express + MongoDB** backend and a vanilla HTML/CSS/JS frontend.

---

## 📁 Project Structure

```
astra-air/
├── frontend/
│   ├── index.html          # Main SPA (works offline too)
│   └── api.js              # Centralised API client
│
├── backend/
│   ├── server.js           # Express entry point
│   ├── package.json
│   ├── .env.example        # Copy to .env and fill values
│   ├── config/
│   │   └── db.js           # MongoDB connection
│   ├── models/
│   │   ├── User.js
│   │   ├── Flight.js
│   │   └── Booking.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── flightController.js
│   │   └── bookingController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── flights.js
│   │   └── bookings.js
│   ├── middleware/
│   │   └── auth.js         # JWT protect + adminOnly
│   └── tests/
│       └── auth.test.js
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml       # GitHub Actions CI/CD
│
├── .gitignore
├── package.json            # Root (runs both with concurrently)
└── README.md
```

---

## 🚀 Quick Start

### 1. Prerequisites
- [Node.js v18+](https://nodejs.org)
- [MongoDB](https://www.mongodb.com/try/download/community) running locally **or** a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 2. Clone & install

```bash
git clone https://github.com/YOUR_USERNAME/astra-air.git
cd astra-air
npm run install:all
```

### 3. Configure environment

```bash
cd backend
cp .env.example .env
# Edit .env and set MONGO_URI and JWT_SECRET
```

### 4. Run (both frontend + backend)

```bash
# From root — starts both servers concurrently
npm run dev

# Backend only
npm run server

# Frontend only (served on port 3000)
npm run client
```

- Frontend → http://localhost:3000
- Backend API → http://localhost:5000/api
- Health check → http://localhost:5000/api/health

### 5. Default login
| Username | Password |
|----------|----------|
| admin    | ahas     |

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login & receive JWT |
| GET  | `/api/auth/me` | Get current user (protected) |

### Flights
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/flights` | List all flights (protected) |
| GET | `/api/flights/:id` | Get flight by ID (protected) |

### Bookings
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/bookings` | Get my bookings (protected) |
| POST | `/api/bookings` | Create booking (protected) |
| DELETE | `/api/bookings/:id` | Cancel booking (protected) |

> All protected routes require `Authorization: Bearer <token>` header.

---

## 🧪 Testing

```bash
cd backend
npm test
```

Runs Jest tests against a local MongoDB test database.

---

## ⚙️ DevOps — GitHub Actions CI/CD

The pipeline (`.github/workflows/ci-cd.yml`) runs on every push/PR:

| Step | Trigger | Action |
|------|---------|--------|
| **Backend Tests** | All pushes/PRs | Spins up MongoDB service, runs Jest |
| **Frontend Lint** | All pushes/PRs | Checks index.html exists |
| **Deploy Backend** | Push to `main` | Triggers Render deploy hook (or SSH to VPS) |
| **Deploy Frontend** | Push to `main` | Publishes to GitHub Pages |

### Setting up deploy secrets (GitHub repo → Settings → Secrets)

| Secret / Variable | Value |
|-------------------|-------|
| `RENDER_DEPLOY_HOOK` | Your Render deploy hook URL |
| `DEPLOY_TO_PAGES` | `true` to enable GitHub Pages deploy |

---

## 🌐 Offline Mode

The frontend detects if the backend is unreachable and automatically falls back to **localStorage** — all auth, flights and bookings work offline. Data syncs back to the server when the backend comes online.

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT (jsonwebtoken), bcryptjs |
| Testing | Jest, Supertest |
| CI/CD | GitHub Actions |

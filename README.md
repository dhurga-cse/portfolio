# 🚀 Dhurga G — Full-Stack Portfolio Website

A production-ready full-stack personal portfolio built with the **MERN stack**, featuring an admin dashboard, REST APIs, JWT authentication, contact form with email notifications, visitor analytics, and project search/filtering.

[![Live Demo](https://img.shields.io/badge/Live-Vercel-black?logo=vercel)](https://your-portfolio.vercel.app)
[![Backend](https://img.shields.io/badge/API-Render-blue?logo=render)](https://your-backend.onrender.com/api/health)
[![MongoDB](https://img.shields.io/badge/DB-MongoDB_Atlas-green?logo=mongodb)](https://www.mongodb.com/atlas)

---

## 📁 Project Architecture

```
portfolio/
├── backend/                    # Node.js + Express.js API
│   ├── config/
│   │   └── db.js               # MongoDB Atlas connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── projectController.js
│   │   ├── skillController.js
│   │   ├── achievementController.js
│   │   ├── certificationController.js
│   │   ├── contactController.js
│   │   └── analyticsController.js
│   ├── middleware/
│   │   ├── auth.js             # JWT protection middleware
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── Project.js
│   │   ├── Skill.js
│   │   ├── Achievement.js
│   │   ├── Certification.js
│   │   ├── Contact.js
│   │   └── Visitor.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── projects.js
│   │   ├── skills.js
│   │   ├── achievements.js
│   │   ├── certifications.js
│   │   ├── contact.js
│   │   └── analytics.js
│   ├── server.js               # Express entry point
│   ├── .env                    # Environment variables (not committed)
│   └── package.json
│
├── src/                        # React frontend (Vite)
│   ├── admin/
│   │   ├── components/
│   │   │   ├── AdminLogin.jsx
│   │   │   └── AdminLayout.jsx
│   │   └── pages/
│   │       ├── AdminApp.jsx
│   │       ├── Dashboard.jsx
│   │       ├── ProjectsAdmin.jsx
│   │       ├── SkillsAdmin.jsx
│   │       ├── AchievementsAdmin.jsx
│   │       ├── CertificationsAdmin.jsx
│   │       └── MessagesAdmin.jsx
│   ├── components/             # Portfolio UI components
│   ├── context/
│   │   └── AuthContext.jsx     # JWT auth context
│   ├── hooks/
│   │   └── useScrollReveal.js
│   ├── services/
│   │   └── api.js              # Centralized API service layer
│   └── App.jsx
│
├── public/                     # Static assets (certificates, resume)
├── .env                        # Frontend env (VITE_API_URL)
├── .env.production
├── vite.config.js
└── README.md
```

---

## ✨ Features

| Feature | Details |
|---|---|
| **REST API** | Projects, Skills, Achievements, Certifications, Contact, Analytics |
| **Admin Dashboard** | Secure CRUD panel at `/admin` |
| **JWT Auth** | Token-based admin authentication |
| **Contact Form** | Stores in MongoDB + sends email via Nodemailer |
| **Visitor Counter** | Daily visit tracking with bar chart |
| **Project Search** | Real-time search + filter by technology |
| **Dark/Light Mode** | CSS variable-based theme toggle |
| **Responsive** | Mobile, tablet, desktop optimized |
| **Rate Limiting** | Contact (10/15min), Auth (20/15min) |
| **Security** | Helmet.js, CORS, input validation |

---

## 🛠️ Tech Stack

**Frontend:** React 18, Vite, Tailwind CSS, React Icons  
**Backend:** Node.js, Express.js, Mongoose  
**Database:** MongoDB Atlas  
**Auth:** JWT (jsonwebtoken), bcryptjs  
**Email:** Nodemailer (Gmail SMTP)  
**Deployment:** Vercel (frontend) + Render (backend)

---

## 🚀 Local Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Gmail account with App Password enabled

### 1. Clone & Install

```bash
git clone https://github.com/dhurga-cse/portfolio.git
cd portfolio

# Frontend
npm install

# Backend
cd backend && npm install
```

### 2. Configure Environment

**Backend** — create `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/portfolio
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
ADMIN_EMAIL=your@email.com
ADMIN_PASSWORD=YourSecurePassword
EMAIL_USER=your@gmail.com
EMAIL_PASS=your_gmail_app_password
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Frontend** — create `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) for portfolio  
Open [http://localhost:5173/admin](http://localhost:5173/admin) for admin panel

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/login` | ❌ | Admin login |
| GET | `/api/auth/verify` | ✅ | Verify token |

### Projects
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/projects` | ❌ | Get all (supports `?search=&tech=`) |
| POST | `/api/projects` | ✅ | Create project |
| PUT | `/api/projects/:id` | ✅ | Update project |
| DELETE | `/api/projects/:id` | ✅ | Delete project |

### Skills / Achievements / Certifications
Same pattern: `GET /api/{resource}` (public) + `POST/PUT/DELETE` (protected)

### Contact
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/contact` | ❌ | Send message (stores + emails) |
| GET | `/api/contact` | ✅ | Get all messages |
| PUT | `/api/contact/:id/read` | ✅ | Mark as read |
| DELETE | `/api/contact/:id` | ✅ | Delete message |

### Analytics
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/analytics/track` | ❌ | Track page visit |
| GET | `/api/analytics` | ✅ | Get analytics data |

---

## 🗄️ Database Schema

### Project
```js
{ title, description, tech[], image, github, live, color, year, featured, order }
```

### Skill
```js
{ category, name, icon, proficiency (0-100), color, order }
```

### Achievement
```js
{ title, org, year, desc, certificate, icon, color, order }
```

### Certification
```js
{ title, issuer, year, certificate (string|array), color, border, order }
```

### Contact
```js
{ name, email, subject, message, read, replied, createdAt }
```

### Visitor
```js
{ date (YYYY-MM-DD), count, uniqueVisits }
```

---

## 🌐 Deployment

### Frontend → Vercel
1. Push to GitHub
2. Import repo in [vercel.com](https://vercel.com)
3. Set environment variable: `VITE_API_URL=https://your-backend.onrender.com/api`
4. Deploy

### Backend → Render
1. Create a **Web Service** on [render.com](https://render.com)
2. Root directory: `backend`
3. Build command: `npm install`
4. Start command: `node server.js`
5. Add all environment variables from `backend/.env`

### MongoDB Atlas
1. Create cluster at [cloud.mongodb.com](https://cloud.mongodb.com)
2. Whitelist `0.0.0.0/0` in Network Access (for Render)
3. Copy connection string to `MONGO_URI`

---

## 🔐 Admin Access

Navigate to `/admin` on your deployed frontend.  
Use the `ADMIN_EMAIL` and `ADMIN_PASSWORD` from your `.env`.

---

## 📄 License

MIT © 2025 Dhurga G

# EduPredict AI - Quick Start Guide

## 🚀 5-Minute Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Database
```bash
# Create .env file
echo 'DATABASE_URL=postgresql://postgres:postgres@localhost:5432/edupredict_db' > .env
echo 'JWT_SECRET=your-secret-key-change-in-production' >> .env
```

### Step 3: Setup Database
```bash
# Push schema to database
npx drizzle-kit push
```

### Step 4: Run Application
```bash
# Development mode
npm run dev
```

### Step 5: Seed Demo Data
Open browser and visit:
```
http://localhost:3000/api/seed
```

## 🎯 Access the Platform

### Landing Page
```
http://localhost:3000
```

### Demo Login
**Student Account:**
- Email: `demo@edupredict.ai`
- Password: `demo123`

**Admin Account:**
- Email: `admin@edupredict.ai`
- Password: `admin123`

## 📱 Main Features

1. **Dashboard** - `/dashboard`
   - View performance metrics
   - Check attendance
   - See risk level

2. **Prediction** - `/prediction`
   - Use sliders to input data
   - Get AI predictions
   - View recommendations

3. **Analytics** - `/analytics`
   - Performance charts
   - Subject analysis
   - Progress trends

4. **Study Tracker** - `/study-tracker`
   - Log study hours
   - Track streaks
   - View calendar

5. **AI Chatbot** - `/chatbot`
   - Ask questions
   - Get study tips
   - Request plans

6. **Admin Panel** - `/admin`
   - Manage students
   - View analytics
   - Export reports

## 🔧 Common Commands

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm start

# Type check
npm run typecheck

# Database push
npx drizzle-kit push

# Database reset
npx drizzle-kit drop
npx drizzle-kit push
```

## 📊 Tech Stack

- **Frontend**: Next.js 16 + TypeScript
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL + Drizzle ORM
- **Styling**: CSS3 (Neumorphism)
- **Auth**: JWT + bcryptjs

## 🎨 Pages Overview

| Page | Route | Description |
|------|-------|-------------|
| Landing | `/` | Homepage with features |
| Login | `/login` | User authentication |
| Register | `/register` | New user signup |
| Dashboard | `/dashboard` | Main student portal |
| Prediction | `/prediction` | AI score prediction |
| Analytics | `/analytics` | Performance analysis |
| Recommendations | `/recommendation` | Study plans |
| Study Tracker | `/study-tracker` | Log study hours |
| Chatbot | `/chatbot` | AI assistant |
| Admin | `/admin` | Admin panel |

## 🔐 Security

- Passwords hashed with bcryptjs
- JWT tokens for authentication
- Role-based access control
- Environment variables for secrets

## 📦 Deployment

### Vercel (Recommended)
```bash
vercel
```

### Manual Build
```bash
npm run build
npm start
```

## 🆘 Troubleshooting

**Database connection error?**
```bash
# Check PostgreSQL is running
# Verify DATABASE_URL in .env
```

**Port 3000 in use?**
```bash
# Use different port
PORT=3001 npm run dev
```

**Build failed?**
```bash
# Clear cache
rm -rf .next
npm run build
```

## 📚 Documentation

- **Full Docs**: README.md
- **Setup Guide**: SETUP_GUIDE.md
- **Features**: FEATURES.md
- **Summary**: PROJECT_SUMMARY.md

## 🎉 That's It!

You're ready to use EduPredict AI! 🚀

Visit `http://localhost:3000` and explore the platform.

---

**Happy Learning! 🎓**

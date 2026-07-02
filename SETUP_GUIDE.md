# EduPredict AI - Setup Guide

## 🚀 Quick Start Guide

This guide will help you set up and run EduPredict AI on your local machine or deploy it to production.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.x or higher
- **npm** or **yarn**
- **PostgreSQL** 14.x or higher
- **Git**

## Step-by-Step Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd edupredict-ai
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Database Setup

#### Option A: Local PostgreSQL

1. Install PostgreSQL on your machine
2. Create a new database:

```sql
CREATE DATABASE edupredict_db;
```

3. Create a `.env` file in the root directory:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/edupredict_db
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

#### Option B: Cloud Database (Supabase/Neon/Railway)

1. Sign up for a PostgreSQL hosting service
2. Get your connection string
3. Update `.env`:

```env
DATABASE_URL=your-cloud-database-url-here
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=production
```

### 4. Push Database Schema

```bash
npx drizzle-kit push
```

This will create all necessary tables in your database.

### 5. Seed Demo Data

Create demo users by calling the seed API:

```bash
# Start the development server first
npm run dev

# In another terminal, seed the database
curl -X POST http://localhost:3000/api/seed
```

Or visit `http://localhost:3000/api/seed` in your browser.

**Demo Credentials Created:**
- Student: demo@edupredict.ai / demo123
- Admin: admin@edupredict.ai / admin123

### 6. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see the application running.

## Production Deployment

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Add environment variables in Vercel dashboard:
   - `DATABASE_URL`
   - `JWT_SECRET`

5. Redeploy with production settings:
```bash
vercel --prod
```

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Install Netlify CLI:
```bash
npm i -g netlify-cli
```

3. Deploy:
```bash
netlify deploy --prod
```

### Deploy to Railway

1. Visit [railway.app](https://railway.app)
2. Create a new project
3. Connect your GitHub repository
4. Add environment variables
5. Railway will automatically deploy

### Deploy Backend to Render

1. Visit [render.com](https://render.com)
2. Create a new Web Service
3. Connect your repository
4. Set build command: `npm install && npm run build`
5. Set start command: `npm start`
6. Add environment variables
7. Deploy

## Environment Variables

Create a `.env` file with the following variables:

```env
# Database
DATABASE_URL=postgresql://user:password@host:port/database

# JWT Secret (Generate a strong random string)
JWT_SECRET=your-secret-key-minimum-32-characters-long

# Node Environment
NODE_ENV=development # or production

# Optional: Port (default is 3000)
PORT=3000
```

### Generate Strong JWT Secret

```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Using OpenSSL
openssl rand -hex 32
```

## Database Schema

The application automatically creates the following tables:

- **users** - User accounts (students, admins)
- **students** - Student profiles and academic details
- **predictions** - AI prediction history
- **study_tracker** - Study hours tracking
- **achievements** - Gamification badges and rewards
- **alerts** - System notifications and warnings

## Troubleshooting

### Common Issues

**1. Database Connection Error**

```
Error: Connection refused
```

**Solution:**
- Check if PostgreSQL is running
- Verify DATABASE_URL is correct
- Ensure database exists
- Check firewall settings

**2. Module Not Found**

```
Error: Cannot find module 'xyz'
```

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**3. Build Errors**

```
Error: Build failed
```

**Solution:**
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

**4. Port Already in Use**

```
Error: Port 3000 is already in use
```

**Solution:**
```bash
# Kill process on port 3000
kill -9 $(lsof -ti:3000)

# Or use a different port
PORT=3001 npm run dev
```

### Database Reset

If you need to reset the database:

```sql
-- Drop all tables
DROP TABLE IF EXISTS alerts CASCADE;
DROP TABLE IF EXISTS achievements CASCADE;
DROP TABLE IF EXISTS study_tracker CASCADE;
DROP TABLE IF EXISTS predictions CASCADE;
DROP TABLE IF EXISTS students CASCADE;
DROP TABLE IF EXISTS users CASCADE;
```

Then push schema again:
```bash
npx drizzle-kit push
```

## Verification Steps

After setup, verify everything is working:

1. ✅ **Homepage loads** - Visit `http://localhost:3000`
2. ✅ **Login works** - Use demo credentials
3. ✅ **Dashboard loads** - Navigate to dashboard
4. ✅ **Prediction works** - Try score prediction
5. ✅ **Database connected** - Check if data persists
6. ✅ **API routes work** - Test `/api/health`

## Performance Tips

### Development
- Use `npm run dev` for hot reloading
- Install React DevTools browser extension
- Enable source maps for debugging

### Production
- Always run `npm run build` before deploying
- Enable gzip compression
- Use CDN for static assets
- Implement caching strategies
- Monitor with analytics

## Security Checklist

- [ ] Change default JWT_SECRET
- [ ] Use strong database passwords
- [ ] Enable HTTPS in production
- [ ] Set secure cookie flags
- [ ] Implement rate limiting
- [ ] Add CORS protection
- [ ] Sanitize user inputs
- [ ] Regular security updates

## Monitoring

### Health Check

Visit `/api/health` to check if the server is running:

```bash
curl http://localhost:3000/api/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Database Check

```bash
# Connect to database
psql $DATABASE_URL

# Check tables
\dt

# Count users
SELECT COUNT(*) FROM users;
```

## Backup & Restore

### Backup Database

```bash
pg_dump $DATABASE_URL > backup.sql
```

### Restore Database

```bash
psql $DATABASE_URL < backup.sql
```

## Updates & Maintenance

### Update Dependencies

```bash
# Check for updates
npm outdated

# Update packages
npm update

# Update Next.js
npm install next@latest react@latest react-dom@latest
```

### Database Migrations

When schema changes:

```bash
# Generate migration
npx drizzle-kit generate

# Push changes
npx drizzle-kit push
```

## Support & Resources

- **Documentation**: See README.md
- **Issues**: GitHub Issues
- **Community**: Discord/Slack
- **Email**: support@edupredict.ai

## Next Steps

After successful setup:

1. 📚 Read the full documentation
2. 🎨 Customize the design/branding
3. 🔧 Configure additional features
4. 📊 Set up analytics
5. 🚀 Deploy to production
6. 📧 Set up email notifications
7. 🔐 Configure authentication providers
8. 📱 Build mobile app (optional)

## Congratulations! 🎉

Your EduPredict AI platform is now ready to use!

Login with demo credentials and explore all features:
- **Student Portal**: demo@edupredict.ai / demo123
- **Admin Panel**: admin@edupredict.ai / admin123

---

**Happy Learning! 🎓**

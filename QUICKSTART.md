# 🚀 Quick Start Guide

## Prerequisites
- Node.js v18+ installed
- MySQL v8.0+ installed and running
- npm or yarn package manager

## Setup Steps

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy the template below)
# Edit .env with your MySQL credentials

# Setup database
npm run db:setup

# Start backend server (in development mode)
npm run dev
```

**Create `backend/.env` file:**
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=auth_db
DB_PORT=3306
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
```

### 2. Frontend Setup

```bash
# Navigate to project root (if you were in backend)
cd ..

# Install dependencies
npm install

# Start frontend development server
npm run dev
```

### 3. Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Health Check: http://localhost:5000/health

## Testing the Application

1. Open http://localhost:5173 in your browser
2. Click "Sign Up" to create a new account
3. Fill in:
   - Email: user@example.com
   - Password: Password123 (must contain uppercase, lowercase, and number)
4. Click "SIGN UP"
5. After successful registration, you'll be redirected to the dashboard
6. Try signing out and signing back in with your credentials

## Troubleshooting

### Database Connection Error
- Make sure MySQL is running
- Verify credentials in `backend/.env`
- Check if database exists: run `npm run db:setup` in backend directory

### Port Already in Use
- Change PORT in `backend/.env`
- Or kill the process using the port

### Module Not Found
- Run `npm install` in both root and backend directories
- Make sure you're using Node.js v18 or higher

## Production Build

### Backend
- Set `NODE_ENV=production` in `.env`
- Use a process manager like PM2: `pm2 start server.js`

### Frontend
```bash
npm run build
# Serve the dist/ folder with a web server
```


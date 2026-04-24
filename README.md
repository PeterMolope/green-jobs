# Green Jobs - South African Job Platform

A production-ready job listing platform for South Africa with dual authentication (Google OAuth + Email/Password), admin dashboard, and ad system.

## 🏗️ Architecture

```
/green-jobs
  /frontend   → Next.js app (UI + client + SSR)
  /backend    → API server (auth, DB, business logic)
```

## 🛠️ Tech Stack

### Frontend
- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui**
- **Google Sans font**
- **NextAuth.js** (client-side)

### Backend
- **Node.js** (Next.js API routes)
- **TypeScript**
- **Prisma ORM**
- **PostgreSQL**
- **NextAuth.js** (server-side)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL database
- Google OAuth credentials (optional)

### 1. Setup Backend

```bash
cd backend
npm install
```

#### Environment Variables
Create `.env` file in `backend/`:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/greenjobs?schema=public"
NEXTAUTH_SECRET="your-secret-key-change-this-in-production"
NEXTAUTH_URL="http://localhost:3001"

# Google OAuth (optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

#### Database Setup
```bash
# Start Prisma Postgres (or use your own PostgreSQL)
npx prisma dev

# Push schema to database
npx prisma db push

# Generate Prisma client
npx prisma generate

# Seed sample data
npx tsx src/seed.ts
```

#### Start Backend Server
```bash
npm run dev
```
Backend runs on `http://localhost:3001`

### 2. Setup Frontend

```bash
cd frontend
npm install
```

#### Environment Variables
Create `.env.local` file in `frontend/`:

```env
NEXT_PUBLIC_API_URL="http://localhost:3001"
```

#### Start Frontend Server
```bash
npm run dev
```
Frontend runs on `http://localhost:3000`

## 📱 Features

### 🔐 Authentication System
- **Dual Auth Support**: Google OAuth + Email/Password
- **Auto-link accounts** by email
- **Protected routes** with redirect flow
- **Session management** with NextAuth

### 🎯 Core Features
- **Homepage** with search and categories
- **Job listings** with filtering (location, category, type)
- **Job detail pages** with apply flow
- **Auth pages** (login/register)
- **Admin dashboard** for job management
- **Ad system** with multiple slot positions

### 💰 Revenue System
- Ad slots in:
  - Header (728x90)
  - Sidebar (300x250, sticky)
  - In-content (468x60)
  - Footer (728x90)

### 🔧 Technical Features
- **SEO optimization** with slug routes
- **Mobile-first** responsive design
- **TypeScript** throughout
- **Clean architecture** with API separation
- **Production-ready** error handling

## 🗄️ Database Schema

### User Model (Dual Auth Ready)
```sql
model User {
  id            String    @id @default(cuid())
  name          String?   // Optional
  email         String?   @unique // Optional
  emailVerified DateTime? // Optional
  image         String?   // Optional (Google only)
  password      String?   // Required for credentials only
  accounts      Account[]
  sessions      Session[]
}
```

### Job Model
```sql
model Job {
  id          String   @id @default(cuid())
  title       String
  description String
  company     String
  location    String
  category    String
  type        String
  salary      String?
  applyLink   String
  slug        String   @unique
  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

## 🔄 Auth Flow

1. **Browse jobs** - No auth required
2. **Click Apply** - Forces login if not authenticated
3. **Login/Register** - Google or Email/Password
4. **Redirect back** - Returns to job page after login
5. **Apply** - Opens application link in new tab

## 🛡️ Security Features

- **Password hashing** with bcryptjs
- **CSRF protection** via NextAuth
- **Input validation** on all forms
- **SQL injection protection** via Prisma
- **Environment variables** for secrets

## 📦 Deployment

### Backend Deployment
```bash
cd backend
npm run build
npm start
```

### Frontend Deployment
```bash
cd frontend
npm run build
npm start
```

### Environment Variables for Production
```env
DATABASE_URL="your-production-db-url"
NEXTAUTH_SECRET="your-production-secret"
NEXTAUTH_URL="https://your-domain.com"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

## 🎨 UI Components

Built with **shadcn/ui** components:
- Button, Input, Card, Label
- Responsive design with Tailwind
- Google Sans font throughout
- Green color scheme for branding

## 📊 Admin Features

- **Create/Edit/Delete** jobs
- **Toggle job status** (active/inactive)
- **View job statistics**
- **Protected admin routes**
- **Real-time updates**

## 🧪 Testing

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For issues and questions:
1. Check the troubleshooting section below
2. Create an issue on GitHub
3. Contact the development team

## 🔧 Troubleshooting

### Common Issues

#### Database Connection Errors
```bash
# Check Prisma status
npx prisma status

# Reset database
npx prisma db push --force-reset
```

#### NextAuth Issues
```bash
# Clear NextAuth session
# Delete cookies and localStorage
```

#### CORS Issues
Ensure backend allows frontend origin in NextAuth config.

#### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📈 Performance

- **Next.js** automatic optimization
- **Image optimization** with Next.js Image component
- **Code splitting** automatic
- **Database indexing** via Prisma
- **Caching** with NextAuth sessions

## 🌍 Localization

Currently supports English. Easy to extend with i18n for multiple languages.

## 🔄 Future Enhancements

- [ ] Email notifications
- [ ] Job alerts
- [ ] Company profiles
- [ ] Resume upload
- [ ] Advanced search
- [ ] Mobile app
- [ ] Payment processing
- [ ] Analytics dashboard

---

**Built with ❤️ for South African job seekers**

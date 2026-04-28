# Green Jobs Frontend

A modern, responsive job board application built with Next.js 16, designed to connect job seekers with opportunities in South Africa. This frontend serves as the primary user interface with full authentication capabilities and seamless integration with the backend API service.

## 🏗️ Architecture Overview

This frontend implements **Option 2 Architecture** where authentication is handled entirely by the frontend while the backend serves as a pure API service. This approach provides:

- **Cleaner UX**: Users interact with a single domain for all operations
- **Simplified OAuth**: Google callbacks point directly to frontend
- **Better Session Management**: Same-site cookies work properly
- **Independent Deployments**: Frontend auth no longer depends on backend availability

## 🚀 Technology Stack

### Core Framework
- **Next.js 16.2.4** - React framework with App Router, Server Components, and Turbopack
- **React 19.2.4** - Latest React with concurrent features and hooks
- **TypeScript 5** - Type-safe development with full IntelliSense support

### Authentication & Security
- **NextAuth.js 4.24.14** - Complete authentication solution
- **Google OAuth 2.0** - Social authentication integration
- **JWT Sessions** - Secure token-based session management
- **Prisma Adapter** - Database-backed session storage
- **bcryptjs** - Password hashing for credentials authentication

### Database & ORM
- **Prisma 7.8.0** - Modern database toolkit and ORM
- **PostgreSQL** - Primary database via Prisma Accelerate
- **Database Schema** - Users, Jobs, Sessions, Accounts, VerificationTokens
- **Connection Pooling** - Optimized database connections

### UI & Styling
- **Tailwind CSS 4** - Utility-first CSS framework
- **shadcn/ui** - Modern component library built on Radix UI
- **Lucide React** - Beautiful icon library
- **Responsive Design** - Mobile-first approach with breakpoints
- **Custom Animations** - Smooth transitions with tw-animate-css

### Development Tools
- **ESLint 9** - Code linting and formatting
- **PostCSS** - CSS processing pipeline
- **Turbopack** - Fast development bundler
- **Hot Module Replacement** - Instant development feedback

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/auth/          # NextAuth API routes
│   │   ├── jobs/              # Job listings and details
│   │   ├── login/             # Authentication pages
│   │   ├── register/          # User registration
│   │   ├── admin/             # Admin dashboard
│   │   └── page.tsx           # Home page
│   ├── auth/                  # Authentication configuration
│   │   └── auth.ts            # NextAuth setup with providers
│   ├── components/            # Reusable UI components
│   │   ├── ui/                # shadcn/ui components
│   │   ├── Header.tsx         # Navigation header
│   │   ├── Footer.tsx         # Footer component
│   │   └── AdSlot.tsx         # Advertisement placeholders
│   ├── lib/                   # Utility libraries
│   │   ├── prisma.ts          # Prisma client instance
│   │   └── api.ts             # API client configuration
│   └── types/                 # TypeScript type definitions
├── prisma/
│   └── schema.prisma          # Database schema
├── public/                    # Static assets
└── .env                       # Environment variables
```

## 🔧 Environment Configuration

### Required Environment Variables

```env
# Database Connection
DATABASE_URL="prisma+postgres://accelerate.prisma-data.net/?api_key=YOUR_API_KEY"
ORM_PRISMA="prisma+postgres://accelerate.prisma-data.net/?api_key=YOUR_API_KEY"

# NextAuth Configuration
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3001"  # Development
# NEXTAUTH_URL="https://your-domain.com"  # Production

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Backend API
NEXT_PUBLIC_API_URL="https://your-backend-domain.com"
BACKEND_URL="https://your-backend-domain.com"
```

## 🛠️ Development Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager
- PostgreSQL database (via Prisma Accelerate or local)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd frontend

# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Start development server
npm run dev
```

### Available Scripts

```bash
npm run dev          # Start development server on port 3001
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npx prisma generate  # Generate Prisma client
npx prisma studio    # Open Prisma Studio (database GUI)
```

## 🔐 Authentication System

### Features
- **Multiple Providers**: Google OAuth + Email/Password credentials
- **Session Management**: Secure JWT tokens with database storage
- **Role-Based Access**: USER and ADMIN roles with protected routes
- **Password Security**: bcrypt hashing with salt rounds
- **Social Login**: Google OAuth with profile import
- **Session Persistence**: Database-backed sessions survive server restarts

### Implementation Details

```typescript
// NextAuth configuration with Prisma adapter
export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({ clientId, clientSecret }),
    CredentialsProvider({ credentials, authorize })
  ],
  session: { strategy: 'jwt' },
  callbacks: {
    jwt: ({ token, user }) => { /* Add role to token */ },
    session: ({ session, token }) => { /* Add role to session */ }
  }
}
```

## 🎯 Core Features

### Job Board Functionality
- **Browse Jobs**: Grid layout with filtering and search
- **Category Filtering**: Technology, Finance, Healthcare, etc.
- **Location Filtering**: Major South African cities
- **Job Types**: Full-time, Part-time, Contract, Remote
- **Search**: Full-text search across titles, companies, descriptions
- **Job Details**: Comprehensive job information with apply links

### User Experience
- **Responsive Design**: Mobile, tablet, desktop optimized
- **Fast Loading**: Server components and optimized images
- **Accessibility**: WCAG compliant with semantic HTML
- **SEO Friendly**: Meta tags and structured data
- **Performance**: Optimized bundle with code splitting

### Admin Features
- **Job Management**: Create, edit, delete job postings
- **User Management**: View and manage user accounts
- **Role-Based Access**: Admin-only routes and actions
- **Data Analytics**: Job posting statistics and metrics

## 🔄 API Integration

### Backend Communication
- **RESTful API**: Clean endpoints for jobs and users
- **Error Handling**: Comprehensive error responses
- **Loading States**: Skeleton screens and loading indicators
- **CORS Support**: Proper cross-origin configuration
- **Authentication Headers**: Bearer token authentication

### API Client Configuration

```typescript
// API client with automatic error handling
const api = {
  get: async (url: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`)
    if (!response.ok) throw new Error('API request failed')
    return response.json()
  }
}
```

## 🎨 UI Components

### Design System
- **Color Palette**: Green-themed brand colors
- **Typography**: Optimized font loading with next/font
- **Spacing**: Consistent spacing scale
- **Components**: Reusable UI components with variants
- **Dark Mode**: Ready for dark theme implementation

### Component Library
- **shadcn/ui**: Modern, accessible components
- **Custom Components**: Header, Footer, AdSlot, JobCard
- **Forms**: Controlled inputs with validation
- **Navigation**: Responsive header with mobile menu
- **Cards**: Job listings with hover effects

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px - Single column layout
- **Tablet**: 768px - 1024px - Two-column layout
- **Desktop**: > 1024px - Multi-column layout

### Features
- **Touch-Friendly**: Large tap targets and gestures
- **Performance**: Optimized images and lazy loading
- **Navigation**: Collapsible mobile menu
- **Forms**: Mobile-optimized input fields

## 🚀 Deployment

### Production Build
```bash
# Build for production
npm run build

# Start production server
npm start
```

### Environment Setup
- **Render**: Recommended for frontend deployment
- **Vercel**: Alternative option with Next.js optimization
- **Environment Variables**: Configure all required variables
- **Database**: Ensure Prisma Accelerate connection

### Build Process
1. **Prisma Generate**: Create database client
2. **Next.js Build**: Optimize and bundle application
3. **Asset Optimization**: Image optimization and minification
4. **Static Generation**: Pre-render static pages
5. **Server Components**: Build server-side components

## 🔧 Configuration Files

### Next.js Configuration
```javascript
// next.config.js
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' }
    ]
  },
  turbopack: {},
  serverExternalPackages: ['@prisma/client']
}
```

### TypeScript Configuration
- **Strict Mode**: Full TypeScript strict mode enabled
- **Path Aliases**: Clean import paths with @/ prefix
- **Type Checking**: Comprehensive type coverage
- **IntelliSense**: Full IDE support with autocomplete

## 🧪 Testing & Quality

### Code Quality
- **ESLint**: Consistent code style and error prevention
- **TypeScript**: Type safety and compile-time errors
- **Best Practices**: Following Next.js and React conventions
- **Performance**: Optimized rendering and bundle size

### Security
- **Authentication**: Secure session management
- **Input Validation**: Server-side validation and sanitization
- **CORS**: Proper cross-origin configuration
- **Environment Variables**: Secure configuration management

## 📊 Performance Optimization

### Loading Performance
- **Code Splitting**: Automatic route-based splitting
- **Image Optimization**: Next.js Image component with WebP
- **Font Optimization**: Subset loading and display swap
- **Caching**: Aggressive caching strategies

### Runtime Performance
- **Server Components**: Reduced client-side JavaScript
- **Concurrent Features**: React 18 concurrent rendering
- **Memoization**: Optimized re-renders with React.memo
- **Bundle Analysis**: Regular bundle size monitoring

## 🔄 CI/CD Pipeline

### Development Workflow
1. **Local Development**: Hot reload with fast refresh
2. **Code Quality**: Automated linting and type checking
3. **Testing**: Unit and integration tests
4. **Build**: Production build optimization
5. **Deployment**: Automated deployment to production

### Deployment Strategy
- **Staging**: Test environment with production data
- **Production**: Live environment with monitoring
- **Rollbacks**: Quick rollback capabilities
- **Monitoring**: Performance and error tracking

## 🤝 Contributing Guidelines

### Development Standards
- **Code Style**: Follow ESLint and Prettier configurations
- **Type Safety**: Maintain full TypeScript coverage
- **Component Structure**: Atomic design principles
- **Documentation**: Update README and code comments

### Git Workflow
- **Branching**: Feature branches for new development
- **Commits**: Conventional commit messages
- **Pull Requests**: Code review and discussion
- **Testing**: Ensure tests pass before merge

## 📚 Additional Resources

### Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js Guide](https://next-auth.js.org/)
- [Tailwind CSS Guide](https://tailwindcss.com/docs)

### Learning Resources
- [React 18 Features](https://react.dev/blog/2022/03/29/react-v18)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Modern Web Development](https://web.dev/)

---

**Green Jobs Frontend** - Connecting South African talent with opportunity through modern web technology.

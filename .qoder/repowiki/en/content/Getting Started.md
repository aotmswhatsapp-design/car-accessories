# Getting Started

<cite>
**Referenced Files in This Document**
- [package.json](file://frontend/package.json)
- [backend/package.json](file://backend/package.json)
- [next.config.ts](file://frontend/next.config.ts)
- [tsconfig.json](file://frontend/tsconfig.json)
- [backend/tsconfig.json](file://backend/tsconfig.json)
- [postcss.config.mjs](file://postcss.config.mjs)
- [README.md](file://frontend/README.md)
- [AGENTS.md](file://frontend/AGENTS.md)
- [PRD.md](file://docs/PRD.md)
- [env.ts](file://backend/src/config/env.ts)
</cite>

## Update Summary
**Changes Made**
- Added comprehensive monorepo setup instructions for both frontend and backend
- Updated Node.js version requirements to match actual project dependencies
- Added detailed environment configuration for both services
- Enhanced local development workflow with Turbopack and API proxying
- Added database setup instructions using Prisma and Supabase
- Included troubleshooting guide for common setup issues
- Updated project structure overview to reflect the complete architecture

## Table of Contents
1. [Introduction](#introduction)
2. [Prerequisites](#prerequisites)
3. [Project Structure](#project-structure)
4. [Installation and Setup](#installation-and-setup)
5. [Environment Configuration](#environment-configuration)
6. [Database Setup](#database-setup)
7. [Running the Development Server](#running-the-development-server)
8. [Building for Production](#building-for-production)
9. [Configuration Files Overview](#configuration-files-overview)
10. [Troubleshooting Guide](#troubleshooting-guide)
11. [Verification Steps](#verification-steps)
12. [Conclusion](#conclusion)

## Introduction
This guide helps you set up the Hunterz Car Accessories development environment for the complete monorepo. It covers installation, environment requirements, running both frontend and backend services, building for production, project structure, key configuration files, and troubleshooting steps to verify a successful setup.

The application consists of two main components:
- **Frontend**: Next.js 16 marketing site with React 19, TypeScript, Tailwind CSS v4, and Turbopack
- **Backend**: Express 5 API with Prisma ORM, Supabase Postgres, and JWT authentication

Development uses Turbopack through Next.js for the frontend, while the backend runs on Express with TypeScript compilation. The PRD describes a full e-commerce platform with admin panel, product catalog, and payment processing.

**Section sources**
- [README.md:1-37](file://frontend/README.md#L1-L37)
- [package.json:1-36](file://frontend/package.json#L1-L36)
- [backend/package.json:1-49](file://backend/package.json#L1-L49)
- [PRD.md:1-10](file://docs/PRD.md#L1-L10)

## Prerequisites
Before setting up the project, ensure you have the following installed:

### Required Software
- **Node.js**: Version 20 or higher (required by backend)
- **npm**: Latest stable version
- **PostgreSQL**: For local development (or use Supabase)
- **Git**: For version control

### Verification Commands
```bash
node --version  # Should be >= 20
npm --version   # Should be latest stable
git --version   # Should be available
```

**Section sources**
- [backend/package.json:6-8](file://backend/package.json#L6-L8)

## Project Structure
The repository follows a monorepo structure with separate frontend and backend packages:

```
car-accessories/
├── frontend/                 # Next.js 16 marketing site
│   ├── app/                 # App Router pages and layouts
│   ├── components/          # Reusable UI components
│   ├── lib/                 # Shared utilities and API clients
│   ├── public/              # Static assets
│   ├── next.config.ts       # Next.js configuration
│   └── package.json         # Frontend dependencies
├── backend/                 # Express 5 API server
│   ├── src/                 # TypeScript source code
│   │   ├── config/          # Environment configuration
│   │   ├── lib/             # Shared libraries
│   │   ├── middleware/      # Express middleware
│   │   └── modules/         # Feature modules
│   ├── prisma/              # Database schema and migrations
│   └── package.json         # Backend dependencies
├── docs/                    # Documentation
└── postcss.config.mjs       # PostCSS configuration
```

Key directories and files include:
- `frontend/app/` — Next.js App Router pages and layout
- `frontend/components/` — Reusable UI components grouped by feature
- `frontend/lib/` — Shared utilities such as services and API clients
- `backend/src/` — Express application with TypeScript
- `backend/prisma/` — Database schema, migrations, and seed data
- `next.config.ts` — Next.js configuration including Turbopack rules and API rewrites
- `backend/src/config/env.ts` — Zod-validated environment configuration

```mermaid
graph TB
A["car-accessories/"] --> B["frontend/"]
A --> C["backend/"]
A --> D["docs/"]
B --> E["app/"]
B --> F["components/"]
B --> G["lib/"]
B --> H["public/"]
C --> I["src/"]
C --> J["prisma/"]
I --> K["config/"]
I --> L["lib/"]
I --> M["middleware/"]
I --> N["modules/"]
```

**Diagram sources**
- [package.json:1-36](file://frontend/package.json#L1-L36)
- [backend/package.json:1-49](file://backend/package.json#L1-L49)
- [next.config.ts:1-49](file://frontend/next.config.ts#L1-L49)

**Section sources**
- [package.json:1-36](file://frontend/package.json#L1-L36)
- [backend/package.json:1-49](file://backend/package.json#L1-L49)
- [next.config.ts:1-49](file://frontend/next.config.ts#L1-L49)

## Installation and Setup
Follow these steps to install dependencies and prepare your environment for both frontend and backend.

### Step 1: Install Node.js
Ensure you have Node.js 20 or higher installed:
```bash
node --version
```

### Step 2: Clone and Navigate to Repository
```bash
git clone <repository-url>
cd car-accessories
```

### Step 3: Install Frontend Dependencies
```bash
cd frontend
npm install
```

### Step 4: Install Backend Dependencies
```bash
cd ../backend
npm install
```

### Step 5: Verify Installation
```bash
# Test frontend installation
cd ../frontend
npm run build

# Test backend installation  
cd ../backend
npm run typecheck
```

**Section sources**
- [package.json:5-10](file://frontend/package.json#L5-L10)
- [backend/package.json:9-19](file://backend/package.json#L9-L19)

## Environment Configuration
Both services require environment variables to run properly.

### Frontend Environment Variables
Create `.env.local` in the `frontend/` directory:
```bash
INTERNAL_API_URL=http://127.0.0.1:4000/api/v1
```

### Backend Environment Variables
Create `.env` in the `backend/` directory with the following variables:
```bash
DATABASE_URL=postgresql://hunterz:hunterz@127.0.0.1:5432/hunterz?schema=public
DIRECT_URL=postgresql://hunterz:hunterz@127.0.0.1:5432/hunterz?schema=public
PORT=4000
NODE_ENV=development
CORS_ORIGINS=http://localhost:3000
FRONTEND_URL=http://localhost:3000
JWT_SECRET=<generate-a-secure-random-string>
JWT_EXPIRES_IN=8h
SEED_ADMIN_EMAIL=admin@hunterz.local
SEED_ADMIN_PASSWORD=<set-a-strong-password>
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
SUPABASE_STORAGE_BUCKET=hunterz-media
RAZORPAY_KEY_ID=rzp_test_xxx
RAZORPAY_KEY_SECRET=<your-secret>
RAZORPAY_WEBHOOK_SECRET=<your-webhook-secret>
```

### Environment Validation
The backend validates all environment variables at startup using Zod schemas. If any required variable is missing or malformed, the server will fail to start with a clear error message listing what's missing.

**Section sources**
- [env.ts:13-65](file://backend/src/config/env.ts#L13-L65)
- [env.ts:74-92](file://backend/src/config/env.ts#L74-L92)

## Database Setup
The backend uses Prisma with Supabase Postgres for data persistence.

### Step 1: Set Up PostgreSQL
You can use either:
- **Supabase**: Create a free project and get connection details
- **Local PostgreSQL**: Install and configure PostgreSQL locally

### Step 2: Configure Database Connection
Update the `DATABASE_URL` and `DIRECT_URL` in your backend `.env` file with your connection details.

### Step 3: Run Prisma Migrations
```bash
cd backend
npm run prisma:migrate
```

### Step 4: Generate Prisma Client
```bash
npm run prisma:generate
```

### Step 5: Seed the Database (Optional)
```bash
npm run db:seed
```

This creates an admin user with the email and password specified in your environment variables.

**Section sources**
- [backend/package.json:14-18](file://backend/package.json#L14-L18)

## Running the Development Server
Start both the frontend and backend services for local development.

### Start the Backend Server
```bash
cd backend
npm run dev
```

The backend starts on port 4000 by default and includes:
- Hot reloading with TypeScript compilation
- CORS configured for localhost:3000
- Database connection validation
- Environment variable validation

### Start the Frontend Server
```bash
cd frontend
npm run dev
```

The frontend starts on port 3000 with:
- Turbopack enabled for fast builds
- API proxying to backend at `/api/v1/*`
- Tailwind CSS with PostCSS processing
- Hot module replacement

### Development Workflow
1. Backend runs on `http://localhost:4000`
2. Frontend runs on `http://localhost:3000`
3. API requests from frontend are automatically proxied to backend
4. Both servers support hot reloading during development

```mermaid
graph TB
Dev["Developer Machine"] --> Frontend["Next.js 16 Frontend<br/>Port 3000"]
Dev --> Backend["Express 5 Backend<br/>Port 4000"]
Frontend --> Turbopack["Turbopack (dev acceleration)"]
Frontend --> Tailwind["Tailwind CSS v4 + PostCSS"]
Frontend --> TS["TypeScript Compiler"]
Frontend --> Proxy["API Proxy /api/v1/*"]
Proxy --> Backend
Backend --> Prisma["Prisma ORM"]
Prisma --> Database["Supabase Postgres"]
```

**Diagram sources**
- [next.config.ts:28-35](file://frontend/next.config.ts#L28-L35)
- [backend/package.json:10](file://backend/package.json#L10)

**Section sources**
- [package.json:5-10](file://frontend/package.json#L5-L10)
- [backend/package.json:9-19](file://backend/package.json#L9-L19)

## Building for Production
Generate optimized production builds for both services.

### Frontend Build
```bash
cd frontend
npm run build
npm run start
```

### Backend Build
```bash
cd backend
npm run build
npm run start
```

### Production Considerations
- Frontend build uses Next.js optimizations and outputs a production-ready bundle
- Backend compiles TypeScript to JavaScript in the `dist/` directory
- Environment variables must be set in production deployment
- Database connections should use production credentials
- API proxy configuration may need adjustment for production hosting

**Section sources**
- [package.json:5-10](file://frontend/package.json#L5-L10)
- [backend/package.json:9-19](file://backend/package.json#L9-L19)

## Configuration Files Overview
Key configuration files that control the development experience:

### Frontend Configuration
- **`package.json`**: Defines scripts (`dev`, `build`, `start`, `lint`) and dependencies
- **`next.config.ts`**: Enables component caching, partial prefetching, Turbopack rules, and API rewrites
- **`tsconfig.json`**: Strict TypeScript settings with bundler module resolution and path aliases
- **`postcss.config.mjs`**: Registers Tailwind PostCSS plugin
- **`AGENTS.md`**: Notes about Next.js agent rules and documentation conventions

### Backend Configuration
- **`package.json`**: Defines scripts for development, building, and database operations
- **`tsconfig.json`**: TypeScript configuration for Node.js target with strict mode
- **`src/config/env.ts`**: Zod-validated environment configuration with comprehensive defaults

### Shared Configuration
- **`postcss.config.mjs`**: Root-level PostCSS configuration for Tailwind CSS

**Section sources**
- [package.json:1-36](file://frontend/package.json#L1-L36)
- [next.config.ts:1-49](file://frontend/next.config.ts#L1-L49)
- [tsconfig.json:1-35](file://frontend/tsconfig.json#L1-L35)
- [backend/package.json:1-49](file://backend/package.json#L1-L49)
- [backend/tsconfig.json:1-23](file://backend/tsconfig.json#L1-L23)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)

## Troubleshooting Guide
Common issues and their resolutions during setup and development:

### Dependency Installation Issues
- **Problem**: npm install fails or hangs
- **Solution**: 
  - Clear npm cache: `npm cache clean --force`
  - Delete `node_modules` and lock files, then reinstall
  - Ensure Node.js version is compatible (>= 20 for backend)

### Database Connection Problems
- **Problem**: Backend fails to connect to database
- **Solution**:
  - Verify `DATABASE_URL` and `DIRECT_URL` are correct
  - Check PostgreSQL service is running
  - Ensure database exists and user has proper permissions
  - Run `npm run prisma:migrate` to apply migrations

### Environment Variable Errors
- **Problem**: Backend won't start due to missing environment variables
- **Solution**:
  - Check `.env` file exists in `backend/` directory
  - Verify all required variables are present and correctly formatted
  - Look for specific error messages listing missing variables
  - Use the example values as templates

### Port Conflicts
- **Problem**: Port 3000 or 4000 already in use
- **Solution**:
  - Kill existing processes using the ports
  - Change PORT in backend `.env` file
  - Check for other applications using these ports

### TypeScript Compilation Errors
- **Problem**: Build fails with TypeScript errors
- **Solution**:
  - Run `npm run typecheck` in backend to identify issues
  - Fix type errors before building
  - Ensure all imports resolve correctly

### API Proxy Issues
- **Problem**: Frontend can't reach backend API
- **Solution**:
  - Verify backend is running on port 4000
  - Check `INTERNAL_API_URL` in frontend `.env.local`
  - Ensure CORS is configured correctly in backend

**Section sources**
- [env.ts:80-92](file://backend/src/config/env.ts#L80-L92)
- [next.config.ts:28-35](file://frontend/next.config.ts#L28-L35)

## Verification Steps
After completing the setup, verify everything is working correctly:

### Frontend Verification
```bash
cd frontend
npm run dev
```
- Open `http://localhost:3000` in your browser
- Verify the homepage loads without errors
- Check that hot reloading works when editing files
- Confirm API proxying works by testing any authenticated endpoints

### Backend Verification
```bash
cd backend
npm run dev
```
- Check console output shows successful startup
- Verify database connection is established
- Confirm environment variables are validated
- Test health endpoint if available

### Integration Verification
- Access frontend at `http://localhost:3000`
- Try logging in with the seeded admin account
- Verify API calls are proxied correctly to backend
- Check that database operations work end-to-end

### Build Verification
```bash
# Test frontend build
cd frontend && npm run build

# Test backend build
cd backend && npm run build
```

**Section sources**
- [package.json:5-10](file://frontend/package.json#L5-L10)
- [backend/package.json:9-19](file://backend/package.json#L9-L19)

## Conclusion
You now have a complete development environment for the Hunterz Car Accessories project. The monorepo setup provides both a modern Next.js frontend with Turbopack acceleration and a robust Express backend with Prisma ORM and Supabase integration. 

Use the development servers for daily work, the build scripts for production artifacts, and the troubleshooting tips to resolve common setup issues. The comprehensive environment validation ensures that configuration problems are caught early with clear error messages, making development smoother and more predictable.

When ready for deployment, follow the production build instructions and ensure all environment variables are properly configured for your hosting environment. The architecture supports scaling from local development to production deployments behind a single domain with API proxying.
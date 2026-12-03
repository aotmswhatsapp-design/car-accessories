# Deployment Guide

<cite>
**Referenced Files in This Document**
- [next.config.ts](file://frontend/next.config.ts)
- [package.json](file://frontend/package.json)
- [README.md](file://frontend/README.md)
- [.gitignore](file://frontend/.gitignore)
- [layout.tsx](file://frontend/app/layout.tsx)
- [page.tsx](file://frontend/app/page.tsx)
- [env.ts](file://backend/src/config/env.ts)
- [logger.ts](file://backend/src/lib/logger.ts)
- [requestLogger.ts](file://backend/src/middleware/requestLogger.ts)
- [auth.routes.ts](file://backend/src/modules/auth/auth.routes.ts)
- [auth.service.ts](file://backend/src/modules/auth/auth.service.ts)
- [package.json](file://backend/package.json)
</cite>

## Update Summary
**Changes Made**
- Enhanced production deployment strategies with backend authentication system integration
- Added comprehensive environment variable configuration for both frontend and backend
- Integrated monitoring setup with structured logging and request tracking
- Updated CI/CD pipeline recommendations for dual-service deployment
- Added authentication-specific troubleshooting and security considerations

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Environment Configuration](#environment-configuration)
7. [Production Deployment Strategies](#production-deployment-strategies)
8. [Monitoring and Logging Setup](#monitoring-and-logging-setup)
9. [CI/CD Pipeline Setup](#cicd-pipeline-setup)
10. [Post-Deployment Verification](#post-deployment-verification)
11. [Troubleshooting Guide](#troubleshooting-guide)
12. [Performance Considerations](#performance-considerations)
13. [Conclusion](#conclusion)
14. [Appendices](#appendices)

## Introduction
This guide provides comprehensive deployment instructions for the Hunterz Car Accessories application, now enhanced with a complete authentication system. It covers production build processes for both frontend and backend services, environment variable configuration, hosting platform recommendations (Vercel and Netlify), build optimization settings, asset handling, static file serving, CI/CD setup, post-deployment verification, troubleshooting, and performance monitoring with integrated authentication and logging capabilities.

## Project Structure
The project is a full-stack Next.js application with a separate Express backend. Key directories:
- `frontend/`: Next.js App Router application with authentication UI
- `backend/`: Express API server with authentication, database, and storage services
- `app/`: Application pages and layout with protected routes
- `components/`: Reusable UI components including authentication forms
- `public/`: Static assets served at root path
- `src/`: Backend source code with modules for auth, uploads, and middleware

```mermaid
graph TB
A["Full Stack Application"] --> B["Frontend (Next.js)"]
A --> C["Backend (Express)"]
B --> D["app/ - Pages & Layout"]
B --> E["components/ - UI Components"]
B --> F["public/ - Static Assets"]
C --> G["src/modules/ - Auth & Uploads"]
C --> H["src/middleware/ - Security & Logging"]
C --> I["src/lib/ - Database & Storage"]
D --> J["Protected Routes"]
G --> K["JWT Authentication"]
G --> L["Google OAuth"]
H --> M["Request Logger"]
H --> N["Rate Limiting"]
I --> O["Prisma + Postgres"]
I --> P["Supabase Storage"]
```

**Diagram sources**
- [next.config.ts:1-49](file://frontend/next.config.ts#L1-L49)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)
- [auth.routes.ts:1-233](file://backend/src/modules/auth/auth.routes.ts#L1-L233)

**Section sources**
- [package.json:1-36](file://frontend/package.json#L1-L36)
- [package.json:1-49](file://backend/package.json#L1-L49)
- [next.config.ts:1-49](file://frontend/next.config.ts#L1-L49)

## Core Components
- **Build scripts**: Both frontend and backend use their respective CLI tools for development, building, and starting servers
- **Configuration**: Frontend uses next.config.ts for build optimization; backend uses Zod schema validation for environment variables
- **Authentication**: Complete JWT-based session management with Google OAuth support
- **Assets**: Static images and files are placed under public/ and served at the site root
- **Logging**: Structured JSON logging with request correlation IDs for production monitoring

Key references:
- Frontend scripts and dependencies: [package.json:5-34](file://frontend/package.json#L5-L34)
- Backend scripts and dependencies: [package.json:9-47](file://backend/package.json#L9-L47)
- Build configuration: [next.config.ts:12-46](file://frontend/next.config.ts#L12-L46)
- Environment validation: [env.ts:13-65](file://backend/src/config/env.ts#L13-L65)

**Section sources**
- [package.json:5-34](file://frontend/package.json#L5-L34)
- [package.json:9-47](file://backend/package.json#L9-L47)
- [next.config.ts:12-46](file://frontend/next.config.ts#L12-L46)
- [env.ts:13-65](file://backend/src/config/env.ts#L13-L65)

## Architecture Overview
The application follows a modern full-stack architecture with Next.js App Router for the frontend and Express for the backend API. The authentication system provides secure session management with JWT tokens and Google OAuth integration. Static assets are served from public/, fonts are optimized via next/font, and the build process produces optimized production bundles ready for deployment.

```mermaid
graph TB
subgraph "Frontend (Next.js)"
L["Root Layout<br/>metadata + fonts"] --> P["Home Page"]
P --> A1["Auth Components"]
P --> S1["Service Pages"]
end
subgraph "Backend (Express)"
API["API Server"] --> AUTH["Auth Module"]
API --> UPLOADS["Uploads Module"]
AUTH --> DB["PostgreSQL"]
UPLOADS --> STORAGE["Supabase Storage"]
end
subgraph "Infrastructure"
LOG["Structured Logging"] --> MON["Monitoring"]
RATE["Rate Limiting"] --> SEC["Security"]
end
L --> API
A1 --> AUTH
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Detailed Component Analysis

### Build Optimization Settings (next.config.ts)
- **cacheComponents**: true — Enables component caching to improve rebuild times and runtime performance
- **partialPrefetching**: true — Optimizes data fetching by prefetching only what's necessary
- **turbopack.rules for CSS**: Configures Tailwind CSS processing via @tailwindcss/turbopack for faster builds during development and preview
- **API Proxy**: Rewrites `/api/v1/*` requests to the backend Express server for seamless authentication flow
- **Image Optimization**: Configures remote patterns for Supabase Storage images

These options are defined in the Next.js configuration object and enable production-ready optimizations.

**Section sources**
- [next.config.ts:12-46](file://frontend/next.config.ts#L12-L46)

### Asset Handling and Static File Serving
- Static assets reside in public/ and are served at the site root without transformation
- Images such as hero-car.png and hunterz-logo.png are referenced directly from public/
- Services-related assets can be placed under public/services/ and accessed via relative paths
- Remote images from Supabase Storage are configured for Next.js Image optimization

Best practices:
- Keep large images optimized (WebP/AVIF where possible)
- Avoid placing dynamic data in public/; use API routes or server-side logic instead
- Configure CORS properly for cross-origin resource sharing

**Section sources**
- [next.config.ts:36-45](file://frontend/next.config.ts#L36-L45)

### Environment Variables Configuration
The application uses comprehensive environment variable validation through Zod schemas:

**Backend Environment Variables:**
- **Database**: DATABASE_URL, DIRECT_URL for PostgreSQL connection
- **Authentication**: JWT_SECRET (minimum 32 characters), JWT_EXPIRES_IN
- **Google OAuth**: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI
- **Storage**: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_STORAGE_BUCKET
- **Uploads**: UPLOAD_MAX_BYTES, UPLOAD_MAX_EDGE, UPLOAD_QUALITY
- **Payment**: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET
- **Server**: PORT, CORS_ORIGINS, FRONTEND_URL, TRUST_PROXY

**Frontend Environment Variables:**
- **API Proxy**: API_PROXY_TARGET for backend communication
- **Public Keys**: NEXT_PUBLIC_* variables for client-side access

Guidelines:
- Use .env.local for local development
- Configure environment variables in your hosting platform's dashboard
- Never commit .env files to version control
- Validate all required variables at startup

**Section sources**
- [env.ts:13-65](file://backend/src/config/env.ts#L13-L65)
- [env.ts:74-92](file://backend/src/config/env.ts#L74-L92)

### Production Build Process
**Frontend Build Process:**
- Development: Run the dev server to start the application locally
- Build: Generate an optimized production build with component caching
- Start: Serve the production build locally for testing

**Backend Build Process:**
- Development: Use tsx watch for hot reloading during development
- Build: Compile TypeScript to JavaScript using tsc
- Start: Run the compiled server with Node.js

Scripts are defined in package.json files and rely on their respective CLIs.

**Section sources**
- [package.json:5-10](file://frontend/package.json#L5-L10)
- [package.json:9-18](file://backend/package.json#L9-L18)

### Hosting Platform Recommendations

#### Vercel (Frontend)
- Recommended for Next.js apps due to native integration and automatic optimizations
- Connect your repository, set environment variables in the Vercel dashboard, and deploy
- Build command: next build
- Output directory: .next (default for Next.js)
- Configure API proxy for backend communication

Steps:
1. Install Vercel CLI or connect GitHub repo
2. Configure environment variables in Vercel > Settings > Environment Variables
3. Set API_PROXY_TARGET to point to your backend deployment
4. Deploy; Vercel will detect Next.js and run the correct build steps

#### Netlify (Alternative Frontend)
- Supports Next.js via build plugins or Docker
- Build command: next build
- Publish directory: .next
- Set environment variables in Netlify > Site settings > Environment variables
- Configure redirects for API proxying

#### Backend Deployment Options
- **Render**: Node.js support with environment variables and database connections
- **Railway**: Easy deployment with built-in logging and environment management
- **Fly.io**: Container-based deployment with global distribution
- **AWS/GCP/Azure**: Full control with managed services

**Section sources**
- [next.config.ts:28-35](file://frontend/next.config.ts#L28-L35)

### Monitoring and Logging Setup
The application includes comprehensive monitoring capabilities:

**Structured Logging:**
- JSON-formatted log lines compatible with cloud log collectors
- Request correlation IDs for tracing across services
- Level-based filtering (debug/info/warn/error)
- Automatic stderr/stdout routing based on log level

**Request Tracking:**
- Unique request IDs assigned to each HTTP request
- Response time measurement and logging
- Status code tracking for error monitoring
- User agent and IP address capture for audit trails

**Authentication Logging:**
- Login/logout attempts with user context
- Failed authentication attempts with security alerts
- Google OAuth flow events and errors
- Session management activities

**Section sources**
- [logger.ts:1-30](file://backend/src/lib/logger.ts#L1-L30)
- [requestLogger.ts:1-30](file://backend/src/middleware/requestLogger.ts#L1-L30)

### CI/CD Pipeline Setup
Recommended pipeline stages for full-stack deployment:

**Frontend Pipeline:**
- Install dependencies
- Lint and type checking
- Build with Next.js
- Test (if applicable)
- Deploy to Vercel/Netlify

**Backend Pipeline:**
- Install dependencies
- Type checking with TypeScript
- Database migrations
- Build with TypeScript compiler
- Test (if applicable)
- Deploy to chosen platform

**Shared Pipeline Stages:**
- Environment variable validation
- Security scanning
- Performance testing
- Health check verification

Example flow:
```mermaid
flowchart TD
A["Push to main"] --> B["Install Frontend Dependencies"]
B --> C["Install Backend Dependencies"]
C --> D["Run Type Checking"]
D --> E{"Type Check Success?"}
E --> |Yes| F["Build Frontend"]
E --> |No| G["Fail and notify"]
F --> H["Build Backend"]
H --> I{"Build Success?"}
I --> |Yes| J["Deploy Frontend"]
I --> |No| G
J --> K["Deploy Backend"]
K --> L["Run Health Checks"]
L --> M["Verify Authentication Flow"]
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

### Post-Deployment Verification Steps
**Frontend Verification:**
- Verify homepage loads and all sections render correctly
- Check that images from public/ load without 404s
- Confirm SEO metadata (title, description) is present
- Validate fonts load correctly and do not block rendering
- Test authentication flows (login, signup, logout)
- Verify Google OAuth integration if enabled

**Backend Verification:**
- Check API health endpoint responds correctly
- Verify database connectivity
- Test authentication endpoints (/api/v1/auth/login, /api/v1/auth/signup)
- Confirm rate limiting is active
- Validate CORS configuration
- Check logging output format

**Integration Verification:**
- Ensure API proxying works correctly
- Test end-to-end authentication flow
- Verify session cookie handling
- Check error responses and status codes
- Monitor performance metrics

Checklist:
- Open the deployed URL and inspect network tab for failed requests
- Use browser DevTools to verify resource loading order
- Run a quick accessibility and performance audit (Lighthouse)
- Test authentication with test credentials
- Verify error handling and user feedback

**Section sources**
- [auth.routes.ts:49-109](file://backend/src/modules/auth/auth.routes.ts#L49-L109)

## Environment Configuration

### Required Environment Variables

**Backend (.env):**
```bash
# Server Configuration
NODE_ENV=production
PORT=4000
CORS_ORIGINS=http://your-domain.com
FRONTEND_URL=https://your-domain.com

# Database Connection
DATABASE_URL=postgresql://user:password@host:5432/dbname
DIRECT_URL=postgresql://user:password@host:5432/dbname

# Authentication
JWT_SECRET=your-super-secret-jwt-key-minimum-32-chars
JWT_EXPIRES_IN=8h

# Google OAuth (Optional)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_REDIRECT_URI=https://your-domain.com/api/v1/auth/google/callback

# Supabase Storage (Optional)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_STORAGE_BUCKET=hunterz-media

# Upload Configuration
UPLOAD_MAX_BYTES=5242880
UPLOAD_MAX_EDGE=1600
UPLOAD_QUALITY=82

# Payment Processing (Optional)
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret
RAZORPAY_WEBHOOK_SECRET=your-webhook-secret

# Security
TRUST_PROXY=false
```

**Frontend (.env.local):**
```bash
# API Proxy Target
API_PROXY_TARGET=http://localhost:4000
```

### Environment Validation
The backend validates all environment variables at startup using Zod schemas. Invalid or missing variables will prevent the application from starting with clear error messages.

**Section sources**
- [env.ts:13-65](file://backend/src/config/env.ts#L13-L65)
- [env.ts:78-92](file://backend/src/config/env.ts#L78-L92)

## Production Deployment Strategies

### Multi-Service Architecture
The application consists of two independent services that should be deployed separately:

**Frontend Service (Next.js):**
- Static site generation with dynamic client-side features
- Optimized for CDN distribution
- Handles user interface and client-side authentication state
- Proxies API requests to backend service

**Backend Service (Express):**
- RESTful API with authentication and business logic
- Database operations and file storage
- Rate limiting and security middleware
- Structured logging and monitoring

### Deployment Patterns

#### Pattern 1: Separate Domains
- Frontend: https://store.hunterz.com
- Backend: https://api.hunterz.com
- Configure CORS for cross-origin requests

#### Pattern 2: Single Domain with Path Prefix
- Frontend: https://hunterz.com
- Backend: https://hunterz.com/api/v1
- Use reverse proxy or container orchestration

#### Pattern 3: Container Orchestration
- Docker containers for both services
- Kubernetes or Docker Swarm for orchestration
- Load balancing and auto-scaling

### Security Considerations
- Use HTTPS for all communications
- Implement proper CORS policies
- Set secure cookie flags for sessions
- Enable rate limiting on authentication endpoints
- Validate and sanitize all user inputs
- Use environment variables for sensitive configuration

**Section sources**
- [next.config.ts:28-35](file://frontend/next.config.ts#L28-L35)
- [env.ts:17-26](file://backend/src/config/env.ts#L17-L26)

## Monitoring and Logging Setup

### Structured Logging Implementation
The backend uses a lightweight JSON logger that outputs one line per event, compatible with cloud log collectors like Render, Railway, and Fly.io.

**Log Levels:**
- debug: Detailed debugging information (development only)
- info: General operational information
- warn: Warning conditions that don't require immediate action
- error: Error conditions that need attention

**Request Correlation:**
Each HTTP request receives a unique ID that's included in all related log entries, making it easy to trace request flows across the system.

### Performance Monitoring
- Request duration tracking
- Status code monitoring
- Error rate tracking
- Authentication attempt monitoring
- API response time analysis

### Alerting Strategy
- Critical errors trigger immediate notifications
- Authentication failures are logged with user context
- Performance degradation triggers warnings
- Rate limit violations are tracked

**Section sources**
- [logger.ts:1-30](file://backend/src/lib/logger.ts#L1-L30)
- [requestLogger.ts:1-30](file://backend/src/middleware/requestLogger.ts#L1-L30)

## CI/CD Pipeline Setup

### GitHub Actions Example
```yaml
name: Hunterz Deployment Pipeline

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  frontend-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
      - name: Install Frontend Dependencies
        run: cd frontend && npm ci
      - name: Run Type Checking
        run: cd frontend && npm run typecheck
      - name: Build Frontend
        run: cd frontend && npm run build
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          working-directory: ./frontend

  backend-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
      - name: Install Backend Dependencies
        run: cd backend && npm ci
      - name: Run Type Checking
        run: cd backend && npm run typecheck
      - name: Build Backend
        run: cd backend && npm run build
      - name: Deploy to Render
        env:
          RENDER_API_TOKEN: ${{ secrets.RENDER_API_TOKEN }}
        run: |
          curl -X POST \
            https://api.render.com/v1/services/${{ secrets.SERVICE_ID }}/deploys \
            -H "Authorization: Bearer ${RENDER_API_TOKEN}"
```

### Environment Variable Management
- Store sensitive values in GitHub Secrets
- Use different environments for staging and production
- Validate environment variables in CI pipeline
- Rotate secrets regularly

**Section sources**
- [package.json:9-18](file://backend/package.json#L9-L18)
- [package.json:5-10](file://frontend/package.json#L5-L10)

## Post-Deployment Verification

### Automated Health Checks
- Frontend: Verify main page loads and key components render
- Backend: Check API health endpoint and database connectivity
- Authentication: Test login/logout flows
- Integration: Verify API proxying and cross-origin requests

### Manual Testing Checklist
- User registration and login functionality
- Google OAuth integration (if enabled)
- Protected route access control
- File upload capabilities
- Error handling and user feedback
- Performance metrics and logging

### Monitoring Setup
- Configure log aggregation service
- Set up error alerting
- Monitor performance metrics
- Track authentication success/failure rates
- Monitor API response times

**Section sources**
- [auth.routes.ts:49-109](file://backend/src/modules/auth/auth.routes.ts#L49-L109)

## Troubleshooting Guide

### Common Deployment Issues

**Authentication Problems:**
- **JWT Secret Too Short**: Ensure JWT_SECRET is at least 32 characters
- **Google OAuth Failures**: Verify GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET are correct
- **CORS Errors**: Configure CORS_ORIGINS to include your frontend domain
- **Session Cookie Issues**: Check TRUST_PROXY setting behind reverse proxies

**Build Failures:**
- **Missing Dependencies**: Ensure all dependencies are installed before build
- **TypeScript Errors**: Run type checking before deployment
- **Environment Variables**: Validate all required environment variables are set
- **Database Connection**: Verify DATABASE_URL and DIRECT_URL are correct

**Runtime Issues:**
- **Port Conflicts**: Ensure PORT is available and not blocked
- **Memory Issues**: Increase memory limits for large applications
- **File Upload Failures**: Check SUPABASE credentials and storage bucket permissions
- **Rate Limiting**: Adjust rate limits if legitimate users are being blocked

### Debugging Techniques
- Enable debug logging in development mode
- Check application logs for error messages
- Use browser DevTools to inspect network requests
- Test API endpoints directly with curl or Postman
- Monitor system resources (CPU, memory, disk space)

### Performance Issues
- Optimize database queries and indexes
- Enable compression for API responses
- Configure CDN for static assets
- Monitor and optimize bundle sizes
- Use caching strategies appropriately

**Section sources**
- [env.ts:80-92](file://backend/src/config/env.ts#L80-L92)
- [auth.routes.ts:120-153](file://backend/src/modules/auth/auth.routes.ts#L120-L153)

## Performance Considerations

### Frontend Optimization
- Leverage cacheComponents and partialPrefetching for faster builds
- Use Turbopack CSS loader rules for Tailwind to speed up development
- Optimize images: convert to WebP/AVIF, compress, and consider responsive sizes
- Minimize third-party libraries and keep dependencies updated
- Monitor bundle size and tree-shake unused code

### Backend Optimization
- Use connection pooling for database connections
- Implement caching strategies for frequently accessed data
- Optimize database queries and add appropriate indexes
- Enable compression for API responses
- Use efficient algorithms and data structures

### Infrastructure Optimization
- Configure CDN for static assets and images
- Use load balancing for high availability
- Implement auto-scaling based on traffic patterns
- Monitor and optimize memory usage
- Set appropriate timeout values for external services

### Security Performance
- Balance security measures with performance impact
- Use efficient hashing algorithms for passwords
- Implement intelligent rate limiting
- Cache authentication results appropriately
- Monitor and optimize cryptographic operations

## Conclusion
You now have a complete deployment guide for the Hunterz Car Accessories application with integrated authentication and monitoring capabilities. Follow the steps for deploying both frontend and backend services, configure environment variables securely, optimize assets and performance, and verify your deployment thoroughly. Use the troubleshooting tips to resolve common issues and monitor performance for a smooth user experience. The enhanced authentication system provides secure user management with Google OAuth support, while the comprehensive logging and monitoring setup ensures you can track application health and user interactions effectively.

## Appendices

### Quick Commands

**Frontend:**
- Development: npm run dev
- Build: npm run build
- Start: npm run start
- Lint: npm run lint

**Backend:**
- Development: npm run dev
- Build: npm run build
- Start: npm run start
- Type Check: npm run typecheck
- Database Migration: npm run prisma:migrate
- Database Seed: npm run db:seed

**Section sources**
- [package.json:5-10](file://frontend/package.json#L5-L10)
- [package.json:9-18](file://backend/package.json#L9-L18)

### README Reference
For additional context and deployment notes, refer to the project README files in both frontend and backend directories.

**Section sources**
- [README.md:32-37](file://frontend/README.md#L32-L37)

### Environment Variable Templates
Create .env.example files for both frontend and backend to document required environment variables for new team members.

### Security Best Practices
- Regularly rotate JWT secrets and OAuth credentials
- Implement proper input validation and sanitization
- Use HTTPS for all communications
- Set appropriate CORS policies
- Monitor for suspicious authentication patterns
- Keep dependencies updated with security patches
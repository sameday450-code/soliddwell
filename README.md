# SolidDwell - Real Estate Rental SaaS Platform

A production-ready real estate rental and property discovery platform with Web App, Mobile App, and REST API backend.

## Tech Stack

- **Frontend Web**: Next.js 16, TypeScript, Tailwind CSS v4, TanStack Query, Zustand
- **Mobile App**: React Native, Expo, Expo Router, TypeScript
- **Backend API**: Express.js, TypeScript, Prisma ORM, Socket.IO, JWT Auth
- **Database**: PostgreSQL (Neon-ready)
- **Package Manager**: pnpm workspaces (monorepo)

## Project Structure

```
soliddwell/
├── apps/
│   ├── api/          # Express.js backend API
│   ├── web/          # Next.js web application
│   └── mobile/       # React Native/Expo mobile app
├── packages/
│   ├── types/        # Shared TypeScript types & enums
│   ├── config/       # Shared configuration constants
│   └── shared/       # Shared validation schemas & utilities
└── package.json      # Root workspace config
```

## Getting Started

### Prerequisites

- Node.js >= 20
- pnpm >= 9
- PostgreSQL database (or Neon PostgreSQL)

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd soliddwell

# Install dependencies
pnpm install

# Build shared packages
pnpm build:types && pnpm build:config && pnpm build:shared
```

### Database Setup

```bash
# Copy env example
cp apps/api/.env.example apps/api/.env
# Edit apps/api/.env with your DATABASE_URL and JWT secrets

# Generate Prisma client
pnpm db:generate

# Push schema to database
pnpm db:push

# Seed admin user and subscription plans
pnpm db:seed
```

### Running the Apps

```bash
# Start API server (port 4000)
pnpm dev:api

# Start web app (port 3000)
pnpm dev:web

# Start mobile app
cd apps/mobile && pnpm start
```

## Environment Variables

### API (`apps/api/.env`)

| Variable | Description | Required |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `JWT_ACCESS_SECRET` | JWT access token secret (32+ chars) | Yes |
| `JWT_REFRESH_SECRET` | JWT refresh token secret (32+ chars) | Yes |
| `PORT` | API server port | No (default: 4000) |
| `CORS_ORIGIN` | Allowed CORS origins | No |
| `PAYSTACK_SECRET_KEY` | Paystack API key | No |

### Web (`apps/web/.env`)

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API URL |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/auth/register` | Register user |
| POST | `/api/v1/auth/login` | Login |
| GET | `/api/v1/auth/me` | Get current user |
| GET | `/api/v1/properties` | List properties |
| GET | `/api/v1/properties/:id` | Get property |
| POST | `/api/v1/properties` | Create property |
| POST | `/api/v1/favorites/:id` | Add favorite |
| GET | `/api/v1/conversations` | List conversations |
| POST | `/api/v1/messages` | Send message |
| GET | `/api/v1/admin/dashboard` | Admin dashboard |

## Database Models

User, Profile, Property, PropertyImage, PropertyAmenity, Favorite, Inquiry, Conversation, Message, Review, Notification, SubscriptionPlan, Subscription, Payment, AuditLog, ReportedListing

## Phases

- **Phase 1**: Monorepo setup, Prisma schema, project scaffolding ✓
- **Phase 2**: Backend auth, security middleware, role-based access
- **Phase 3**: Property management CRUD + image uploads
- **Phase 4**: Web app pages (landing, auth, listings, details)
- **Phase 5**: Mobile app screens (onboarding, auth, home, details)
- **Phase 6**: Search, filters, map view, favorites
- **Phase 7**: Real-time messaging (Socket.IO)
- **Phase 8**: Agent/owner dashboard
- **Phase 9**: Super admin dashboard
- **Phase 10**: Subscriptions + Paystack payments
- **Phase 11**: Notifications, reviews, audit logs, security
- **Phase 12**: Deployment + documentation

## License

Private - All rights reserved.

# TECH STACK DOCUMENT

# Project Name

**KhetConnect – A Fair-Price, Quality-Verified Farm-to-Hotel Marketplace**

**Version:** 1.0

---

# 1. Technology Philosophy

KhetConnect requires a modern, scalable, AI-ready architecture that prioritizes:

- Fast MVP development
- Excellent user experience
- High scalability
- Low infrastructure cost
- AI integration
- Type safety
- Production-ready deployment

The selected technology stack minimizes complexity while providing a clear path from hackathon MVP to production deployment.

---

# 2. Technology Stack Overview

| Layer | Selected Technology |
|---------|---------------------|
| Frontend | Next.js 16 |
| UI Library | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui |
| Icons | Lucide React |
| Backend | Next.js Route Handlers + Server Actions |
| Authentication | Better Auth |
| Database | Neon PostgreSQL |
| ORM | Prisma ORM |
| AI | Google Gemini API |
| Image & Video Storage | Cloudinary |
| Maps | Leaflet + OpenStreetMap |
| State Management | Zustand |
| Forms | React Hook Form |
| Validation | Zod |
| Charts | Recharts |
| Notifications | Sonner |
| Monitoring | Sentry |
| Analytics | Vercel Analytics |
| Deployment | Vercel |

---

# 3. Frontend

## Framework

**Next.js 16**

### Why?

- Server Components
- Server Actions
- Built-in Routing
- Excellent performance
- SEO optimization
- Image optimization
- API support
- Easy deployment

## UI Library

**React 19**

Why:

- Reusable components
- Mature ecosystem
- High performance

## Language

**TypeScript**

Why:

- Type safety
- Better IntelliSense
- Easier maintenance

---

# 4. UI & Styling

## Tailwind CSS v4

Why:

- Mobile-first
- Utility-first
- Fast development
- Easy customization

## shadcn/ui

Why:

- Accessible components
- Production-ready
- Highly customizable

## Lucide React

Used for icons across dashboards and workflows.

---

# 5. Backend

## Next.js Route Handlers + Server Actions

Why:

- Unified frontend/backend
- Less boilerplate
- Shared TypeScript types
- Lower infrastructure cost

---

# 6. Authentication

## Better Auth

Supports:

- Phone OTP
- Email OTP
- Password Login
- Google Login

Why:

- Modern authentication
- Secure sessions
- Role-based access
- Excellent Next.js integration

Roles:

- Farmer
- Hotel
- Admin

---

# 7. Database

## Neon PostgreSQL

Why:

- Serverless PostgreSQL
- Automatic scaling
- Branching
- Excellent free tier

## Prisma ORM

Why:

- Type-safe queries
- Easy migrations
- Excellent developer experience

---

# 8. AI Stack

## Google Gemini API

Used for:

- Price Trend Agent
- Quality Verification
- Farmer Assistant
- Produce Description Generation

---

# 9. Storage

## Cloudinary

Stores:

- Produce images
- Produce videos
- Profile photos
- Documents

---

# 10. Maps

Leaflet + OpenStreetMap

Used for:

- Collection points
- Truck routes
- Farmer locations
- Route optimization

---

# 11. Forms

React Hook Form + Zod

Provides:

- Fast forms
- Validation
- Better error handling

---

# 12. State Management

Zustand

Stores:

- User session
- Dashboard state
- Filters
- Notifications

---

# 13. Charts

Recharts

Used for:

- Revenue
- Trust Score
- Price Trends
- Analytics

---

# 14. Notifications

Sonner

Future:

- Firebase Cloud Messaging
- SMS Gateway

---

# 15. Folder Structure

```text
app/
components/
lib/
actions/
hooks/
prisma/
types/
public/
styles/
```

---

# 16. Core Database Tables

- Users
- Farmers
- Hotels
- Listings
- Produce
- Bids
- Orders
- Payments
- TrustScores
- QualityChecks
- Routes
- CollectionPoints
- Notifications
- Reviews
- WeatherAlerts
- AuditLogs

---

# 17. External APIs

Current:

- Google Gemini API
- Cloudinary API
- OpenWeather API
- OpenStreetMap

Future:

- Agmarknet API
- Payment Gateway
- SMS Gateway

---

# 18. Deployment

Frontend: Vercel

Backend: Vercel Serverless Functions

Database: Neon PostgreSQL

Storage: Cloudinary

Monitoring: Sentry

Analytics: Vercel Analytics

---

# 19. Performance Strategy

- Server Components
- Lazy Loading
- Code Splitting
- Image Optimization
- Pagination
- CDN

---

# 20. Security

- HTTPS
- Secure Cookies
- RBAC
- CSRF Protection
- XSS Protection
- SQL Injection Protection
- Rate Limiting
- Zod Validation

---

# 21. Testing

- Vitest
- React Testing Library
- Playwright

---

# 22. Development Tools

- pnpm
- ESLint
- Prettier
- Husky
- Conventional Commits

---

# 23. Scalability

Supports:

- Multi-state expansion
- AI scaling
- Multi-language UI
- Government integrations
- Additional buyer categories

---

# 24. Final Technology Summary

| Category | Technology |
|----------|------------|
| Frontend | Next.js 16 + React 19 |
| Backend | Next.js Route Handlers + Server Actions |
| Authentication | Better Auth |
| Database | Neon PostgreSQL |
| ORM | Prisma |
| Styling | Tailwind CSS v4 |
| UI | shadcn/ui |
| AI | Google Gemini API |
| Storage | Cloudinary |
| Maps | Leaflet + OpenStreetMap |
| State | Zustand |
| Forms | React Hook Form + Zod |
| Charts | Recharts |
| Notifications | Sonner |
| Deployment | Vercel |

---

# 25. Conclusion

This technology stack provides a scalable, AI-ready foundation for KhetConnect while minimizing infrastructure complexity and supporting rapid MVP development with a clear path to production.

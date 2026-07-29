# Hom Nath Sharma — Portfolio

Premium Next.js 15 portfolio for AI marketing and South Korea study abroad consulting.

## Quick start

1. Copy `.env.example` to `.env` and set a PostgreSQL connection string.
2. Install packages: `npm install`
3. Generate the Prisma client: `npm run db:generate`
4. Apply schema: `npx prisma db push`
5. Seed example content: `npm run db:seed`
6. Start development: `npm run dev`

## Architecture

- `app/`: App Router pages, metadata, sitemap, API routes
- `components/`: reusable motion-aware UI and accessible forms
- `prisma/`: PostgreSQL data model and development seed
- `lib/`: shared utilities and site configuration

## Production checklist

Set `DATABASE_URL`, `NEXT_PUBLIC_SITE_URL`, and `EMAIL_FROM` in Vercel. Connect the route handlers to Prisma plus your preferred transactional email provider (Resend is a good fit). Add rate limiting (Upstash Redis/Vercel WAF) before accepting public traffic. Auth.js can be added using the existing `User` model.

The project ships with server-side Zod validation, secure baseline headers, canonical metadata, JSON-LD Person schema, sitemap, robots file, responsive UI, and optimized Next fonts.

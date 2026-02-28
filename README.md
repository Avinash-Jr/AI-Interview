## AI Interview Platform

A minimal **Next.js + TypeScript + Tailwind** starter for an AI-powered interview practice platform. It is ready to be connected to an Indian payment gateway (for example Razorpay) but does not hard-code any specific provider.

### Features

- **Modern UI** with Tailwind and App Router (`src/app`)
- **Landing page** (`/`) describing AI mock interviews
- **Pricing page** (`/pricing`) that can be wired to any payment gateway
- **Demo page** (`/demo`) to try a free behavioral question
- **Mock interview flow** (`/interview`) showing a simple AI-style back-and-forth
- **Live interview room** (`/live-interview`) with local camera preview + chat simulation
- **Session history** (`/sessions`) for signed-in users
- **Session API** (`/api/sessions`) with authenticated POST/GET for user-scoped sessions in Prisma + PostgreSQL

### Getting started

1. Install dependencies:

```bash
npm install
```

2. Copy the example env file and fill your app and database settings:

```bash
cp .env.local.example .env.local
```

Set:

- `NEXT_PUBLIC_APP_URL` â€” usually `http://localhost:3000` for local dev
- `DATABASE_URL` â€” PostgreSQL connection string (for example `postgresql://postgres:postgres@localhost:5432/ai_interview?schema=public`)

- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` - required for auth-protected routes

3. Set up the database schema with Prisma:

```bash
npx prisma migrate dev
```

4. Run the dev server:

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

### Notes

- The `/interview` page currently uses a simple in-browser "AI" simulation. To go live, connect it to your preferred AI provider via an API route.
- `/api/sessions` is protected and stores sessions per authenticated user.
- Gate premium access (for example after payment) by adding your payment verification check before creating sessions.


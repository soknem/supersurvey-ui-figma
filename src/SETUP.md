# Super Survey - Next.js Setup Guide

This is a pure Next.js 14 application using the App Router.

## Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

## Getting Started

### 1. Install Dependencies

\`\`\`bash
npm install
# or
yarn install
# or
pnpm install
\`\`\`

### 2. Run Development Server

\`\`\`bash
npm run dev
# or
yarn dev
# or
pnpm dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Project Structure

\`\`\`
super-survey/
├── app/                      # Next.js App Router
│   ├── (auth)/              # Auth route group
│   │   ├── login/
│   │   ├── register/
│   │   └── layout.tsx
│   ├── (dashboard)/         # Dashboard route group
│   │   ├── dashboard/
│   │   ├── surveys/
│   │   ├── settings/
│   │   └── layout.tsx
│   ├── s/[surveyId]/        # Public survey routes
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Landing page
│   └── globals.css          # Global styles
├── components/              # Reusable components
│   ├── ui/                  # UI components
│   ├── survey-builder/      # Survey builder components
│   ├── survey-response/     # Survey response components
│   └── ...
├── next.config.js           # Next.js configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies
\`\`\`

## Key Features

- ✅ Next.js 14 App Router
- ✅ TypeScript
- ✅ Tailwind CSS
- ✅ Route Groups for organized routing
- ✅ Server and Client Components
- ✅ Dynamic Routes with params
- ✅ Loading and Error states
- ✅ Metadata API for SEO

## Route Groups

### (auth) - Authentication Routes
- `/login` - Login page
- `/register` - Registration page
- `/reset-password` - Password reset
- `/verify-email` - Email verification

### (dashboard) - Protected Dashboard Routes
- `/dashboard` - Main dashboard
- `/surveys` - Survey management
- `/surveys/new` - Create new survey
- `/surveys/[id]/edit` - Edit survey
- `/surveys/[id]/preview` - Preview survey
- `/surveys/[id]/analytics` - Survey analytics
- `/surveys/[id]/responses` - View responses
- `/surveys/[id]/share` - Share survey
- `/templates` - Survey templates
- `/integrations` - Integrations
- `/settings` - User settings
- `/help` - Help center

### Public Routes
- `/` - Landing page
- `/s/[surveyId]` - Public survey page
- `/s/[surveyId]/thank-you` - Thank you page

## Environment Variables

Create a `.env.local` file in the root directory:

\`\`\`env
# Add your environment variables here
NEXT_PUBLIC_API_URL=http://localhost:3000/api
\`\`\`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Other Platforms

Build the production bundle:

\`\`\`bash
npm run build
\`\`\`

The output will be in the `.next` folder.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript](https://www.typescriptlang.org/docs)

## Differences from Magic Patterns Version

This is a pure Next.js implementation. Key changes:

1. ❌ Removed `App.tsx` and `index.tsx` (React Router)
2. ❌ Removed `next/link.tsx` and `next/navigation.tsx` shims
3. ✅ Uses native Next.js Link and navigation
4. ✅ Uses Next.js App Router for routing
5. ✅ Server Components by default
6. ✅ Built-in image optimization
7. ✅ API routes support (add to `app/api/`)

## Adding API Routes

Create API routes in `app/api/`:

\`\`\`typescript
// app/api/surveys/route.ts
export async function GET() {
  return Response.json({ surveys: [] })
}
\`\`\`

## Database Integration

To add a database:

1. Install Prisma: `npm install prisma @prisma/client`
2. Initialize: `npx prisma init`
3. Define schema in `prisma/schema.prisma`
4. Run migrations: `npx prisma migrate dev`

## Authentication

To add authentication:

1. Install NextAuth: `npm install next-auth`
2. Create `app/api/auth/[...nextauth]/route.ts`
3. Configure providers and callbacks

## Support

For issues or questions, please refer to the documentation or create an issue in the repository.

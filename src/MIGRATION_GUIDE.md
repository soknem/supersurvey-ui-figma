# Migration Guide: Magic Patterns to Next.js

This guide explains how to migrate this project from Magic Patterns to a local Next.js setup.

## What Changed

### Files Removed (Magic Patterns specific)
- ❌ `App.tsx` - React Router setup
- ❌ `index.tsx` - React DOM render entry point
- ❌ `next/link.tsx` - Link compatibility shim
- ❌ `next/navigation.tsx` - Navigation compatibility shim
- ❌ `components/RouterLink.tsx` - Router link wrapper
- ❌ `components/AppRouter.tsx` - Router helper

### Files Added (Next.js specific)
- ✅ `next.config.js` - Next.js configuration
- ✅ `package.json` - Dependencies and scripts
- ✅ `postcss.config.js` - PostCSS configuration
- ✅ `.gitignore` - Git ignore rules
- ✅ `.eslintrc.json` - ESLint configuration
- ✅ `SETUP.md` - Setup instructions
- ✅ `MIGRATION_GUIDE.md` - This file

### Files Updated
- 📝 `tsconfig.json` - Updated for Next.js
- 📝 `app/layout.tsx` - Added proper Next.js metadata
- 📝 `app/(dashboard)/settings/page.tsx` - Uses native Next.js redirect

## Step-by-Step Migration

### 1. Export from Magic Patterns

1. Click the "Export" button in Magic Patterns
2. Download the ZIP file
3. Extract to your local machine

### 2. Clean Up (if needed)

If you exported before these changes, manually remove:
\`\`\`bash
rm App.tsx index.tsx
rm -rf next/
rm components/RouterLink.tsx components/AppRouter.tsx
\`\`\`

### 3. Install Dependencies

\`\`\`bash
npm install
\`\`\`

This will install:
- `next` - Next.js framework
- `react` & `react-dom` - React libraries
- `typescript` - TypeScript compiler
- `tailwindcss` - CSS framework
- `lucide-react` - Icon library
- `recharts` - Chart library
- ESLint and other dev tools

### 4. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Visit http://localhost:3000

### 5. Verify Everything Works

Check these routes:
- ✅ `/` - Landing page
- ✅ `/login` - Login page
- ✅ `/register` - Registration page
- ✅ `/dashboard` - Dashboard
- ✅ `/surveys` - Surveys list
- ✅ `/surveys/new` - Create survey
- ✅ `/templates` - Templates
- ✅ `/settings/account` - Settings

## Key Differences

### Routing

**Magic Patterns (React Router):**
\`\`\`tsx
import { useRouter } from 'next/navigation' // Shim
const router = useRouter()
router.push('/dashboard')
\`\`\`

**Next.js (Native):**
\`\`\`tsx
import { useRouter } from 'next/navigation' // Real Next.js
const router = useRouter()
router.push('/dashboard')
\`\`\`

The API is the same! The shim was designed to match Next.js.

### Links

**Magic Patterns:**
\`\`\`tsx
import Link from 'next/link' // Shim wrapping React Router
<Link href="/dashboard">Dashboard</Link>
\`\`\`

**Next.js:**
\`\`\`tsx
import Link from 'next/link' // Real Next.js Link
<Link href="/dashboard">Dashboard</Link>
\`\`\`

Again, the API is identical!

### Server vs Client Components

**Next.js App Router uses Server Components by default.**

If a component needs client-side interactivity, add `'use client'`:

\`\`\`tsx
'use client'

import { useState } from 'react'

export function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}
\`\`\`

**When to use 'use client':**
- ✅ useState, useEffect, useContext
- ✅ Event handlers (onClick, onChange, etc.)
- ✅ Browser APIs (localStorage, window, etc.)
- ✅ Custom hooks

**Server Components (default):**
- ✅ Fetch data directly
- ✅ Access backend resources
- ✅ Keep sensitive data on server
- ✅ Reduce client bundle size

### Data Fetching

**Server Component (recommended):**
\`\`\`tsx
// app/surveys/page.tsx
async function SurveysPage() {
  const surveys = await fetch('https://api.example.com/surveys')
  return <div>{/* render surveys */}</div>
}
\`\`\`

**Client Component:**
\`\`\`tsx
'use client'

import { useEffect, useState } from 'react'

export function SurveysList() {
  const [surveys, setSurveys] = useState([])
  
  useEffect(() => {
    fetch('/api/surveys')
      .then(res => res.json())
      .then(setSurveys)
  }, [])
  
  return <div>{/* render surveys */}</div>
}
\`\`\`

## Adding Backend Features

### 1. API Routes

Create `app/api/surveys/route.ts`:

\`\`\`typescript
import { NextResponse } from 'next/server'

export async function GET() {
  // Fetch from database
  const surveys = await db.survey.findMany()
  return NextResponse.json(surveys)
}

export async function POST(request: Request) {
  const body = await request.json()
  const survey = await db.survey.create({ data: body })
  return NextResponse.json(survey)
}
\`\`\`

### 2. Database with Prisma

\`\`\`bash
npm install prisma @prisma/client
npx prisma init
\`\`\`

Edit `prisma/schema.prisma`:

\`\`\`prisma
model Survey {
  id          String   @id @default(cuid())
  title       String
  description String?
  status      String   @default("draft")
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  questions   Question[]
}

model Question {
  id       String @id @default(cuid())
  surveyId String
  survey   Survey @relation(fields: [surveyId], references: [id])
  type     String
  text     String
  required Boolean @default(false)
  order    Int
}
\`\`\`

Run migration:
\`\`\`bash
npx prisma migrate dev --name init
\`\`\`

### 3. Authentication with NextAuth

\`\`\`bash
npm install next-auth
\`\`\`

Create `app/api/auth/[...nextauth]/route.ts`:

\`\`\`typescript
import NextAuth from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  pages: {
    signIn: '/login',
  },
})

export { handler as GET, handler as POST }
\`\`\`

## Environment Variables

Create `.env.local`:

\`\`\`env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/supersurvey"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# OAuth (if using)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# API Keys
NEXT_PUBLIC_API_URL="http://localhost:3000/api"
\`\`\`

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables
5. Deploy!

### Self-Hosted

\`\`\`bash
npm run build
npm start
\`\`\`

Or use Docker:

\`\`\`dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

## Troubleshooting

### "Module not found" errors

Make sure all dependencies are installed:
\`\`\`bash
rm -rf node_modules package-lock.json
npm install
\`\`\`

### TypeScript errors

Regenerate types:
\`\`\`bash
npx next build
\`\`\`

### Hydration errors

Check for:
- Server/client mismatch (e.g., `new Date()` on server)
- Missing `'use client'` directives
- Invalid HTML nesting

### Port already in use

Change port:
\`\`\`bash
PORT=3001 npm run dev
\`\`\`

## Performance Optimization

### 1. Image Optimization

Use Next.js Image component:

\`\`\`tsx
import Image from 'next/image'

<Image 
  src="/hero.png" 
  alt="Hero" 
  width={800} 
  height={600}
  priority // for above-fold images
/>
\`\`\`

### 2. Font Optimization

Already configured with `next/font/google`:

\`\`\`tsx
import { Inter, Roboto } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })
const roboto = Roboto({ weight: ['400', '700'], subsets: ['latin'] })
\`\`\`

### 3. Code Splitting

Lazy load components:

\`\`\`tsx
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
  ssr: false, // disable server-side rendering if needed
})
\`\`\`

### 4. Caching

Use Next.js caching:

\`\`\`tsx
// Revalidate every hour
export const revalidate = 3600

async function getData() {
  const res = await fetch('https://api.example.com/data', {
    next: { revalidate: 3600 }
  })
  return res.json()
}
\`\`\`

## Next Steps

1. ✅ Set up database (Prisma + PostgreSQL)
2. ✅ Add authentication (NextAuth.js)
3. ✅ Create API routes for surveys
4. ✅ Add form validation (Zod or Yup)
5. ✅ Set up email service (Resend or SendGrid)
6. ✅ Add analytics (Vercel Analytics or Google Analytics)
7. ✅ Configure monitoring (Sentry)
8. ✅ Set up CI/CD pipeline
9. ✅ Write tests (Jest + React Testing Library)
10. ✅ Deploy to production

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js Learn Course](https://nextjs.org/learn)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [Vercel Deployment](https://vercel.com/docs)

## Support

If you encounter issues during migration:

1. Check the [Next.js GitHub Discussions](https://github.com/vercel/next.js/discussions)
2. Review the [Next.js Examples](https://github.com/vercel/next.js/tree/canary/examples)
3. Ask in the [Next.js Discord](https://nextjs.org/discord)

Good luck with your migration! 🚀

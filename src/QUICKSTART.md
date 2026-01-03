# Quick Start Guide

Get Super Survey running locally in 5 minutes!

## Prerequisites

- Node.js 18.17 or later ([Download](https://nodejs.org/))
- A code editor (VS Code recommended)

## Installation

### 1. Clone or Download

If you exported from Magic Patterns, you already have the files. Otherwise:

\`\`\`bash
git clone <your-repo-url>
cd super-survey
\`\`\`

### 2. Install Dependencies

\`\`\`bash
npm install
\`\`\`

This installs all required packages (~2-3 minutes).

### 3. Start Development Server

\`\`\`bash
npm run dev
\`\`\`

### 4. Open in Browser

Visit **http://localhost:3000**

You should see the Super Survey landing page! 🎉

## What's Working

✅ **Landing Page** - Marketing site at `/`  
✅ **Authentication Pages** - Login, register, password reset  
✅ **Dashboard** - Main dashboard with stats  
✅ **Survey Management** - Create, edit, preview surveys  
✅ **Templates** - Pre-built survey templates  
✅ **Analytics** - Response charts and metrics  
✅ **Settings** - User account settings  
✅ **Public Surveys** - Shareable survey links  

## What's NOT Working (Yet)

❌ **Database** - No real data persistence  
❌ **Authentication** - No actual login/logout  
❌ **API** - No backend endpoints  
❌ **Email** - No email sending  

These use **mock data** for now. See below to add real functionality.

## Project Structure

\`\`\`
super-survey/
├── app/                    # Pages and routes
│   ├── (auth)/            # Login, register, etc.
│   ├── (dashboard)/       # Protected dashboard pages
│   ├── s/[surveyId]/      # Public survey pages
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/            # Reusable components
│   ├── ui/               # UI primitives (Button, Input, etc.)
│   ├── survey-builder/   # Survey creation components
│   └── ...
├── next.config.js        # Next.js config
├── tailwind.config.js    # Tailwind CSS config
└── package.json          # Dependencies
\`\`\`

## Common Commands

\`\`\`bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
\`\`\`

## Adding Real Functionality

### 1. Add Database (5 minutes)

\`\`\`bash
npm install prisma @prisma/client
npx prisma init
\`\`\`

Edit `prisma/schema.prisma`:

\`\`\`prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model Survey {
  id          String   @id @default(cuid())
  title       String
  description String?
  status      String   @default("draft")
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
\`\`\`

Create `.env.local`:

\`\`\`env
DATABASE_URL="postgresql://user:password@localhost:5432/supersurvey"
\`\`\`

Run migration:

\`\`\`bash
npx prisma migrate dev --name init
npx prisma generate
\`\`\`

### 2. Add Authentication (10 minutes)

\`\`\`bash
npm install next-auth
\`\`\`

Create `app/api/auth/[...nextauth]/route.ts`:

\`\`\`typescript
import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Add your authentication logic here
        const user = { id: '1', name: 'John Doe', email: credentials?.email }
        return user
      }
    })
  ],
  pages: {
    signIn: '/login',
  },
})

export { handler as GET, handler as POST }
\`\`\`

Add to `.env.local`:

\`\`\`env
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
\`\`\`

### 3. Add API Routes (5 minutes)

Create `app/api/surveys/route.ts`:

\`\`\`typescript
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const surveys = await prisma.survey.findMany()
  return NextResponse.json(surveys)
}

export async function POST(request: Request) {
  const body = await request.json()
  const survey = await prisma.survey.create({ data: body })
  return NextResponse.json(survey)
}
\`\`\`

Create `lib/prisma.ts`:

\`\`\`typescript
import { PrismaClient } from '@prisma/client'

const globalForPrisma = global as unknown as { prisma: PrismaClient }

export const prisma = globalForPrisma.prisma || new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
\`\`\`

## Deployment

### Deploy to Vercel (Easiest)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"

Done! Your app is live in ~2 minutes.

### Deploy Elsewhere

Build for production:

\`\`\`bash
npm run build
\`\`\`

Start production server:

\`\`\`bash
npm start
\`\`\`

Or use Docker, AWS, Google Cloud, etc.

## Troubleshooting

### Port 3000 already in use

\`\`\`bash
PORT=3001 npm run dev
\`\`\`

### Module not found errors

\`\`\`bash
rm -rf node_modules package-lock.json
npm install
\`\`\`

### TypeScript errors

\`\`\`bash
npm run build
\`\`\`

This will show all type errors.

### Can't connect to database

Make sure:
- PostgreSQL is running
- DATABASE_URL is correct in `.env.local`
- You ran `npx prisma migrate dev`

## Next Steps

1. ✅ Customize the design (edit `app/globals.css`)
2. ✅ Add your logo (replace in `app/page.tsx`)
3. ✅ Set up database (see above)
4. ✅ Add authentication (see above)
5. ✅ Create API routes (see above)
6. ✅ Deploy to Vercel
7. ✅ Add custom domain
8. ✅ Set up analytics
9. ✅ Configure email service
10. ✅ Launch! 🚀

## Getting Help

- 📖 [Next.js Docs](https://nextjs.org/docs)
- 💬 [Next.js Discord](https://nextjs.org/discord)
- 🐛 [GitHub Issues](https://github.com/vercel/next.js/issues)
- 📺 [Next.js YouTube](https://www.youtube.com/c/VercelHQ)

## Resources

- [Next.js Learn Course](https://nextjs.org/learn) - Interactive tutorial
- [Next.js Examples](https://github.com/vercel/next.js/tree/canary/examples) - Code examples
- [Prisma Quickstart](https://www.prisma.io/docs/getting-started/quickstart) - Database setup
- [NextAuth.js Guide](https://next-auth.js.org/getting-started/example) - Auth setup

---

**Need help?** Check `SETUP.md` and `MIGRATION_GUIDE.md` for detailed instructions.

Happy coding! 🎉

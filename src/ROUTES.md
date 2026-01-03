# Route Reference for Developers

## File Structure

\`\`\`
app/
├── (auth)/
│   ├── login/page.tsx
│   ├── register/page.tsx
│   ├── verify-email/page.tsx
│   └── reset-password/page.tsx
├── (dashboard)/
│   ├── layout.tsx (sidebar + header)
│   ├── dashboard/page.tsx
│   ├── surveys/
│   │   ├── page.tsx (list)
│   │   ├── new/page.tsx
│   │   ├── [id]/
│   │   │   ├── edit/page.tsx
│   │   │   ├── preview/page.tsx
│   │   │   ├── share/page.tsx
│   │   │   ├── analytics/page.tsx
│   │   │   └── responses/
│   │   │       ├── page.tsx
│   │   │       └── [responseId]/page.tsx
│   │   ├── import/page.tsx
│   │   └── export/page.tsx
│   ├── templates/
│   │   ├── page.tsx
│   │   └── [id]/preview/page.tsx
│   ├── analytics/page.tsx
│   ├── integrations/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   ├── notifications/page.tsx
│   ├── settings/
│   │   ├── page.tsx
│   │   ├── account/page.tsx
│   │   ├── notifications/page.tsx
│   │   └── billing/page.tsx
│   ├── help/page.tsx
│   ├── admin/
│   │   ├── users/
│   │   │   ├── page.tsx
│   │   │   └── [id]/page.tsx
│   │   └── settings/page.tsx
│   └── styleguide/page.tsx
├── s/
│   └── [surveyId]/
│       ├── page.tsx
│       └── thank-you/page.tsx
├── page.tsx (landing)
├── layout.tsx (root)
├── error.tsx
├── not-found.tsx
└── loading.tsx
\`\`\`

## Route Parameters

### Survey Routes
- `[id]` - Survey UUID or slug
- `[surveyId]` - Public survey identifier (may be different from internal ID)
- `[responseId]` - Response UUID

### Dynamic Content
- `[category]` - Help category slug
- `[article]` - Help article slug

## Protected Routes

All routes under `(dashboard)` require authentication.

### Middleware Check (Recommended Implementation)
\`\`\`typescript
// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth-token')
  
  // Redirect to login if accessing dashboard without token
  if (!token && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  
  // Redirect to dashboard if accessing auth pages with token
  if (token && (
    request.nextUrl.pathname.startsWith('/login') || 
    request.nextUrl.pathname.startsWith('/register')
  )) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }
}

export const config = {
  matcher: ['/dashboard/:path*', '/login', '/register'],
}
\`\`\`

## Route Permissions

### Admin Routes
- `/admin/*` - Requires admin role

### Survey Owner Routes
- `/surveys/[id]/edit` - Requires survey ownership or editor role
- `/surveys/[id]/settings` - Requires survey ownership

### Public Routes
- `/s/[surveyId]` - Public access (may require password/token)

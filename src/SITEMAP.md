# Super Survey - Complete Sitemap

## Public Routes

### Landing & Marketing
- `/` - Landing page with hero, features, pricing
- `/about` - About the company (Placeholder)
- `/pricing` - Detailed pricing information (Placeholder)
- `/contact` - Contact form (Placeholder)

### Authentication
- `/login` - User login
- `/register` - New user registration
- `/verify-email` - Email verification page
- `/reset-password` - Password reset flow
- `/forgot-password` - Request password reset (Placeholder)

### Public Survey Taking
- `/s/[surveyId]` - Take a survey (public)
- `/s/[surveyId]/thank-you` - Survey completion page

## Protected Routes (Dashboard)

### Main Dashboard
- `/dashboard` - Main dashboard overview
  * Quick stats
  * Recent surveys
  * Recent activity
  * Quick actions

### Survey Management
- `/surveys` - All surveys list (grid/list view)
- `/surveys/new` - Create new survey wizard
- `/surveys/[id]/edit` - Survey builder/editor
  * Questions tab
  * Responses tab
  * Settings tab
- `/surveys/[id]/preview` - Preview survey (all devices)
- `/surveys/[id]/share` - Share & distribution options
- `/surveys/[id]/analytics` - Detailed analytics
- `/surveys/[id]/responses` - All responses list
- `/surveys/[id]/responses/[responseId]` - Individual response detail
- `/surveys/import` - Import survey wizard
- `/surveys/export` - Export survey options

### Templates
- `/templates` - Template gallery
- `/templates/[id]/preview` - Template preview

### Analytics
- `/analytics` - Analytics overview (all surveys)

### Integrations
- `/integrations` - Integration marketplace
- `/integrations/[id]` - Integration setup/config

### Notifications
- `/notifications` - Notification center

### Settings
- `/settings` - User profile settings
- `/settings/account` - Account settings
- `/settings/notifications` - Notification preferences
- `/settings/billing` - Billing & subscription

### Help
- `/help` - Help center
- `/help/[category]` - Help category (Placeholder)
- `/help/[category]/[article]` - Help article (Placeholder)

### Admin (Role-based)
- `/admin/users` - User management
- `/admin/users/[id]` - User detail/edit
- `/admin/settings` - System settings (Placeholder)

### Developer Tools
- `/styleguide` - Component library & design system

## API Routes (Future)

- `/api/surveys` - Survey CRUD
- `/api/responses` - Response collection
- `/api/analytics` - Analytics data
- `/api/webhooks` - Webhook management
- `/api/integrations` - Integration endpoints

## Route Patterns

### Dynamic Routes
- `[id]` - Survey ID
- `[surveyId]` - Public survey ID
- `[responseId]` - Response ID
- `[category]` - Help category slug
- `[article]` - Help article slug

### Route Groups
- `(auth)` - Authentication pages (shared layout)
- `(dashboard)` - Protected dashboard pages (sidebar layout)
- `(public)` - Public pages (minimal layout)

## Navigation Structure

### Main Navigation (Sidebar)
1. Dashboard
2. My Surveys
3. Templates
4. Responses
5. Analytics
6. Integrations
7. Notifications
8. Settings
9. Help
10. Admin (conditional)

### User Menu (Header)
- Profile
- Settings
- Help Center
- Sign Out

### Footer Links
- Features
- Pricing
- Templates
- Documentation
- API Docs
- Blog
- About
- Careers
- Contact
- Privacy Policy
- Terms of Service

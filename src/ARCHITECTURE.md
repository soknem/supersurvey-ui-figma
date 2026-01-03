# Technical Architecture

## Overview
Super Survey is built as a modern single-page application (SPA) using Next.js with Server Side Rendering (SSR) capabilities. It follows a modular component-based architecture.

## Frontend Stack
- **Next.js 14**: App Router for routing and layouts.
- **React 18**: UI library for component composition.
- **TypeScript**: Static typing for reliability.
- **Tailwind CSS**: Utility-first styling.
- **Lucide React**: Icon system.

## Directory Structure

### `app/`
Contains the application routes and pages.
- `(auth)`: Route group for authentication pages (Login, Register).
- `(dashboard)`: Route group for the authenticated admin interface.
- `s/[surveyId]`: Dynamic route for public survey taking.
- `api/`: API route handlers (mocked for this implementation).

### `components/`
Reusable UI components organized by domain.
- `ui/`: Atomic design components (Button, Input, Card).
- `survey-builder/`: Components specific to the survey editor.
- `survey-response/`: Components for the respondent view.
- `dashboard/`: Widgets and layout components for the dashboard.

## Data Flow
1. **State Management**: React Context and local state (useState/useReducer) are used for managing UI state.
2. **Form Handling**: Controlled components with validation logic.
3. **Mock Data**: The application currently uses mock data services to simulate backend interactions.

## Design System
The application uses a consistent design system defined in `tailwind.config.js` and `globals.css`.
- **Primary Color**: `#00a368`
- **Radius**: `0.5rem` for cards and inputs.
- **Typography**: Inter font family.

## Security Considerations
- **Authentication**: Placeholder for JWT/Session-based auth.
- **Input Validation**: Client-side validation for all forms.
- **Access Control**: Role-based access control (RBAC) structure in place.

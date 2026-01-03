# Development Guide

This guide covers how to set up the Super Survey project for local development.

## Prerequisites

- **Node.js**: Version 18.17 or later
- **Package Manager**: npm (v9+) or yarn
- **Git**: For version control
- **Code Editor**: VS Code (recommended)

## Getting Started

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/your-org/super-survey.git
   cd super-survey
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Setup Environment Variables**
   Copy the example environment file:
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`
   *Note: For UI development, mock data is used, so database connection strings are optional.*

4. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

5. **Open the application**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev`: Starts the development server with hot reloading.
- `npm run build`: Builds the application for production.
- `npm start`: Starts the production server (requires build first).
- `npm run lint`: Runs ESLint to check for code quality issues.
- `npm run format`: Formats code using Prettier (if configured).

## Project Structure

The project follows the Next.js App Router structure:

- `app/`: Contains all routes and pages.
  - `(auth)/`: Authentication routes (login, register).
  - `(dashboard)/`: Protected application routes.
  - `s/`: Public survey response routes.
  - `api/`: API route handlers.
- `components/`: Reusable React components.
  - `ui/`: Base design system components (buttons, inputs, etc.).
  - `survey-builder/`: Components specific to the survey editor.
  - `survey-response/`: Components for the respondent view.
- `lib/`: Utility functions and shared logic.
- `types/`: TypeScript type definitions.
- `public/`: Static assets (images, fonts).

## Development Workflow

1. **Create a Branch**: Always work on a feature branch (`feature/my-feature`) or fix branch (`fix/bug-name`).
2. **Component Development**:
   - Create new UI components in `components/ui/` if they are generic.
   - Use Tailwind CSS for styling.
   - Ensure components are accessible (ARIA attributes).
3. **Testing**:
   - Verify changes in the browser.
   - Check console for errors.
   - Ensure responsiveness on mobile views.

## VS Code Extensions

Recommended extensions for the best development experience:

- **ESLint**: Real-time linting.
- **Prettier**: Code formatting.
- **Tailwind CSS IntelliSense**: Autocomplete for Tailwind classes.
- **Pretty TypeScript Errors**: Makes TS errors readable.

## Common Issues & Troubleshooting

**Issue: Styles not applying**
- Check `tailwind.config.js` content paths.
- Ensure you are using valid Tailwind classes.

**Issue: Hydration errors**
- Ensure your HTML structure is valid (e.g., no `div` inside `p`).
- Check for browser-extension interference.

**Issue: Module not found**
- Run `npm install` to ensure all dependencies are present.
- Check import paths (use `@/` alias for root).

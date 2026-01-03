# Contributing to Super Survey

We love your input! We want to make contributing to Super Survey as easy and transparent as possible, whether it's:

- Reporting a bug
- Discussing the current state of the code
- Submitting a fix
- Proposing new features
- Becoming a maintainer

## Development Process

We use GitHub to host code, to track issues and feature requests, and to accept pull requests.

1. Fork the repo and create your branch from `main`.
2. If you've added code that should be tested, add tests.
3. If you've changed APIs, update the documentation.
4. Ensure the test suite passes.
5. Make sure your code lints.
6. Issue that pull request!

## Pull Request Guidelines

- **Title**: Use a clear and descriptive title.
- **Description**: Describe what your PR does. Link to any relevant issues.
- **Screenshots**: For UI changes, please include screenshots or GIFs.
- **Size**: Keep PRs small and focused on a single task.

## Coding Standards

### TypeScript
- Use **TypeScript** for all new files.
- Avoid `any` types; define interfaces or types for props and state.
- Use functional components with hooks.

### Styling
- Use **Tailwind CSS** for styling.
- Avoid inline styles.
- Follow the design system colors (Primary: `#00a368`).
- Ensure responsive design (mobile-first).

### Components
- Place reusable components in `components/ui`.
- Use named exports: `export function MyComponent() {}`.
- Keep components small and focused.

### Accessibility
- Use semantic HTML elements (`<button>`, `<nav>`, `<main>`).
- Include `alt` text for images.
- Ensure keyboard navigability.

## Commit Messages

We follow a rough convention for commit messages:

- `feat: ...` for new features
- `fix: ...` for bug fixes
- `docs: ...` for documentation changes
- `style: ...` for formatting changes
- `refactor: ...` for code refactoring
- `test: ...` for adding tests
- `chore: ...` for maintenance tasks

Example:
`feat: add matrix question type to survey builder`

## License

By contributing, you agree that your contributions will be licensed under its MIT License.

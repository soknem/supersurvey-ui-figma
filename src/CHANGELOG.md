# Changelog

All notable changes to this project will be documented in this file.

## [1.0.0] - 2023-10-27

### Added
- **Authentication System**: Login, Register, Email Verification, Password Reset pages.
- **Dashboard**: Main overview with stats, recent activity, and quick actions.
- **Survey Builder**:
  - Drag-and-drop interface.
  - 6 Question Types: Single Choice, Multi Choice, Text, Rating, Matrix, NPS.
  - Logic Builder: Visual interface for branching logic.
  - Validation Builder: Custom constraints for inputs.
  - Preview Mode: Device simulation (Mobile, Tablet, Desktop).
- **Response Collection**:
  - Public survey pages (`/s/[id]`).
  - Mobile-optimized respondent interface.
  - Real-time progress tracking.
- **Analytics**:
  - Real-time dashboard.
  - Response charts and data tables.
  - NPS score calculation.
- **Survey Management**:
  - Folder organization.
  - Import/Export functionality (JSON, CSV).
  - Templates gallery.
- **Admin Features**:
  - User management table.
  - System settings.
- **Integrations**:
  - Webhook configuration.
  - Integration marketplace UI.
- **Documentation**:
  - Comprehensive README, Deployment, and Development guides.
  - Component library style guide (`/styleguide`).

### Changed
- Updated landing page with conversion-focused design and "How it Works" section.
- Refined global design system with primary color `#00a368`.
- Enhanced sidebar navigation with collapsible sections.

### Fixed
- Standardized error handling across all routes.
- Improved accessibility for form inputs and modals.

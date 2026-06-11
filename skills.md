# Skills Guide

## Available Development Skills

### 1. **Localization/i18n**
- **Files**: `client/src/i18n/` (en.json, hi.json, te.json)
- **Usage**: Multi-language support for English, Hindi, Telugu
- **Component**: `LanguageSelector.jsx`

### 2. **React Components**
- **Location**: `client/src/components/`
- **Framework**: React 18 with Vite
- **Style**: CSS modules in `client/src/styles.css`

### 3. **Express API Server**
- **Location**: `server/index.js`
- **Purpose**: API endpoints and static file serving
- **Deployment**: Via Vercel

### 4. **Shared Utilities**
- **Location**: `shared/puzzles.js`
- **Type**: CommonJS
- **Usage**: Puzzle definitions and validation helpers

### 5. **Testing**
- **Framework**: Vitest
- **Test Files**: `test/` directory
- **Coverage**: Run `npm run coverage`

## Development Workflow

1. **Start Development**: Create feature branch from `dev3-files`
2. **Code Changes**: Make updates in appropriate package
3. **Test**: Run `npm run test`
4. **Commit**: Use descriptive messages
5. **Push**: To feature branch, then create merge request
6. **Deploy**: Merge to `main` branch for Vercel deployment

## Build & Validation Commands

```bash
npm run build      # Build all packages
npm run lint       # Lint code
npm run format:check  # Check formatting
npm run knip       # Check unused files
npm run test       # Run tests
npm run coverage   # Generate coverage report
npm run audit      # Security audit
# Daily Quote Generator

A full-stack application that generates and displays daily inspirational quotes.

## Structure

This is a monorepo containing:

- **Backend**: AWS Lambda function for quote generation API
- **Frontend**: Web interface for displaying quotes

## Getting Started

### Prerequisites
- Node.js (managed via NVM)
- npm

### Installation

```bash
# Install dependencies for both backend and frontend
npm run install:all

# Build both projects
npm run build:all
```

### Development

```bash
# Run backend locally
npm run dev:backend

# Run frontend locally
npm run dev:frontend
```

## Project Structure

```
daily-quote-generator/
├── backend/          # AWS Lambda backend
│   ├── src/         # TypeScript source code
│   ├── dist/        # Compiled JavaScript
│   └── package.json
├── frontend/         # Web frontend
│   ├── src/         # TypeScript source code
│   ├── dist/        # Compiled JavaScript
│   └── package.json
└── package.json     # Root package with scripts
```
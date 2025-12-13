# React Auth App

A modern authentication application built with React, TypeScript, and Tailwind CSS.

## Prerequisites

- **Node.js** 20.19+ or 22.12+ (required for Vite)
- **npm** or **yarn**

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the example environment file and update the API base URL:

```bash
cp .env.example .env
```

Edit `.env` and set your backend API URL:

```env
VITE_API_BASE_URL=http://localhost:3000
```

**Note:** Vite requires the `VITE_` prefix for environment variables to be exposed to the client.

### 3. Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the next available port).

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── shared/      # Shared layouts (AuthLayout, PageLayout, Sidebar)
│   └── ui/          # Base UI components (Button, Input, Card, etc.)
├── contexts/        # React contexts (AuthContext)
├── lib/             # Utilities and configurations
│   ├── axios-config.ts    # API client configuration
│   ├── error-handler.ts  # Error handling utilities
│   └── endpoints.ts      # API endpoints
├── pages/           # Page components
│   ├── home/        # Dashboard page
│   ├── profile/     # User profile page
│   ├── signin/      # Sign in page
│   └── signup/      # Sign up page
└── App.tsx          # Main app component
```



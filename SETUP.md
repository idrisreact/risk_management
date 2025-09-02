# Vite + React + TypeScript Setup

This document explains how this project was set up with Vite, React, and TypeScript.

## Setup Process

### 1. Project Initialization
```bash
npm init -y
```
Created the initial `package.json` with default settings.

### 2. Dependencies Installation

#### Development Dependencies
```bash
npm install --save-dev vite @vitejs/plugin-react typescript @types/react @types/react-dom tailwindcss @tailwindcss/postcss postcss autoprefixer
```

#### Runtime Dependencies
```bash
npm install react react-dom
```

### 3. Configuration Files

#### Vite Configuration (`vite.config.ts`)
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

#### TypeScript Configuration (`tsconfig.json`)
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

#### Node TypeScript Configuration (`tsconfig.node.json`)
```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

#### Tailwind CSS Configuration (`tailwind.config.js`)
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

#### PostCSS Configuration (`postcss.config.js`)
```javascript
export default {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
}
```

### 4. Project Structure
```
my-frontend/
├── index.html          # Entry HTML file
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript config for src
├── tsconfig.node.json  # TypeScript config for build tools
├── vite.config.ts      # Vite configuration
├── tailwind.config.js  # Tailwind CSS configuration
├── postcss.config.js   # PostCSS configuration
└── src/
    ├── main.tsx        # React app entry point
    ├── App.tsx         # Main App component
    └── index.css       # Global styles with Tailwind
```

### 5. Package.json Scripts
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview"
  }
}
```

## Available Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint (requires ESLint setup)

## Key Features

- ⚡️ **Vite** - Fast build tool with HMR
- ⚛️ **React 19** - Latest React with modern features
- 🏷️ **TypeScript** - Type safety and better DX
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 📦 **ES Modules** - Modern module system
- 🔄 **PostCSS** - CSS processing with autoprefixer

## Getting Started

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open your browser to `http://localhost:5173`

3. Edit files in `src/` and see changes instantly with HMR

## Tailwind CSS Setup

The project includes Tailwind CSS with the following setup:

1. **Installation**: Tailwind CSS, PostCSS, and Autoprefixer are installed as dev dependencies
2. **Configuration**: `tailwind.config.js` is set up to scan all HTML and React files
3. **CSS Reset**: `src/index.css` includes Tailwind's base, components, and utilities
4. **Example Usage**: The App component demonstrates Tailwind classes for styling

### Using Tailwind Classes

```tsx
// Example with utility classes
<button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
  Click me
</button>
```

## Next Steps

Consider adding:
- ESLint for code linting
- Prettier for code formatting
- Testing framework (Vitest, Jest)
- State management (Redux, Zustand)
- Routing (React Router)
- Tailwind UI components or Headless UI
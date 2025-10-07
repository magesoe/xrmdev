# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the **Modern Dataverse Development** manifesto site - a comprehensive guide and documentation hub for the modern way to build on Dataverse. The site showcases best practices, tools, and patterns across all development areas including plugins, custom APIs, form scripts, PCF, data modeling, Azure integration, telemetry, and environment management.

The site is built as a multi-page application using React, TypeScript, React Router, Vite, and Tailwind CSS. It positions **XrmBedrock** as one tool within a broader ecosystem of modern development practices.

The XrmBedrock framework repository is at: https://github.com/delegateas/XrmBedrock

## Development Commands

```bash
# Start development server (default port 5173)
npm run dev

# Build for production
npm run build

# Lint TypeScript/React code
npm run lint

# Preview production build locally
npm run preview
```

## Technology Stack

- **Build Tool**: Vite 5.4+ with React plugin
- **Framework**: React 18.3+ with TypeScript 5.5+
- **Styling**: Tailwind CSS 3.4+ with PostCSS
- **Animations**: Framer Motion 11.0+ for smooth transitions and interactions
- **Icons**: Lucide React for consistent iconography
- **SEO**: React Helmet Async for dynamic meta tags
- **UI Libraries**:
  - `react-intersection-observer` for scroll-based animations
  - `embla-carousel-react` for carousel functionality
  - `react-syntax-highlighter` for code display

## Architecture

### Component Structure

The application uses React Router for multi-page navigation:

- `App.tsx` - Root component with Router, Routes, and layout (Navbar + Footer)
- `main.tsx` - Application entry point with StrictMode and HelmetProvider wrapper
- `pages/` - Page components for each route:
  - `Home.tsx` - Landing page with Hero, CorePrinciples, DevelopmentAreas, Benefits, and CTA sections
  - `Plugins.tsx` - Plugin development page
  - `CustomApis.tsx` - Custom API development page
  - `FormScripts.tsx` - Form scripts development page
  - `PCF.tsx` - PCF components page
  - `DataModel.tsx` - Data model management page
  - `AzureIntegration.tsx` - Azure integration patterns page
  - `Telemetry.tsx` - Telemetry and monitoring page
  - `EnvironmentManagement.tsx` - Environment lifecycle management page
- `components/` - Reusable section components:
  - `Navbar.tsx` - Site navigation with dropdown for development areas
  - `Hero.tsx` - Landing section highlighting modern Dataverse development
  - `CorePrinciples.tsx` - Four core principles (Code Agent Friendly, Shift-Left, Shift-Right, Modern .NET/TS)
  - `DevelopmentAreas.tsx` - Grid of development areas with links to dedicated pages
  - `Features.tsx` - (Legacy) Grid of features with scroll animations
  - `Benefits.tsx` - Benefits section with code examples
  - `Comparison.tsx` - (Legacy) Comparison table
  - `CTA.tsx` - Call-to-action section
  - `Footer.tsx` - Site footer

### Styling Approach

- **Tailwind CSS** for utility-first styling
- **Custom Design System**:
  - Primary color palette: Red shades (50-950)
  - Secondary color palette: Orange shades (50-950)
  - Custom animations defined in `tailwind.config.js`: fade-in, slide-up/down/left/right, bounce-slow
  - Dark theme based on slate-950 background
- **Framer Motion** for component animations and transitions
- **CSS Classes**: Custom classes like `.gradient-text`, `.gradient-border`, `.feature-card`, `.animated-bg`, and `.blob` are defined in `index.css`

### TypeScript Configuration

The project uses strict TypeScript settings:
- Strict mode enabled
- No unused locals or parameters
- No fallthrough cases in switch statements
- Module resolution: bundler mode (Vite-specific)
- JSX transform: react-jsx (no React import needed)

### Linting

ESLint is configured with:
- TypeScript ESLint recommended rules
- React Hooks plugin for hooks linting
- React Refresh plugin for fast refresh validation
- Ignores `dist/` folder

## Core Principles

The site documents four foundational principles for modern Dataverse development:

1. **Code Agent Friendly** - Everything in source code with clean organization and minimal boilerplate
2. **Shift-Left** - Catch errors early with compile-time validation and static analysis
3. **Shift-Right** - Comprehensive telemetry for proactive maintenance
4. **Modern .NET & TypeScript** - Use latest language features even when targeting legacy runtimes

## Development Areas

The site covers 9 key development areas:

1. **Plugins** - Modern .NET patterns with DI and testing
2. **Custom APIs** - Type-safe API development
3. **Form Scripts** - TypeScript-first with environment-specific types
4. **PCF** - React-based component development
5. **Data Model** - Code-first schema management
6. **Forms & Views** - Configuration as code
7. **Azure Integration** - Secure, type-safe integration patterns
8. **Telemetry** - Comprehensive monitoring and alerting
9. **Environment Management** - Automated lifecycle management

## Key Development Patterns

### Routing

The application uses React Router v6:
- BrowserRouter wraps the entire app
- Routes defined in `App.tsx`
- Link component used for internal navigation
- Navbar dynamically shows different links based on current route

### Animation Pattern

Components use `react-intersection-observer` with Framer Motion:
```tsx
const [ref, inView] = useInView({
  triggerOnce: true,
  threshold: 0.1,
});

<motion.div
  ref={ref}
  initial={{ opacity: 0, y: 20 }}
  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
  transition={{ duration: 0.5 }}
>
```

### SEO Management

- Static meta tags in `index.html` for initial page load
- Dynamic meta tags via React Helmet in `App.tsx` for better control
- Canonical URL: https://www.xrm.dev
- Open Graph and Twitter cards configured
- Updated for "Modern Dataverse Development" branding

### Icon Usage

All icons come from `lucide-react`. Common icons: Code2, Database, Workflow, Cloud, Lock, Terminal, Bot, TrendingUp, Activity, Component, etc.

## Important Notes

- The Vite config excludes `lucide-react` from optimization (`optimizeDeps.exclude`)
- All components are React.FC with proper TypeScript typing
- The site positions XrmBedrock as one tool within a broader modern development ecosystem
- Multiple CTAs throughout pages link to relevant GitHub repositories and documentation
- Site URL: https://www.xrm.dev
- Author: Magnus Gether Sørensen
- The site serves as a manifesto and comprehensive guide, not just a single-tool landing page

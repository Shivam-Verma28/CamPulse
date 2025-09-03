# Overview

Campulse is a full-stack web application designed to connect university students through clubs and events. The platform allows students to discover clubs by category, join organizations, register for events, and track their campus engagement through a personal dashboard and leaderboard system. Built as a modern single-page application with a React frontend and Express.js backend, it provides an intuitive interface for managing student life and campus activities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and caching
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: Radix UI primitives with shadcn/ui component system for consistent design
- **Forms**: React Hook Form with Zod validation for robust form handling

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for type safety across the stack
- **API Design**: RESTful API with organized route handlers
- **Development**: Development server with hot module replacement via Vite integration
- **Error Handling**: Centralized error middleware for consistent error responses
- **Logging**: Custom request/response logging middleware for API monitoring

## Data Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon serverless connection
- **Schema Management**: Drizzle migrations with shared schema definitions
- **Validation**: Zod schemas for runtime type validation
- **Storage Interface**: Abstract storage interface with in-memory implementation for development

## Database Schema
- **Users**: Profile information, engagement metrics (events attended, clubs joined, total points)
- **Clubs**: Club details, categories, membership counts, activity metrics
- **Events**: Event information linked to clubs with registration tracking
- **Memberships**: Many-to-many relationship between users and clubs with role support
- **Registrations**: Event registration tracking with user associations

## Development Workflow
- **Package Management**: npm with lockfile for dependency consistency
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Build Process**: Separate builds for client (Vite) and server (esbuild)
- **Development**: Concurrent development with Express server and Vite HMR
- **Path Aliases**: Organized import system with @/ for client, @shared for common code

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Database toolkit with TypeScript-first approach

## UI/UX Libraries
- **Radix UI**: Headless component primitives for accessibility and customization
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Touch-friendly carousel component
- **Vaul**: Drawer component for mobile-first interactions

## Development Tools
- **Replit Integration**: Development environment integration with runtime error overlay
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer
- **TanStack Query**: Server state management with caching and synchronization
- **React Router**: Client-side routing with Wouter for minimal bundle size

## Runtime Dependencies
- **Express.js**: Web server framework with middleware support
- **React**: Frontend framework with hooks and modern patterns
- **TypeScript**: Type system for enhanced developer experience
- **Zod**: Schema validation library for runtime type checking
- **Date-fns**: Date manipulation utilities for event scheduling
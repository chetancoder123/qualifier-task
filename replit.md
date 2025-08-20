# PopX - Full Stack Web Application

## Overview

PopX is a modern full-stack web application built with React, TypeScript, Express.js, and PostgreSQL. The project follows a clean architecture pattern with separate client and server directories, shared type definitions, and a comprehensive UI component system using shadcn/ui components. The application features an onboarding flow and is designed to be a scalable foundation for user-centric applications.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application uses React 18+ with TypeScript and is built using Vite for fast development and optimized production builds. The architecture includes:

- **Component Library**: Extensive use of Radix UI primitives wrapped with shadcn/ui components for consistent design
- **State Management**: TanStack Query (React Query) for server state management with custom query functions
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with CSS custom properties for theming support
- **Form Handling**: React Hook Form with Zod validation integration
- **UI Framework**: Complete component system including buttons, cards, dialogs, forms, and navigation components

### Backend Architecture
The server follows a RESTful API design pattern with Express.js:

- **Framework**: Express.js with TypeScript support
- **Architecture Pattern**: Layered architecture with separation of routes, storage interface, and business logic
- **Development Setup**: Uses tsx for TypeScript execution in development with hot reloading
- **Production Build**: esbuild for efficient server-side bundling
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Logging**: Request logging middleware for API endpoints with response tracking

### Data Storage Solutions
The application uses a dual-storage approach:

- **Development Storage**: In-memory storage implementation (MemStorage class) for rapid development
- **Production Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Migration System**: Drizzle Kit for database schema migrations and management
- **Connection**: Neon Database serverless PostgreSQL for cloud deployment

### Database Schema Design
Current schema includes a users table with:
- UUID primary keys with automatic generation
- Username/password authentication fields
- Unique constraints and proper indexing
- Type-safe schema definitions using Drizzle ORM with Zod validation

### Authentication and Authorization
Basic user management system with:
- User registration and authentication capabilities
- Type-safe user data handling with shared schema definitions
- Session-based authentication foundation (infrastructure ready)

### Build and Development Workflow
- **Development**: Concurrent client and server development with hot reloading
- **Build Process**: Separate build steps for client (Vite) and server (esbuild)
- **Type Safety**: Shared type definitions between client and server
- **Path Aliases**: Configured import aliases for clean code organization

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18+ with TypeScript, Vite for building
- **Server Framework**: Express.js with TypeScript support
- **Database**: PostgreSQL via Neon Database serverless
- **ORM**: Drizzle ORM with Zod integration for type safety

### UI and Styling Dependencies
- **UI Components**: Comprehensive Radix UI primitives collection
- **Styling**: Tailwind CSS with PostCSS processing
- **Icons**: Lucide React icon library
- **Component Utilities**: class-variance-authority for component variants, clsx for conditional classes

### Development and Build Tools
- **TypeScript**: Full TypeScript support across client and server
- **Build Tools**: Vite for client, esbuild for server
- **Development**: tsx for TypeScript execution, hot reloading support
- **Database Tools**: Drizzle Kit for migrations and schema management

### Third-Party Integrations
- **Query Management**: TanStack Query for server state and caching
- **Form Handling**: React Hook Form with Hookform Resolvers
- **Date Handling**: date-fns for date manipulation
- **Development Tools**: Replit-specific plugins for enhanced development experience
- **Session Management**: connect-pg-simple for PostgreSQL session storage (configured but not actively used)

### Deployment Considerations
- **Environment**: Configured for both development and production environments
- **Database**: Uses DATABASE_URL environment variable for connection
- **Static Assets**: Vite handles client-side asset optimization and bundling
- **Server**: Express server with proper error handling and logging for production deployment
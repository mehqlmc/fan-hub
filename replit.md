# Overview

This is a full-stack web application built with React, TypeScript, and Express.js. The project appears to be a content platform with age verification and gallery features, using modern web technologies including shadcn/ui components, Tailwind CSS, and Drizzle ORM for database management. The application follows a monorepo structure with separate client and server directories, plus shared schemas.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation resolvers

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Session Management**: connect-pg-simple for PostgreSQL session storage
- **Development**: Hot reload with Vite integration for development mode

## Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Management**: Shared schema definitions in `/shared/schema.ts`
- **Migrations**: Drizzle Kit for database migrations in `/migrations` directory
- **Development Storage**: In-memory storage implementation for development/testing

## Authentication & Authorization
- **Session-based Authentication**: Uses express-session with PostgreSQL store
- **Age Verification**: Multi-step verification flow (login → age verification → content access)
- **User Management**: Basic user schema with username/password authentication

## Application Flow
The application implements a three-stage user journey:
1. **Login Page** (`/`) - User authentication with email/password
2. **Verification Page** (`/verification`) - Age verification for content access
3. **Gallery Page** (`/gallery`) - Main content display with search and filtering

## Development Features
- **Hot Reload**: Vite development server with HMR
- **Error Handling**: Runtime error overlay for development
- **Logging**: Request/response logging middleware
- **TypeScript**: Strict type checking across the entire codebase

# External Dependencies

## Core Framework Dependencies
- **@neondatabase/serverless**: Neon Database PostgreSQL driver
- **drizzle-orm** & **drizzle-kit**: Type-safe ORM and migration toolkit
- **express**: Web application framework
- **react** & **react-dom**: Frontend framework
- **vite**: Build tool and development server

## UI Component Libraries
- **@radix-ui/react-***: Headless UI component primitives (accordion, dialog, dropdown, etc.)
- **lucide-react**: Icon library
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management

## Data & State Management
- **@tanstack/react-query**: Server state management
- **react-hook-form**: Form handling
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Runtime type validation
- **wouter**: Lightweight routing

## Development Tools
- **typescript**: Type system
- **@replit/vite-plugin-***: Replit-specific development plugins
- **esbuild**: JavaScript bundler for production builds

## Database & Session Management
- **connect-pg-simple**: PostgreSQL session store
- **drizzle-zod**: Integration between Drizzle ORM and Zod validation

The application is configured to work seamlessly in the Replit environment with specialized plugins and error handling for cloud development.
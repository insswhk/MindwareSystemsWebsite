# Mindware Systems Insurance Brokers Software

## Overview

This project is a web application for Mindware Systems, a company that provides insurance brokers software solutions. The application is built using a modern tech stack with a React frontend and Express backend. It features a marketing website with lead generation capabilities through a contact form that is stored in a database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

The system follows a client-server architecture with the following components:

1. **Frontend**: React application with TypeScript
2. **Backend**: Express.js server with TypeScript
3. **Database**: PostgreSQL with Drizzle ORM
4. **Styling**: Tailwind CSS with the Shadcn UI component library

The application is structured as a monorepo with shared types between frontend and backend. The frontend is built with Vite, while the backend is a simple Express server that serves both API endpoints and the static frontend build in production.

## Key Components

### Frontend Components

1. **App Entry (client/src/App.tsx)**: Main application component using Wouter for routing
2. **Pages**: 
   - Home.tsx - Landing page with multiple sections
   - InsuranceBrokersSoftware.tsx - Product details page
   - NotFound.tsx - 404 page
3. **UI Components**: Extensive set of UI components from Shadcn UI library
4. **Section Components**: Modular marketing sections (Hero, Features, Benefits, etc.)
5. **Layout Components**: 
   - Header
   - Footer

### Backend Components

1. **Server Entry (server/index.ts)**: Express server configuration
2. **API Routes (server/routes.ts)**: API endpoint definitions
3. **Storage Interface (server/storage.ts)**: Database abstraction layer
4. **Vite Integration (server/vite.ts)**: Development server setup

### Shared Components

1. **Database Schema (shared/schema.ts)**: Drizzle ORM schema definitions with Zod validation

## Data Flow

1. **Contact Form Submission**: 
   - User fills out form on the frontend
   - Form is validated using Zod schema
   - Data is sent to the `/api/contact` endpoint
   - Server validates the data and stores it in the database
   - Response is returned to the user

2. **Page Navigation**:
   - Client-side routing with Wouter
   - Static pages are pre-built during build time
   - Dynamic content is loaded from the backend as needed

## External Dependencies

### Frontend Dependencies

1. **UI and Styling**:
   - Tailwind CSS for styling
   - Shadcn UI (collection of Radix UI components)
   - Lucide React for icons

2. **State Management and Data Fetching**:
   - React Hook Form for form handling
   - Zod for schema validation
   - TanStack React Query for data fetching

3. **Routing**:
   - Wouter for client-side routing

### Backend Dependencies

1. **Server**:
   - Express.js for the HTTP server
   - Drizzle ORM for database operations
   - Zod for validation

2. **Database**:
   - PostgreSQL via Drizzle ORM
   - NeonDB Serverless driver

## Deployment Strategy

The application is designed to be deployed on Replit with the following approach:

1. **Development**:
   - `npm run dev` command starts both the Express server and Vite in development mode
   - Server serves both API endpoints and proxies to Vite for frontend development

2. **Production**:
   - Frontend is built using Vite and output to `dist/public`
   - Backend is bundled using esbuild to `dist/index.js`
   - Production server serves both the static frontend files and API endpoints

3. **Database**:
   - The database connection is configured using the `DATABASE_URL` environment variable
   - Schema migrations are managed with Drizzle Kit

## Database Schema

The database schema includes two main tables:

1. **Users**:
   - id (primary key)
   - username (unique)
   - password

2. **Contact Submissions**:
   - id (primary key)
   - name
   - email
   - company
   - message
   - createdAt (timestamp)

## Getting Started

1. Ensure PostgreSQL module is enabled in the Replit configuration
2. Run `npm install` to install dependencies
3. Set up the `DATABASE_URL` environment variable
4. Run `npm run db:push` to create the database schema
5. Run `npm run dev` to start the development server

## Development Workflow

1. Frontend changes should be made in the `client/src` directory
2. Backend API changes should be made in the `server/routes.ts` file
3. Database schema changes should be made in the `shared/schema.ts` file
4. After schema changes, run `npm run db:push` to update the database

## Environment Variables

- `DATABASE_URL`: Connection string for the PostgreSQL database
- `NODE_ENV`: Environment mode ('development' or 'production')
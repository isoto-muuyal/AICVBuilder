# AI CV Generator

## Overview

This is a full-stack web application for creating professional CVs (resumes) with AI-powered content enhancement. The application features a React frontend with a modern design system built on shadcn/ui components, an Express.js backend API, and PostgreSQL database integration using Drizzle ORM. Users can build CVs using a drag-and-drop interface, enhance content with OpenAI integration, and export their CVs as PDF documents.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite as the build tool
- **UI Library**: shadcn/ui components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming support
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation
- **Design System**: New York style variant of shadcn/ui with neutral base colors

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Middleware**: Custom logging middleware for API request tracking
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Development**: Hot reloading with Vite integration in development mode

### Data Storage Solutions
- **Database**: PostgreSQL with Neon serverless driver
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: JSONB columns for flexible CV data storage (personal info, work experience, education, skills, projects)
- **Migrations**: Database schema versioning with Drizzle Kit
- **Fallback Storage**: In-memory storage implementation for development/testing

### Authentication and Authorization
- **Current State**: No authentication system implemented
- **Session Management**: Connect-pg-simple package available for future PostgreSQL session storage
- **Security**: Basic request validation and error handling

### External Dependencies
- **AI Integration**: OpenAI API for content enhancement and text improvement
- **PDF Generation**: Puppeteer for server-side PDF rendering and export
- **Database**: Neon PostgreSQL serverless database
- **UI Components**: Extensive Radix UI component library for accessibility
- **Validation**: Zod for runtime type checking and schema validation
- **Date Handling**: date-fns for date manipulation and formatting
- **Icons**: Lucide React icon library
- **Development Tools**: Replit-specific plugins for development environment integration

The application uses a shared schema layer between frontend and backend to ensure type safety across the full stack. The CV data structure supports multiple templates (classic, modern) and configurable section ordering. The system is designed to be scalable with proper separation of concerns between data access, business logic, and presentation layers.
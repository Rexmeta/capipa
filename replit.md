# Personal Memo Application

## Overview

This is a full-stack personal memo application built with a modern web stack. The application allows users to create, manage, and search through personal memos with file attachment capabilities. It features a clean, responsive interface with dark/light theme support and is designed as a single-user memo management system with local storage persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **State Management**: React Query (TanStack Query) for server state and React hooks for local state
- **Routing**: Wouter for lightweight client-side routing
- **Theme System**: Custom theme provider supporting light/dark modes with localStorage persistence

### Backend Architecture
- **Server**: Express.js with TypeScript running in ESM mode
- **Database Layer**: Drizzle ORM configured for PostgreSQL with Neon Database serverless driver
- **Storage Interface**: Abstracted storage interface with in-memory implementation (MemStorage) for development
- **API Design**: RESTful API structure with `/api` prefix routing
- **Error Handling**: Centralized error middleware with proper HTTP status codes

### Data Storage Solutions
- **Primary Database**: PostgreSQL via Neon Database serverless platform
- **ORM**: Drizzle ORM with type-safe schema definitions
- **Local Storage**: Browser localStorage for client-side memo persistence (fallback/development mode)
- **File Storage**: Base64 encoded file attachments stored within memo documents
- **Migrations**: Drizzle Kit for database schema migrations

### Schema Design
The application uses Zod schemas for runtime validation:
- **Memo Schema**: Core entity with content, timestamps, and file attachments
- **File Schema**: Embedded file attachments with metadata (name, size, type, base64 URL)
- **User Schema**: Basic user entity structure (prepared for future authentication)

### File Management
- **File Upload**: Drag-and-drop interface with file type validation
- **File Storage**: Base64 encoding for embedding files directly in memo records
- **File Preview**: Image preview capabilities with download functionality
- **Supported Types**: Images, text files, and various document formats

### Development Tooling
- **Build System**: Vite for fast development and optimized production builds
- **Type Safety**: Full TypeScript coverage across frontend and backend
- **Path Aliases**: Configured import aliases for clean module resolution
- **Development Server**: Hot module replacement with Vite middleware integration
- **Code Quality**: ESM modules throughout the stack for modern JavaScript practices

### UI/UX Architecture
- **Design System**: New York variant of shadcn/ui with neutral color palette
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Component Structure**: Atomic design with reusable UI components
- **Accessibility**: ARIA-compliant components via Radix UI primitives
- **Interaction Patterns**: Toast notifications, modal dialogs, and keyboard shortcuts

### Search and Filtering
- **Real-time Search**: Client-side content filtering with instant results
- **Search Scope**: Full-text search across memo content
- **Performance**: Debounced search input for optimal user experience

## External Dependencies

### Core Runtime Dependencies
- **@neondatabase/serverless**: Neon Database PostgreSQL driver for serverless environments
- **drizzle-orm** & **drizzle-zod**: Type-safe ORM with Zod integration for schema validation
- **express**: Web application framework for the backend API server
- **react** & **react-dom**: Frontend framework for building the user interface

### UI Component Libraries
- **@radix-ui/***: Comprehensive set of unstyled, accessible UI primitives
- **@tanstack/react-query**: Server state management and data fetching library
- **wouter**: Minimalist routing library for React applications
- **react-markdown**: Markdown rendering for memo content display
- **react-syntax-highlighter**: Code syntax highlighting for markdown code blocks

### Styling and Design
- **tailwindcss**: Utility-first CSS framework for rapid UI development
- **class-variance-authority**: Utility for creating variant-based component APIs
- **clsx**: Conditional className utility for dynamic styling

### Development Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking and enhanced developer experience
- **tsx**: TypeScript execution environment for Node.js
- **esbuild**: Fast bundler for production builds

### Utility Libraries
- **zod**: Schema validation library for runtime type checking
- **date-fns**: Date utility library for formatting and manipulation
- **nanoid**: URL-safe unique ID generator
- **cmdk**: Command palette component for enhanced user interactions

### Build and Configuration
- **drizzle-kit**: CLI tool for database migrations and schema management
- **postcss** & **autoprefixer**: CSS processing and vendor prefixing
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for Replit environment
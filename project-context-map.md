# Sehapostmart Project Context Map

## Project Overview

Sehapostmart is a modern, Arabic-first e-commerce platform built with Next.js, featuring a digital clinic that provides health-related content and products. The application follows a clean architecture with a focus on maintainability, performance, and RTL support for Arabic content.

## Key Technologies & Libraries

### Core Framework

Next.js 14: Full-stack React framework with App Router
TypeScript: Static typing for improved developer experience
Tailwind CSS: Utility-first CSS framework with custom configuration
Drizzle ORM: Type-safe database interactions
PostgreSQL: Primary database (hosted on Supabase)
UI & Styling
@tailwindcss/typography: For beautiful Markdown content
Framer Motion: For smooth animations
Lucide React: Icon library
React Markdown: For rendering Markdown content
Development Tools
ESLint: Code linting
Drizzle Kit: Database migrations
TSX: TypeScript execution
PostCSS: CSS processing
Directory Structure
src/app/
Next.js App Router directory containing all routes and pages:

/admin: Admin dashboard for content management
/blog: Article viewing and management
/products: Product catalog and details
/api: API route handlers
Core pages: about, help-center, ai-consultation
src/components/
Reusable UI components:

Layout: Header, Footer
Cards: ArticleCard, ProductCard
Sections: HeroSection, ServicesSection
UI: Collection of shadcn/ui compatible components
src/lib/
Core application logic:

/db: Database schema and connection
/actions: Server actions for data mutations
public/
Static assets including images and patterns

Core Scripts (package.json)
dev: Start development server
build: Create production build
start: Start production server
lint: Run ESLint
db:generate: Generate new database migrations
db:push: Push schema changes to database
db:seed: Seed the database with initial data
db:migrate: Run database migrations
Database Schema
articles: Blog posts and content
products: E-commerce products
users: User accounts
sessions: Authentication sessions
other: Related tables for features
Configuration Files
next.config.mjs
: Next.js configuration
tailwind.config.ts
: Tailwind CSS theming
drizzle.config.ts
: Database ORM settings
tsconfig.json: TypeScript configuration
Implementation Instructions
Please create a new memory file named project-context-map.md in the project's documentation directory.
Paste the Markdown content above into this file.
This memory should be:
Reviewed at the start of any complex task
Updated when significant architectural changes occur
Used as a reference for onboarding new team members
The memory is designed to be a living document - update it whenever the project structure or key technologies change significantly.
This context map provides a high-level overview of the project's architecture and should be the first point of reference when working on the codebase.

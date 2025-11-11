# Technical Documentation - Mindware Systems Website

**Version**: 1.0.0  
**Last Updated**: November 11, 2025  
**Website**: https://www.mindwaresys.com

---

## Table of Contents

1. [Overview](#overview)
2. [System Architecture](#system-architecture)
3. [Technology Stack](#technology-stack)
4. [Project Structure](#project-structure)
5. [Database Schema](#database-schema)
6. [Development Setup](#development-setup)
7. [Frontend Architecture](#frontend-architecture)
8. [Backend Architecture](#backend-architecture)
9. [API Integration](#api-integration)
10. [Styling and Theming](#styling-and-theming)
11. [Form Handling](#form-handling)
12. [Code Conventions](#code-conventions)
13. [Testing](#testing)
14. [Build Process](#build-process)

---

## Overview

The Mindware Systems website is a modern, full-stack web application built to showcase insurance brokers software solutions. The application features:

- **Marketing Website**: Multi-section landing page with product information
- **Lead Generation**: Contact form with backend storage
- **Responsive Design**: Mobile-first approach with modern UI
- **SEO Optimized**: Meta tags, Open Graph tags, and semantic HTML
- **Performance Optimized**: Built with Vite for fast development and production builds

### Key Features

- Modern, responsive user interface
- Contact form with validation
- Database integration for lead storage
- SEO-optimized pages
- Fast page loads and smooth navigation
- Professional design system

---

## System Architecture

The application follows a **client-server monorepo architecture**:

```
┌─────────────────┐
│   Client        │
│   (React +      │
│    Vite)        │
└────────┬────────┘
         │
         │ HTTP/REST
         │
┌────────┴────────┐
│   Server        │
│   (Express)     │
└────────┬────────┘
         │
         │ Drizzle ORM
         │
┌────────┴────────┐
│   Database      │
│   (PostgreSQL)  │
└─────────────────┘
```

### Architecture Layers

1. **Presentation Layer** (Client)
   - React components with TypeScript
   - Wouter for routing
   - TanStack Query for data fetching
   - Tailwind CSS + Shadcn UI for styling

2. **Application Layer** (Server)
   - Express.js REST API
   - Request validation with Zod
   - Business logic and data processing

3. **Data Layer** (Database)
   - PostgreSQL database
   - Drizzle ORM for type-safe queries
   - In-memory storage option for development

---

## Technology Stack

### Frontend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.3.1 | UI framework |
| TypeScript | 5.6.3 | Type safety |
| Vite | 5.4.14 | Build tool and dev server |
| Wouter | 3.3.5 | Client-side routing |
| TanStack Query | 5.60.5 | Data fetching and caching |
| React Hook Form | 7.55.0 | Form state management |
| Zod | 3.24.2 | Schema validation |
| Tailwind CSS | 3.4.17 | Utility-first CSS |
| Shadcn UI | Latest | Component library |
| Lucide React | 0.453.0 | Icon library |
| React Helmet | 6.1.0 | SEO meta tags |

### Backend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 20.x | Runtime environment |
| Express | 4.21.2 | Web framework |
| TypeScript | 5.6.3 | Type safety |
| Drizzle ORM | 0.39.1 | Database ORM |
| PostgreSQL | Latest | Database |
| Zod | 3.24.2 | Validation |

### Build and Development Tools

| Technology | Version | Purpose |
|------------|---------|---------|
| tsx | 4.19.1 | TypeScript execution |
| esbuild | 0.25.0 | Backend bundler |
| Drizzle Kit | 0.30.4 | Database migrations |

---

## Project Structure

```
mindware-website/
├── client/                      # Frontend application
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── layout/         # Layout components (Header, Footer)
│   │   │   ├── sections/       # Page sections (Hero, Features, etc.)
│   │   │   └── ui/             # Shadcn UI components
│   │   ├── hooks/              # Custom React hooks
│   │   ├── lib/                # Utility functions and config
│   │   ├── pages/              # Page components
│   │   │   ├── Home.tsx
│   │   │   ├── InsuranceBrokersSoftware.tsx
│   │   │   └── not-found.tsx
│   │   ├── App.tsx             # Main app component
│   │   ├── main.tsx            # Entry point
│   │   └── index.css           # Global styles
│   └── index.html              # HTML template
├── server/                     # Backend application
│   ├── index.ts                # Server entry point
│   ├── routes.ts               # API route definitions
│   ├── storage.ts              # Storage interface and implementation
│   └── vite.ts                 # Vite dev server integration
├── shared/                     # Shared code between client and server
│   └── schema.ts               # Database schema and types
├── Documentation/              # Project documentation
├── dist/                       # Production build output
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── drizzle.config.ts           # Drizzle ORM configuration
└── replit.md                   # Replit project documentation
```

---

## Database Schema

### Tables

#### 1. Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL
);
```

**Purpose**: Store user authentication information (reserved for future admin features)

#### 2. Contact Submissions Table
```sql
CREATE TABLE contact_submissions (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL
);
```

**Purpose**: Store contact form submissions from website visitors

### Schema Definition (Drizzle ORM)

Location: `shared/schema.ts`

```typescript
export const contactSubmissions = pgTable("contact_submissions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
```

### Type Safety

The schema automatically generates TypeScript types:

```typescript
type ContactSubmission = {
  id: number;
  name: string;
  email: string;
  company: string;
  message: string;
  createdAt: Date;
};

type InsertContactSubmission = {
  name: string;
  email: string;
  company: string;
  message: string;
};
```

---

## Development Setup

### Prerequisites

- Node.js 20.x or higher
- PostgreSQL database (or Replit PostgreSQL)
- npm or yarn package manager

### Initial Setup

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd mindware-website
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Set Up Environment Variables**
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL=postgresql://user:password@host:port/database
   NODE_ENV=development
   ```

4. **Initialize Database**
   ```bash
   npm run db:push
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5000`

### Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run check` | Type check with TypeScript |
| `npm run db:push` | Push database schema changes |

---

## Frontend Architecture

### Routing

The application uses **Wouter** for client-side routing:

```typescript
// App.tsx
<Switch>
  <Route path="/" component={Home} />
  <Route path="/insurance-brokers-software" component={InsuranceBrokersSoftware} />
  <Route component={NotFound} />
</Switch>
```

### Page Structure

Each page is composed of reusable section components:

```typescript
// Home.tsx
<main>
  <HeroSection />
  <TrustSection />
  <FeaturesSection />
  <ProcessSection />
  <SolutionDetailsSection />
  <BenefitsSection />
  <TestimonialsSection />
  <CTASection />
  <ContactSection />
</main>
```

### State Management

- **Form State**: React Hook Form
- **Server State**: TanStack Query
- **Component State**: React useState/useReducer

### Data Fetching

TanStack Query handles all server interactions:

```typescript
// Example: Contact form submission
const mutation = useMutation({
  mutationFn: async (data) => {
    return apiRequest('POST', '/api/contact', data);
  },
  onSuccess: () => {
    // Handle success
  }
});
```

---

## Backend Architecture

### Express Server Configuration

Location: `server/index.ts`

```typescript
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Register API routes
await registerRoutes(app);

// Serve static files in production
if (process.env.NODE_ENV === "production") {
  serveStatic(app);
}
```

### API Routes

Location: `server/routes.ts`

All API routes are prefixed with `/api`:

- `POST /api/contact` - Submit contact form

### Storage Layer

The storage interface provides abstraction over data persistence:

```typescript
export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
}
```

Two implementations:
1. **MemStorage**: In-memory storage for development
2. **Database Storage**: PostgreSQL with Drizzle ORM (can be implemented)

---

## API Integration

### Contact Form Endpoint

**Endpoint**: `POST /api/contact`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "company": "Acme Insurance",
  "message": "I'm interested in your insurance software..."
}
```

**Success Response** (201):
```json
{
  "message": "Contact form submitted successfully",
  "id": 123
}
```

**Validation Error** (400):
```json
{
  "message": "Validation error",
  "errors": "Invalid email address"
}
```

**Server Error** (500):
```json
{
  "message": "Failed to submit contact form. Please try again later."
}
```

---

## Styling and Theming

### Design System

The website uses a consistent design system:

**Colors**:
- Primary: Navy Blue (#003366)
- Secondary: Light Blue
- Accent: Orange (#FF6B35)

**Typography**:
- Headings: Sans-serif font stack
- Body: System font stack

### Tailwind CSS Configuration

All colors are defined as CSS custom properties in `client/src/index.css`:

```css
:root {
  --primary: 211 100% 20%;
  --accent: 19 100% 60%;
  /* ... more colors */
}
```

### Component Library

Shadcn UI components are used throughout:
- Buttons
- Forms
- Inputs
- Dialogs
- Toasts
- And more

### Responsive Design

Mobile-first approach with Tailwind breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

---

## Form Handling

### Contact Form Implementation

1. **Form Definition** with React Hook Form:
```typescript
const form = useForm<ContactFormValues>({
  resolver: zodResolver(formSchema),
  defaultValues: {
    name: "",
    email: "",
    company: "",
    message: "",
  },
});
```

2. **Validation Schema** with Zod:
```typescript
const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().min(2),
  message: z.string().min(10),
});
```

3. **Form Submission**:
```typescript
const onSubmit = async (values) => {
  await apiRequest('POST', '/api/contact', values);
  toast({ title: "Message sent successfully" });
  form.reset();
};
```

---

## Code Conventions

### TypeScript

- Use strict type checking
- Export types alongside schemas
- Prefer interfaces for object shapes
- Use type for unions and aliases

### React Components

- Functional components only
- Use TypeScript for props
- Name files with PascalCase
- Export default for page components
- Export named for reusable components

### File Naming

- Components: `PascalCase.tsx`
- Utilities: `camelCase.ts`
- Constants: `UPPER_SNAKE_CASE.ts`

### Import Order

1. External libraries
2. Internal utilities
3. Components
4. Types
5. Styles

---

## Testing

### Manual Testing Checklist

- [ ] Contact form submission
- [ ] Form validation
- [ ] Responsive design on mobile
- [ ] Navigation between pages
- [ ] Smooth scrolling to sections
- [ ] SEO meta tags presence

### Browser Testing

Recommended browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## Build Process

### Development Build

```bash
npm run dev
```

- Starts Express server on port 5000
- Runs Vite dev server with HMR
- TypeScript compilation in watch mode

### Production Build

```bash
npm run build
```

Steps:
1. Vite builds frontend to `dist/public`
2. esbuild bundles backend to `dist/index.js`
3. Static assets are optimized
4. TypeScript is compiled to JavaScript

### Starting Production Server

```bash
npm start
```

Serves:
- Backend API at `/api/*`
- Frontend static files at `/*`

---

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NODE_ENV` | Environment mode (development/production) | Yes |

---

## Performance Optimization

### Frontend Optimizations

- Code splitting with dynamic imports
- Lazy loading of images
- Minified CSS and JavaScript
- Compressed assets with gzip

### Backend Optimizations

- Connection pooling for database
- Response compression
- Static file caching headers

---

## Security Considerations

### Input Validation

- All user inputs validated with Zod
- SQL injection prevention via ORM
- XSS protection via React

### Data Protection

- HTTPS in production (recommended)
- Environment variables for sensitive data
- No credentials in source code

---

## Troubleshooting

### Common Issues

**Port 5000 already in use**:
```bash
# Find and kill process using port 5000
lsof -ti:5000 | xargs kill -9
```

**Database connection failed**:
- Check DATABASE_URL format
- Verify database server is running
- Confirm network connectivity

**Build errors**:
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

---

## Additional Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [Drizzle ORM Docs](https://orm.drizzle.team)
- [Tailwind CSS](https://tailwindcss.com)
- [Shadcn UI](https://ui.shadcn.com)

---

**Document Version**: 1.0.0  
**Last Updated**: November 11, 2025  
**Maintained By**: Mindware Systems Development Team

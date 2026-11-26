TaskFlow — Complete project file roadmap
TaskFlow
Full-stack task management application

Next.js · React · TypeScript · Express · Supabase · PostgreSQL
2
Independent applications

8
Development phases


taskflow/
│
├── frontend/                    # NEXT.JS APPLICATION
│   │
│   ├── public/
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── src/
│   │   │
│   │   ├── app/
│   │   │   ├── (auth)/
│   │   │   │   ├── login/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── register/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── layout.tsx
│   │   │   │
│   │   │   ├── (dashboard)/
│   │   │   │   ├── dashboard/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── tasks/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   ├── new/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   └── [id]/
│   │   │   │   │       └── page.tsx
│   │   │   │   ├── settings/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── layout.tsx
│   │   │   │
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── globals.css
│   │   │   └── not-found.tsx
│   │   │
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── layout/
│   │   │   ├── dashboard/
│   │   │   ├── tasks/
│   │   │   └── auth/
│   │   │
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── tasks/
│   │   │   └── dashboard/
│   │   │
│   │   ├── hooks/
│   │   │   ├── use-tasks.ts
│   │   │   └── use-theme.ts
│   │   │
│   │   ├── services/
│   │   │   ├── api-client.ts
│   │   │   ├── task-api.ts
│   │   │   └── auth-api.ts
│   │   │
│   │   ├── lib/
│   │   │   ├── supabase.ts
│   │   │   └── utils.ts
│   │   │
│   │   ├── types/
│   │   │   ├── task.ts
│   │   │   └── api.ts
│   │   │
│   │   └── providers/
│   │       └── theme-provider.tsx
│   │
│   ├── .env.local
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.ts
│   └── postcss.config.mjs
│
│
├── backend/                     # EXPRESS APPLICATION
│   │
│   ├── src/
│   │   │
│   │   ├── config/
│   │   │   ├── env.ts
│   │   │   └── supabase.ts
│   │   │
│   │   ├── routes/
│   │   │   ├── index.ts
│   │   │   ├── task.routes.ts
│   │   │   └── auth.routes.ts
│   │   │
│   │   ├── controllers/
│   │   │   ├── task.controller.ts
│   │   │   └── auth.controller.ts
│   │   │
│   │   ├── services/
│   │   │   ├── task.service.ts
│   │   │   └── auth.service.ts
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts
│   │   │   ├── error.middleware.ts
│   │   │   ├── validate.middleware.ts
│   │   │   └── not-found.middleware.ts
│   │   │
│   │   ├── validators/
│   │   │   └── task.validator.ts
│   │   │
│   │   ├── types/
│   │   │   ├── task.ts
│   │   │   └── express.d.ts
│   │   │
│   │   ├── utils/
│   │   │   └── api-error.ts
│   │   │
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
│
├── docs/                        # PROJECT DOCUMENTATION
│   ├── architecture.md
│   ├── database-schema.md
│   └── api-documentation.md
│
├── .gitignore
├── README.md
└── package.json                 # OPTIONAL ROOT SCRIPTS


2. Frontend — every file explained
The frontend is responsible for everything the user sees and interacts with.
A. App Router — pages and layouts
File	Responsibility
app/layout.tsx	Root HTML layout, fonts and providers
app/page.tsx	Landing page or redirect
app/globals.css	Global CSS and Tailwind
app/not-found.tsx	Custom 404 page
(auth)/layout.tsx	Authentication page layout
(auth)/login/page.tsx	Login screen
(auth)/register/page.tsx	Registration screen
(dashboard)/layout.tsx	Protected dashboard layout
dashboard/page.tsx	Main dashboard
tasks/page.tsx	All tasks
tasks/new/page.tsx	Create task
tasks/[id]/page.tsx	View or edit individual task
settings/page.tsx	Theme and account settings

The parentheses in (auth) and (dashboard) are Next.js route groups. They organize pages without appearing in the URL.
B. Components — reusable UI
Folder	                 Files/components we'll build
components/ui/	         Button, Input, Modal, Badge, Dropdown
components/layout/       Sidebar, Header, ThemeToggle
components/dashboard/	 StatsCard, DashboardOverview
components/tasks/	     TaskCard, TaskList, TaskForm, TaskFilters
components/auth/	     LoginForm, RegisterForm

You'll learn component architecture, props, reusable design and component composition.
C. Features — business-specific logic
File	                 Responsibility
features/auth/	         Login and registration logic
features/tasks/	         Task-related UI and workflows
features/dashboard/	     Dashboard calculations and display logic

D. Hooks — React state management
File	                What you'll learn
hooks/use-tasks.ts	    Task state, loading and CRUD operations
hooks/use-theme.ts	    Light/dark theme state

This is where we'll practise useState, useEffect, custom hooks and state updates.
E. Services — API communication
File	                Responsibility
services/api-client.ts	Shared fetch configuration
services/task-api.ts	Task API requests
services/auth-api.ts	Authentication-related API requests
For example, task-api.ts will eventually contain functions such as:
getTasks()
getTaskById(id)
createTask(data)
updateTask(id, data)
deleteTask(id)

F. Types and configuration
File	Responsibility
types/task.ts	Task interface and status types
types/api.ts	Standard API response types
lib/supabase.ts	Browser-side Supabase client
lib/utils.ts	Shared helper functions
providers/theme-provider.tsx	Global theme provider


3. Backend — every file explained
This is where you'll learn actual backend development.

The most important thing is understanding the request lifecycle.
Express request lifecycle
1

Routes

Receive the HTTP request.



2

Middleware

Verify identity and validate input.



3

Controllers

Handle the request and response.



4

Services

Execute business logic.



5

Supabase

Read or write database records.



6

Response

Return JSON and HTTP status.
A. Configuration
File	Responsibility
config/env.ts	Read and validate environment variables
config/supabase.ts	Initialize Supabase client

B. Routes
File	Responsibility
routes/index.ts	Register API routes
routes/task.routes.ts	Define task endpoints
routes/auth.routes.ts	Define authentication-related endpoints

C. Controllers
File	Responsibility
controllers/task.controller.ts	Handle task HTTP requests
controllers/auth.controller.ts	Handle auth-related requests

D. Services
File	Responsibility
services/task.service.ts	Task database operations
services/auth.service.ts	Token verification and user identity operations

E. Middleware
File	Responsibility
middleware/auth.middleware.ts	Verify Supabase JWT
middleware/error.middleware.ts	Centralized error handling
middleware/validate.middleware.ts	Validate incoming requests
middleware/not-found.middleware.ts	Handle unknown API endpoints

F. Validation and types
File	Responsibility
validators/task.validator.ts	Validate task input using Zod
types/task.ts	Task data structures
types/express.d.ts	Extend Express request types
utils/api-error.ts	Consistent application errors

G. Application entry points
File	Responsibility
app.ts	Configure Express, middleware and routes
server.ts	Start the HTTP server

The separation matters:
- app.ts builds the Express application.
- server.ts starts it.
This makes testing easier and keeps our backend organized.

4. Database — Supabase objects
Not everything in a project is a code file. Some work happens inside the Supabase dashboard and SQL editor.

These are the database objects we'll create.
Supabase project structure
Database: PostgreSQL

public.tasks

id — UUID

user_id — UUID

title — TEXT

description — TEXT

status — TEXT

created_at — TIMESTAMPTZ

updated_at — TIMESTAMPTZ


Authentication

Supabase Auth users and JWT tokens

Row Level Security

Users can only access their own tasks.
We'll also create a SQL migration file in the repository:
backend/
└── supabase/
    └── migrations/
        └── 001_create_tasks.sql

        This will be added when we reach database development. It will contain the table, constraints, indexes, RLS policies and timestamp handling.

5. REST API — complete endpoint list
These are the endpoints we intend to implement.
Method	Endpoint	Description
GET	/api/health	Check server
GET	/api/auth/me	Verify current user
GET	/api/tasks	Get all tasks
GET	/api/tasks/:id	Get one task
POST	/api/tasks	Create task
PATCH	/api/tasks/:id	Update task
DELETE	/api/tasks/:id	Delete task

Query parameters:
/api/tasks?search=react
/api/tasks?status=pending
/api/tasks?sort=created_at&order=desc
/api/tasks?status=completed&search=project
Authentication will use the Supabase access token in the Authorization header.

We'll use Postman to test every endpoint before connecting it to the frontend.

6. Documentation and deployment files
These files are important because a portfolio project should be understandable to another developer.
File	Purpose
README.md	Project overview, setup and screenshots
docs/architecture.md	Application architecture
docs/database-schema.md	Database structure
docs/api-documentation.md	Endpoint documentation
.gitignore	Exclude generated files and secrets
frontend/.env.example	Frontend environment template
backend/.env.example	Backend environment template

Deployment will also involve configuring:
- Vercel project root directory: frontend
- Render project root directory: backend
- Supabase production project
- Environment variables in both hosting dashboards
- Frontend origin in backend CORS settings
No credentials will be committed to GitHub.

7. The actual file development schedule
Here is how all these files fit into our 14-day challenge.
Day	Files and folders
1	frontend/, backend/, server.ts, tsconfig.json, .gitignore
2	app/layout.tsx, globals.css, types/task.ts, basic React components
3	Dashboard pages, sidebar, task components, theme provider
4	app.ts, routes/, controllers/, middleware
5	task.routes.ts, task.controller.ts, task.service.ts
6	Supabase config, SQL migration, validators
7	API client, task API, task hooks, integration
8	Auth pages, Supabase client, auth middleware
9	RLS policies, environment validation, security middleware
10	Search, filtering, sorting and task UI refinements
11	Error middleware, loading states, error boundaries
12	Tests, README and documentation
13	Deployment configuration and production environment
14	Live testing, fixes and final release

Some files will be introduced earlier or adjusted as we discover what the application actually needs.

8. Your learning objectives mapped to files
This is particularly important because you're building the project to learn, not just to obtain a GitHub repository.
Skill you want to learn	Where you'll practise it
React state	use-tasks.ts
React components	components/tasks/
CRUD	task.controller.ts, task.service.ts
REST APIs	routes/task.routes.ts
Express middleware	middleware/
Supabase	config/supabase.ts
PostgreSQL	001_create_tasks.sql
API integration	services/task-api.ts
Error handling	error.middleware.ts, api-client.ts
Authentication	auth.middleware.ts, auth pages
TypeScript	Throughout both applications
Deployment	Vercel + Render configuration


9. How we'll work from now on
I've changed the working approach based on your request.

From now on, each development phase will follow this structure:
1. File roadmap: Show which files we'll create or modify.
2. Concept explanation: Explain the technologies involved.
3. Implementation: Build the files and connect them.
4. Testing: Verify that the feature works.
5. Understanding check: Ask you to explain or reproduce important parts.
6. Git commit: Save the completed milestone.
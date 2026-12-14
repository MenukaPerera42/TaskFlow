
# TaskFlow

TaskFlow is a full-stack personal task management application that helps users organize daily activities, manage priorities, track deadlines, and monitor task completion.

The application supports multiple user accounts while ensuring that each user can access and manage only their own tasks.

The project follows Clean Architecture principles in both the frontend and backend to maintain separation of concerns, maintainability, and testability.

## Features

### Authentication

- User registration and login
- Secure authentication using Supabase Auth
- Protected dashboard access
- Session management
- Sign-out functionality
- Invalid and revoked session handling
- Profile display name management
- Password change functionality

### Task Management

- Create new tasks
- View task details
- Edit existing tasks
- Delete tasks with confirmation
- Manage task status and priority
- Set optional due dates
- Search tasks
- Filter tasks by status and priority
- Sort tasks by due date, creation date, priority, and title

### Dashboard

- Personal task dashboard
- Task summary statistics
- Interactive calendar
- Date-based scheduled tasks
- Overdue task reminders
- Overall task completion progress
- Loading, empty, success, and error states
- Responsive user interface

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | Next.js 16.5.1 |
| UI Library | React 19.3.1 |
| Backend | NestJS 12 |
| Programming Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| ORM | Prisma 7.10.1 |
| API | REST |
| Testing | Vitest |
| Frontend Linting | ESLint |
| Backend Linting | Oxlint |
| Version Control | Git and GitHub |
| Package Manager | npm |

## System Architecture

TaskFlow follows Clean Architecture principles and uses a modular, feature-based project structure.

The frontend communicates with the backend through REST APIs. Supabase Auth manages user authentication, while Prisma ORM handles database operations.

```mermaid
flowchart TD
    U[User]
    F[Next.js Frontend]
    A[Supabase Auth]
    B[NestJS REST API]
    P[Prisma ORM]
    D[(Supabase PostgreSQL)]

    U --> F
    F --> A
    F -->|Authenticated API Requests| B
    B -->|Verify Access Token| A
    B --> P
    P --> D
```

### Architecture Layers

| Layer | Responsibility |
|---|---|
| Presentation | Pages, components, controllers, forms, and HTTP handling |
| Application | Use cases and application-specific logic |
| Domain | Entities, types, business rules, and abstractions |
| Infrastructure | Supabase integration, API repositories, Prisma, and database access |

The architecture separates application logic from external frameworks and infrastructure implementations.

## Project Structure

```text
TaskFlow/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   └── tasks/
│   │   └── proxy.ts
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   └── tasks/
│   │   └── main.ts
│   ├── .env.example
│   ├── prisma7.config.ts
│   └── package.json
│
├── docs/
│   ├── diagrams/
│   │   └── database-erd.svg
│   ├── requirements.md
│   ├── project-plan.md
│   ├── architecture.md
│   ├── database-design.md
│   └── api-design.md
│
├── .gitignore
└── README.md
```

The structure above shows the main application directories and files.

## Getting Started

### Prerequisites

Before running the application, make sure the following are available:

- Node.js
- npm
- Git
- A Supabase account and project
- A modern web browser

The application was developed and tested using:

- Node.js v26.11.1
- npm v12.2.0
- macOS
- Visual Studio Code

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/MenukaPerera42/TaskFlow.git

cd TaskFlow
```

### 2. Configure the Backend

Navigate to the backend directory.

```bash
cd backend
```

Install dependencies.

```bash
npm ci
```

Create the environment configuration file.

```bash
cp .env.example .env
```

Update the `.env` file with your Supabase project configuration.

```env
DATABASE_URL="YOUR_DATABASE_CONNECTION_STRING"
SUPABASE_URL="YOUR_SUPABASE_PROJECT_URL"
SUPABASE_PUBLISHABLE_KEY="YOUR_SUPABASE_PUBLISHABLE_KEY"
FRONTEND_URL=http://localhost:3000
```

| Variable | Description |
|---|---|
| DATABASE_URL | PostgreSQL database connection string |
| SUPABASE_URL | Supabase project URL |
| SUPABASE_PUBLISHABLE_KEY | Supabase publishable API key |
| FRONTEND_URL | Allowed frontend origin |

Do not commit the actual `.env` file to version control.

### 3. Configure Supabase

1. Create a new Supabase project.
2. Enable email and password authentication.
3. Obtain the project URL and publishable key.
4. Obtain the PostgreSQL database connection string.
5. Add the required values to the backend environment file.

Email confirmation was disabled in the local development environment to simplify functional testing.

Email confirmation should be enabled and reviewed before production use.

### 4. Configure the Database

From the backend directory, apply the existing database migrations.

```bash
npx prisma migrate deploy --config prisma7.config.ts
```

Generate the Prisma Client.

```bash
npx prisma generate --config prisma7.config.ts
```

The database migrations define the application schema and task ownership relationships.

Use a dedicated development database when setting up and testing the application.

### 5. Configure the Frontend

From the backend directory, navigate to the frontend directory.

```bash
cd ../frontend
```

Install dependencies.

```bash
npm ci
```

Create the frontend environment configuration file.

```bash
cp .env.example .env.local
```

Update `.env.local` with the required configuration.

```env
NEXT_PUBLIC_SUPABASE_URL="YOUR_SUPABASE_PROJECT_URL"
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="YOUR_SUPABASE_PUBLISHABLE_KEY"
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

| Variable | Description |
|---|---|
| NEXT_PUBLIC_SUPABASE_URL | Supabase project URL |
| NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY | Supabase publishable API key |
| NEXT_PUBLIC_API_URL | Backend REST API base URL |

The frontend must not contain database credentials or Supabase secret keys.

## Running the Application

The frontend and backend run as separate applications.

### Terminal 1 - Backend

From the project root:

```bash
cd backend

npm run start:dev
```

Backend URL:

```text
http://localhost:3001
```

API base URL:

```text
http://localhost:3001/api
```

### Terminal 2 - Frontend

From the project root:

```bash
cd frontend

npm run dev
```

Frontend URL:

```text
http://localhost:3000
```

Open the following URL to access the application:

```text
http://localhost:3000/login
```

Create a new account or sign in with an existing account.

## Application Routes

| Route | Description |
|---|---|
| /login | User login page |
| /register | User registration page |
| /dashboard | Protected personal task dashboard |

## REST API Endpoints

All task endpoints require a valid Supabase access token.

| Method | Endpoint | Description | Protected |
|---|---|---|---|
| GET | /api | Basic server availability check | No |
| GET | /api/auth/me | Retrieve authenticated user information | Yes |
| POST | /api/tasks | Create a new task | Yes |
| GET | /api/tasks | Retrieve personal tasks | Yes |
| GET | /api/tasks/:id | Retrieve a specific task | Yes |
| PATCH | /api/tasks/:id | Update a task | Yes |
| DELETE | /api/tasks/:id | Delete a task | Yes |

Protected API requests require the following header:

```http
Authorization: Bearer ACCESS_TOKEN
```

Registration, login, profile management, password changes, and logout are handled through Supabase Auth.

## Task Data Model

| Field | Description |
|---|---|
| id | Unique task identifier |
| userId | Task owner identifier |
| title | Required task title |
| description | Optional task description |
| status | Current task status |
| priority | Task priority |
| dueDate | Optional task due date |
| createdAt | Creation timestamp |
| updatedAt | Last modification timestamp |

### Task Status

- PENDING
- IN_PROGRESS
- COMPLETED

### Task Priority

- LOW
- MEDIUM
- HIGH

### Validation Rules

- Task title is required.
- Maximum title length is 150 characters.
- Maximum description length is 2000 characters.
- Status and priority must use supported values.
- Due dates must use a valid date format.
- Each task belongs to an authenticated user.

## Database Design

The application uses Supabase PostgreSQL as its database.

Each authenticated user can own multiple tasks, while each task belongs to exactly one user.

The backend uses Prisma ORM to perform database operations.

The database entity relationship diagram is available here:

[View Database ERD](docs/diagrams/database-erd.svg)

For detailed database information, refer to:

[Database Design](docs/database-design.md)

## Security Implementation

The application includes the following security measures:

- Managed authentication using Supabase Auth.
- Bearer token verification on protected API requests.
- Protected frontend routes.
- Task ownership validation.
- User-specific database queries.
- Backend request validation.
- Restricted task update fields.
- Row-level security configuration for the task table.
- Restricted direct access to personal task data.
- Environment-based credential management.
- CORS configuration for the frontend origin.
- Invalid and revoked session handling.
- Safe API error responses.

Task ownership is enforced by the backend. Frontend route protection alone is not used as an authorization mechanism.

## Error Handling

The application handles common errors, including:

- Invalid form inputs
- Authentication failures
- Missing or invalid access tokens
- Invalid or revoked sessions
- Unauthorized task access
- Missing tasks
- Network connection failures
- Temporary authentication service failures
- Unexpected backend errors

Invalid sessions are handled separately from temporary network or service failures to avoid unnecessary logout behavior.

## Testing and Verification

The application has undergone manual functional testing, API testing, browser testing, and build verification.

The testing activities cover:

- User registration and login
- Task CRUD operations
- Task validation
- Search, filtering, and sorting
- Calendar functionality
- Profile management
- Multi-user data isolation
- Unauthorized API requests
- Revoked session handling
- Network failure handling
- Responsive user interface

### Frontend Verification

From the frontend directory:

```bash
npx tsc --noEmit

npm run lint

npm run build
```

### Backend Verification

From the backend directory:

```bash
npx prisma generate --config prisma7.config.ts

npx tsc --noEmit

npm run lint

npm run test

npm run build
```

The existing automated backend test verifies the root controller response. Most application functionality has been verified through manual testing.

Comprehensive automated unit and integration test coverage is not included in the current version.

### Dependency Security Checks

Run the following commands separately in the frontend and backend directories:

```bash
npm audit

npm audit --omit=dev
```

## Known Limitations

- The application is configured for local development and demonstration.
- Production deployment is not included.
- Email confirmation is disabled in the local development environment.
- Automated test coverage is limited.
- Automatic access-token refresh requires further dedicated verification.
- Task searching, filtering, and sorting are performed on the frontend.
- Server-side pagination is not implemented.

### Known Dependency Vulnerabilities

Dependency audits performed on December 14, 2026, reported:

| Application | Audit Result |
|---|---|
| Frontend | 0 vulnerabilities |
| Frontend production dependencies | 0 vulnerabilities |
| Backend | 10 vulnerabilities |
| Backend production dependency audit | 3 high-severity vulnerabilities |

The backend audit identified issues involving the following transitive dependencies:

- effect
- minimatch
- tmp
- undici

The proposed forced dependency fixes may introduce breaking version changes, including a Prisma downgrade.

Forced dependency changes were not applied to preserve the working application configuration.

These findings require further investigation and compatible dependency remediation before production deployment.

## Git Workflow

The project uses a feature-branch development workflow.

- `main` - Stable release branch
- `develop` - Integration branch
- `feat/*` - Feature development
- `fix/*` - Bug fixes
- `docs/*` - Documentation updates

Changes are committed to separate branches and integrated through GitHub pull requests.


## Project Documentation

| Document | Description |
|---|---|
| [Requirements](docs/requirements.md) | Functional and non-functional requirements |
| [Project Plan](docs/project-plan.md) | Development plan, progress and milestones |
| [Architecture](docs/architecture.md) | System architecture and Clean Architecture |
| [Database Design](docs/database-design.md) | Database schema, relationships and security |
| [REST API Design](docs/api-design.md) | API endpoints and request-response design |
| [Testing Report](docs/testing.md) | Testing results, known issues and limitations |
| [Database ERD](docs/diagrams/database-erd.svg) | Database entity relationship diagram |


## Future Improvements

- Comprehensive automated testing
- Production deployment
- Dependency security remediation
- Server-side pagination
- Advanced task management features
- Production monitoring and logging

## Author

Menuka Perera

Intern Software Developer

Kangaro Tech - Developer Internship Training Programme

## Project Purpose

TaskFlow was developed as an individual software development assignment to demonstrate practical knowledge of full-stack development, Clean Architecture, REST APIs, authentication, database integration, Git workflow, and software testing.

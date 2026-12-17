
# TaskFlow – System Architecture

## 1. Introduction

TaskFlow is a full-stack personal task management application developed as part of the Kangaro Tech Software Engineering Internship Training Programme.

The application allows registered users to create, view, update, and delete their personal tasks while maintaining task priorities, deadlines, and completion progress.

The frontend and backend follow Clean Architecture principles to separate responsibilities, improve maintainability, and support future improvements.

## 2. Architecture Objectives

The main architecture objectives are:

- Separate business logic from external frameworks.
- Maintain clear frontend, backend, and database responsibilities.
- Protect user accounts and personal task information.
- Support reusable and maintainable components.
- Reduce unnecessary dependencies.
- Support independent testing of application logic.
- Avoid unnecessary architectural complexity.

## 3. Selected Architecture

| Architecture | Purpose |
|---|---|
| Client-Server Architecture | Communication between frontend and backend |
| Clean Architecture | Internal organization of application logic |
| Modular Monolith | Organization of backend modules |
| REST API | Communication between applications |
| Feature-Based Structure | Organization of related functionalities |
| Repository Pattern | Abstraction of external data access |
| Dependency Injection | Connecting application logic with implementations |

TaskFlow uses a modular monolith instead of microservices because the application has a small scope and does not require distributed services.

Authentication and task management are separated into individual modules within the same backend application.

## 4. Technology Stack

| Technology | Responsibility |
|---|---|
| Next.js | Frontend framework and routing |
| React | User interface components |
| Tailwind CSS | Responsive styling |
| NestJS | Backend REST API |
| TypeScript | Type-safe application development |
| Supabase Auth | User authentication and session management |
| Supabase PostgreSQL | Persistent data storage |
| Prisma ORM | Database access |
| Vitest | Automated backend testing |
| ESLint | Frontend code quality |
| Oxlint | Backend code quality |
| Git and GitHub | Version control and collaboration |

## 5. High-Level System Architecture

```mermaid
flowchart TD
    U[User / Web Browser]
    F[Next.js Frontend]
    A[Supabase Auth]
    B[NestJS REST API]
    P[Prisma ORM]
    D[(Supabase PostgreSQL)]

    U <--> F
    F <-->|Authentication and Sessions| A
    F <-->|REST API and Bearer Token| B
    B <-->|Verify User Identity| A
    B <--> P
    P <--> D
```

The system contains three main application components:

### Frontend

The Next.js frontend provides authentication pages, task management interfaces, calendar functionality, profile management, and dashboard statistics.

### Backend

The NestJS backend verifies authenticated users, validates requests, executes application use cases, enforces task ownership, and manages database operations.

### External Services

Supabase Auth manages user identities and authentication sessions.

Supabase PostgreSQL stores task information.

Prisma ORM connects the backend to the PostgreSQL database.

The frontend does not directly perform task database operations.

## 6. Clean Architecture

The frontend and backend are organized around four main layers:

- Domain
- Application
- Infrastructure
- Presentation

### 6.1 Domain Layer

The domain layer contains core application models, business concepts, and abstractions.

Responsibilities include:

- Task models and types.
- Task status and priority values.
- Authentication user models.
- Repository contracts.
- Domain-specific errors.
- Core business rules.

The domain layer is designed to remain independent of framework-specific implementations.

### 6.2 Application Layer

The application layer contains application-specific logic and use cases.

Responsibilities include:

- Coordinating business operations.
- Executing authentication operations.
- Executing task management operations.
- Applying application validation rules.
- Coordinating repository operations.
- Searching, filtering, and sorting tasks.
- Validating profile management operations.

Application logic communicates with external systems through repository abstractions where applicable.

### 6.3 Infrastructure Layer

The infrastructure layer communicates with external services and technologies.

Responsibilities include:

- Implementing repository contracts.
- Communicating with the NestJS REST API.
- Integrating Supabase Auth.
- Managing authentication sessions.
- Performing Prisma database operations.
- Mapping infrastructure data to application models.
- Handling external service errors.

### 6.4 Presentation Layer

The presentation layer handles communication between the application and its users or API clients.

Frontend responsibilities include:

- Pages and layouts.
- UI components.
- React hooks.
- Form inputs and validation feedback.
- Loading and empty states.
- Success and error notifications.
- User interactions.

Backend responsibilities include:

- HTTP controllers.
- Request DTOs.
- Authentication guards.
- HTTP exception handling.
- API response formatting.

## 7. Dependency Direction

Clean Architecture aims to keep business logic independent of external implementation details.

```mermaid
flowchart TD
    P[Presentation]
    I[Infrastructure]
    A[Application]
    D[Domain]

    P --> A
    P --> D
    A --> D
    I --> A
    I --> D
```

The domain layer contains the core application models and contracts.

The application layer uses these models and contracts to perform application operations.

Infrastructure implementations provide access to external services.

Framework-specific configuration and dependency wiring are handled in the outer application layers.

The frontend uses practical dependency composition within its pages, components, and hooks.

Some presentation components and hooks interact directly with infrastructure adapters for framework integration and session management.

This is a pragmatic implementation of Clean Architecture rather than a strictly isolated implementation of every dependency boundary.

## 8. Frontend Architecture

### 8.1 Overview

The frontend is implemented using Next.js App Router, React, TypeScript, and Tailwind CSS.

Authentication and task management functionality are organized into separate feature directories.

### 8.2 Frontend Architecture Diagram

```mermaid
flowchart TD
    P[Next.js Pages and UI Components]
    H[React Hooks]
    A[Application Logic]
    D[Domain Models and Contracts]
    I[Infrastructure Adapters]
    B[NestJS REST API]
    S[Supabase Auth]

    P --> H
    P --> A
    H --> A
    A --> D
    H --> I
    I -.->|Implements Contracts| D
    I --> B
    I --> S
```

### 8.3 Frontend Folder Structure

```text
frontend/
├── public/
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   ├── login/
│   │   └── register/
│   │
│   └── features/
│       ├── auth/
│       │   ├── application/
│       │   ├── domain/
│       │   ├── infrastructure/
│       │   │   └── supabase/
│       │   └── presentation/
│       │       └── components/
│       │
│       └── tasks/
│           ├── application/
│           │   └── utils/
│           ├── domain/
│           ├── infrastructure/
│           │   └── api/
│           └── presentation/
│               ├── components/
│               └── hooks/
│
├── .env.example
├── package.json
└── tsconfig.json
```

The diagram shows the main implemented directories.

### 8.4 Frontend Folder Responsibilities

| Directory | Responsibility |
|---|---|
| src/app | Application routing and page composition |
| features/auth/domain | Authentication models, contracts, and errors |
| features/auth/application | Authentication and profile application logic |
| features/auth/infrastructure/supabase | Supabase authentication implementations |
| features/auth/presentation/components | Authentication and profile UI components |
| features/tasks/domain | Task models, types, and contracts |
| features/tasks/application | Task application logic |
| features/tasks/application/utils | Task filtering and sorting utilities |
| features/tasks/infrastructure/api | Backend REST API communication |
| features/tasks/presentation/components | Task management and dashboard components |
| features/tasks/presentation/hooks | Task state and operation management |

### 8.5 Frontend Routes

| Route | Responsibility |
|---|---|
| /login | User authentication |
| /register | New user registration |
| /dashboard | Protected personal dashboard |

The dashboard is protected through server-side authentication checks and Next.js proxy-based session handling.

## 9. Frontend User Interface

The frontend uses a minimalist light theme with consistent typography, colors, spacing, and responsive layouts.

### Authentication Interface

- Login page.
- Registration page.
- Shared authentication layout.
- Input validation.
- Authentication feedback.

### Dashboard Interface

- Application branding.
- Profile menu.
- Sign-out controls.
- Task statistics.
- Task search.
- Status and priority filters.
- Task sorting.
- Task cards.
- Interactive calendar.
- Scheduled task list.
- Overdue task reminders.
- Overall completion progress.

### Task Management Interface

- Create task form.
- Edit task form.
- Task details modal.
- Delete confirmation modal.
- Task status controls.
- Priority indicators.

### Profile Interface

- Display name management.
- Password change functionality.
- Current password validation through the authentication provider.

### Responsive Design

The application supports desktop and mobile layouts.

Desktop layouts use separate calendar and task management sections.

Smaller screen layouts adapt to available screen space and support normal page scrolling.

## 10. Frontend State Management

The frontend uses React state and custom hooks to manage application state.

The task management hook coordinates:

- Task retrieval.
- Task creation.
- Task updates.
- Task deletion.
- Loading state.
- Submission state.
- Success messages.
- Error messages.
- Invalid session recovery.

Search, filtering, sorting, selected calendar dates, and modal visibility are managed within the frontend.

Task searching, filtering, sorting, and dashboard statistics are calculated from the authenticated user's retrieved tasks.

The current implementation does not require an external global state management library.

## 11. Backend Architecture

### 11.1 Overview

The backend is implemented using NestJS, TypeScript, Prisma ORM, and Supabase Auth.

The backend uses a modular monolith architecture with separate authentication and task management modules.

### 11.2 Backend Architecture Diagram

```mermaid
flowchart TD
    F[Next.js Frontend]
    G[Authentication Guard]
    C[Task Controller]
    U[Application Use Cases]
    D[Domain Models]
    R[Repository Contract]
    I[Prisma Repository]
    P[Prisma ORM]
    DB[(Supabase PostgreSQL)]
    A[Supabase Auth]

    F --> G
    G --> A
    G --> C
    C --> U
    U --> D
    U --> R
    I -.->|Implements| R
    I --> P
    P --> DB
```

The authentication guard verifies user identity before protected task operations are executed.

Controllers receive HTTP requests and call the appropriate application use cases.

Application use cases coordinate business operations through repository abstractions.

The Prisma repository performs the required database operations.

NestJS dependency injection connects application use cases with their infrastructure implementations.

### 11.3 Backend Folder Structure

```text
backend/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│       ├── 20261208_init_tasks/
│       │   └── migration.sql
│       └── migration_lock.toml
│
├── src/
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── application/
│   │   │   ├── domain/
│   │   │   ├── infrastructure/
│   │   │   │   └── supabase/
│   │   │   └── presentation/
│   │   │       └── guards/
│   │   │
│   │   └── tasks/
│   │       ├── application/
│   │       ├── domain/
│   │       ├── infrastructure/
│   │       │   └── persistence/
│   │       └── presentation/
│   │           └── dto/
│   │
│   └── shared/
│       ├── infrastructure/
│       │   └── database/
│       └── presentation/
│           └── filters/
│
├── .env.example
├── prisma7.config.ts
├── package.json
└── tsconfig.json
```

The generated Prisma Client directory and individual source files are omitted from this simplified structure.

### 11.4 Backend Folder Responsibilities

| Directory | Responsibility |
|---|---|
| modules/auth/domain | Authentication domain models and contracts |
| modules/auth/application | Authentication application logic |
| modules/auth/infrastructure/supabase | Supabase token verification |
| modules/auth/presentation | Authentication HTTP interface |
| modules/auth/presentation/guards | Protected API request handling |
| modules/tasks/domain | Task models and business abstractions |
| modules/tasks/application | Task management use cases |
| modules/tasks/infrastructure/persistence | Prisma repository implementation |
| modules/tasks/presentation | Task API controllers |
| modules/tasks/presentation/dto | Request validation |
| shared/infrastructure/database | Shared Prisma database integration |
| shared/presentation/filters | Global HTTP exception handling |
| prisma | Database schema and migrations |

## 12. Authentication Architecture

Authentication is managed using Supabase Auth.

Supabase Auth provides:

- User registration.
- Email and password authentication.
- Access tokens.
- Refresh tokens.
- Authentication sessions.
- Password storage and verification.
- User metadata management.

The backend does not implement a separate password storage system or token issuance mechanism.

### 12.1 Authentication Flow

```mermaid
sequenceDiagram
    actor User
    participant UI as Next.js Frontend
    participant Auth as Supabase Auth
    participant API as NestJS Backend
    participant DB as PostgreSQL

    User->>UI: Enter login credentials
    UI->>Auth: Authenticate user
    Auth-->>UI: Authentication session
    UI->>API: Request tasks with access token
    API->>Auth: Verify user identity
    Auth-->>API: Verified user
    API->>DB: Retrieve user-owned tasks
    DB-->>API: Personal task records
    API-->>UI: JSON response
    UI-->>User: Display dashboard
```

### 12.2 Session Management

The frontend uses Supabase session management and Next.js server-side authentication integration.

The access token is included in protected backend API requests using the Authorization header.

Supabase manages access and refresh tokens.

Automatic access-token refresh is supported through the authentication integration, but dedicated end-to-end verification remains outstanding.

### 12.3 Logout

When a user signs out, the authentication provider handles session termination.

The application redirects the user to the login page.

Protected dashboard access requires an authenticated session.

### 12.4 Invalid and Revoked Session Handling

Invalid or revoked authentication sessions are handled separately from temporary authentication service failures.

```mermaid
flowchart TD
    A[Protected API Request]
    B[Verify Access Token]
    C{Authentication Result}
    D[Continue Request]
    E[Return HTTP 401]
    F[Return HTTP 503]
    G[Clear Task State]
    H[Attempt Local Sign Out]
    I[Redirect to Login]
    J[Display Temporary Error]

    A --> B
    B --> C
    C -->|Valid Session| D
    C -->|Invalid or Missing Session| E
    C -->|Unexpected Service Failure| F
    E --> G
    G --> H
    H --> I
    F --> J
```

The frontend task repository identifies authentication failures and communicates them through a dedicated session-expired error.

The task management hook handles invalid sessions by clearing task state, attempting local session cleanup, and redirecting the user to the login page.

Temporary network and service failures do not automatically trigger logout.

This prevents normal connectivity problems from being incorrectly treated as invalid authentication sessions.

The session recovery implementation was integrated through pull request #6.

## 13. Authorization and Task Ownership

Authentication verifies the identity of the user.

Authorization determines whether the authenticated user can access a particular resource.

Every protected task request requires a valid access token.

The backend obtains the authenticated user ID from the verified identity.

A user ID supplied by the frontend is not trusted as the task owner.

| Operation | Ownership Rule |
|---|---|
| Create Task | Assign the authenticated user as the owner |
| Get Tasks | Retrieve only tasks belonging to the user |
| Get Task Details | Match task ID and authenticated user ID |
| Update Task | Match task ID and authenticated user ID |
| Delete Task | Match task ID and authenticated user ID |

Ownership restrictions are included in database queries.

Task updates and deletions use ownership conditions within the database operation.

Requests for nonexistent or other users' tasks return HTTP 404 Not Found.

Frontend route protection does not replace backend authorization.

## 14. Database Architecture

TaskFlow uses Supabase PostgreSQL as its database.

User authentication records are managed by Supabase Auth.

Task records are stored in the application task table.

Each user can own multiple tasks.

Each task belongs to one authenticated user.

### 14.1 Database Relationship

```mermaid
erDiagram
    AUTH_USERS ||--o{ TASKS : owns

    AUTH_USERS {
        uuid id PK
    }

    TASKS {
        uuid id PK
        uuid user_id FK
        string title
        string description
        enum status
        enum priority
        date due_date
        timestamp created_at
        timestamp updated_at
    }
```

This diagram represents the logical database relationship.

The detailed ERD is available at:

[Database ERD](diagrams/database-erd.svg)

### 14.2 Prisma Integration

Prisma ORM provides structured and type-safe database access.

The backend uses:

- Prisma Client.
- PostgreSQL database adapter.
- Database migrations.
- Repository implementations.
- Shared database configuration.

The database configuration is maintained in `prisma7.config.ts`.

The initial database migration is maintained in:

`backend/prisma/migrations/20261208_init_tasks/migration.sql`

### 14.3 Database Security

The task table uses ownership relationships and database constraints.

Row Level Security is enabled, and direct access through public API roles is restricted.

The backend uses its own database connection through Prisma.

Because privileged database connections may bypass Row Level Security, the backend explicitly enforces ownership conditions.

Database credentials remain on the backend and are not exposed to frontend code.

For further details, refer to [Database Design](database-design.md).

## 15. Task Management Workflow

### 15.1 Task Creation

```mermaid
sequenceDiagram
    actor User
    participant UI as Next.js Frontend
    participant API as NestJS API
    participant UC as Create Task Use Case
    participant Repo as Task Repository
    participant DB as PostgreSQL

    User->>UI: Submit task form
    UI->>API: POST task data and access token
    API->>API: Verify identity and validate input
    API->>UC: Execute with authenticated user ID
    UC->>Repo: Create user-owned task
    Repo->>DB: Insert task through Prisma
    DB-->>Repo: Saved task
    Repo-->>UC: Operation result
    UC-->>API: Created task
    API-->>UI: HTTP 201 response
    UI-->>User: Display updated task list
```

### 15.2 Task Retrieval

The backend verifies the authenticated user and retrieves only tasks belonging to that user.

The frontend displays the retrieved tasks and applies local searching, filtering, sorting, and dashboard calculations.

### 15.3 Task Update

The frontend submits the selected task fields through a PATCH request.

The backend validates the request and updates the task only if the task ID and authenticated user ID match.

### 15.4 Task Deletion

The frontend requests confirmation before deleting a task.

The backend deletes the record only when the authenticated user owns the selected task.

The frontend updates its task state after a successful operation.

## 16. REST API Communication

The frontend and backend communicate using REST APIs and JSON request-response formats.

### API Configuration

| Property | Value |
|---|---|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:3001 |
| API Base URL | http://localhost:3001/api |
| Authentication | JWT Bearer Token |
| Data Format | JSON |

### API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api | Basic server availability check |
| GET | /api/auth/me | Retrieve authenticated user identity |
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Retrieve personal tasks |
| GET | /api/tasks/:id | Retrieve task details |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

Authentication, registration, profile changes, and password management are handled through Supabase Auth.

For detailed request and response specifications, refer to [REST API Design](api-design.md).

## 17. Input Validation

Frontend validation provides immediate feedback to users.

Backend validation enforces API requirements independently of the frontend.

| Field | Validation |
|---|---|
| Title | Required, non-blank, maximum 150 characters |
| Description | Optional, maximum 2000 characters |
| Status | Supported task status values |
| Priority | Supported task priority values |
| Due Date | Optional valid date |
| Task ID | Valid UUID |

Supported task statuses:

- PENDING
- IN_PROGRESS
- COMPLETED

Supported priorities:

- LOW
- MEDIUM
- HIGH

Unknown or restricted request fields are rejected by backend validation.

The frontend cannot directly change task ownership or system-managed timestamps.

## 18. Error Handling

### Frontend Error Handling

The frontend handles:

- Invalid form inputs.
- Authentication errors.
- Invalid and revoked sessions.
- Network failures.
- API request failures.
- Loading and empty states.
- Success and error notifications.

### Backend Error Handling

The backend uses HTTP exceptions and a global exception filter to provide consistent error responses.

| Status Code | Purpose |
|---|---|
| 200 | Successful operation |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Missing or invalid authentication |
| 404 | Resource not found or not owned |
| 500 | Unexpected backend error |
| 503 | Temporary service unavailability |

Sensitive internal error information should not be exposed to API clients.

Authentication failures are distinguished from unexpected external service failures.

## 19. Security Considerations

The application includes the following security measures:

- Managed authentication through Supabase Auth.
- Authentication checks on protected frontend routes.
- Bearer token verification on protected API requests.
- Backend-enforced task ownership.
- Request DTO validation.
- Restricted task update fields.
- Prisma ORM database access.
- Row Level Security configuration.
- Restricted direct access to task records.
- Environment-based configuration.
- CORS configuration.
- Safe HTTP exception handling.
- Invalid and revoked session recovery.
- Git ignore rules for environment files.

The actual environment files are not included among the currently tracked Git files.

Example environment files are provided without database credentials.

Dependency security findings remain an outstanding concern and require compatible remediation before production deployment.

## 20. Testing and Verification

Testing activities include:

- Manual functional testing.
- REST API testing.
- Multi-user access control testing.
- Authentication testing.
- Network failure testing.
- Browser compatibility testing.
- Responsive interface testing.
- TypeScript verification.
- Linting.
- Production build verification.
- Dependency security audits.

### Automated Testing

The backend uses Vitest.

The existing automated test verifies the basic root controller response.

Comprehensive automated domain, application, and integration test coverage is not included in the current implementation.

### Latest Build Verification

The following checks passed during the authentication bug-fix verification:

| Check | Result |
|---|---|
| Frontend TypeScript | Passed |
| Frontend lint | Passed |
| Frontend build | Passed |
| Backend TypeScript | Passed |
| Backend lint | Passed |
| Backend automated test | 1 test passed |
| Backend build | Passed |

Dedicated automatic token refresh testing remains outstanding.

## 21. Deployment Architecture

The current application is configured for local execution.

```mermaid
flowchart LR
    U[Local Browser]
    F[Next.js - Port 3000]
    B[NestJS - Port 3001]
    A[Supabase Auth]
    D[(Supabase PostgreSQL)]

    U --> F
    F --> B
    F --> A
    B --> A
    B --> D
```

The frontend and backend run as separate local processes.

Supabase Auth and PostgreSQL are hosted externally by Supabase.

Production application hosting is not included in the assignment scope.

## 22. Overall Project Structure

```text
TaskFlow/
├── frontend/
├── backend/
├── docs/
│   ├── diagrams/
│   │   └── database-erd.svg
│   ├── requirements.md
│   ├── project-plan.md
│   ├── architecture.md
│   ├── database-design.md
│   └── api-design.md
├── .gitignore
└── README.md
```

The frontend and backend are maintained within a single GitHub repository.

Each application has its own dependencies, configuration, and execution commands.

## 23. Architectural Decisions

| Decision | Justification |
|---|---|
| Clean Architecture | Improves separation of concerns and maintainability |
| Modular Monolith | Avoids unnecessary complexity |
| Feature-Based Structure | Groups related functionalities |
| REST API | Provides clear application communication |
| Repository Pattern | Separates application logic from data access |
| Dependency Injection | Connects application operations with implementations |
| Supabase Auth | Avoids custom password and token management |
| Prisma ORM | Provides structured database access |
| React State and Hooks | Provides sufficient state management for the project |
| Client-Side Filtering | Keeps the implementation simple for small task lists |
| Single Repository | Simplifies individual project management |
| Local Execution | Meets the application demonstration requirements |

## 24. Architecture Constraints

- Next.js and NestJS are the required application frameworks.
- Supabase PostgreSQL and Prisma ORM are used for persistent storage.
- Clean Architecture principles are applied to both applications.
- The application is maintained as an individual development project.
- Application source code must be developed manually according to assignment requirements.
- AI assistance is restricted to learning and planning according to assignment requirements.
- Sensitive credentials must not be committed to version control.
- Architecture decisions must remain appropriate for the application scope.

## 25. Known Limitations

- Comprehensive automated test coverage is not available.
- Automatic access-token refresh requires dedicated verification.
- Some frontend presentation logic directly integrates infrastructure adapters.
- Server-side pagination is not implemented.
- Searching, filtering, and sorting are performed on the frontend.
- Email confirmation was disabled during the earlier testing report. Current verification requires it to be enabled.
- Backend dependency security vulnerabilities remain outstanding.
- Production deployment and monitoring are not included.

The dependency audit performed on December 14, 2026, reported ten backend vulnerabilities, including five high-severity findings.

The backend production dependency audit reported three high-severity findings.

Forced dependency remediation was not applied because the proposed changes could introduce breaking dependency versions.

Further security remediation is required before production use.

## 26. Future Improvements

Potential future architectural improvements include:

- More comprehensive automated unit and integration tests.
- Stronger frontend dependency isolation.
- Centralized application dependency composition.
- Server-side pagination and filtering.
- Production authentication configuration.
- Compatible dependency security remediation.
- Application monitoring and logging.
- Production deployment configuration.

## 27. Conclusion

TaskFlow implements a full-stack personal task management application using a client-server architecture, feature-based organization, and Clean Architecture principles.

The application separates user interface responsibilities, application logic, authentication integration, and database access.

The modular structure supports maintainability while avoiding unnecessary complexity.

The current architecture meets the core functional objectives of the application and provides a foundation for future testing, security improvements, and production development.

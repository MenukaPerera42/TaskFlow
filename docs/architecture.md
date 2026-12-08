# TaskFlow – System Architecture Design

## 1. Introduction

TaskFlow is a personal task management web application developed as part of the KangaroTech Software Engineering Internship Training Programme.

The application allows registered users to securely create, view, update, and delete their personal tasks.

I plan to follow Clean Architecture principles in both frontend and backend development to maintain a clear separation of responsibilities and improve code quality, maintainability, security, and testability.

## 2. Architecture Objectives

The main objectives of my architecture design are:

- Separate business logic from frameworks and external technologies.
- Maintain a clear separation between frontend, backend, and database responsibilities.
- Develop reusable and maintainable application components.
- Protect user accounts and personal task information.
- Support independent testing of important business logic.
- Reduce unnecessary dependencies between application components.
- Allow future improvements without major changes to the core business logic.
- Avoid unnecessary architectural complexity.

## 3. Selected Architecture

| Architecture | Purpose |
|---|---|
| Client-Server Architecture | Communication between frontend and backend |
| Clean Architecture | Internal organization of frontend and backend |
| Modular Monolith | Organization of backend functionalities |
| REST API | Communication between frontend and backend |
| Feature-Based Structure | Organization of authentication and task management features |

I selected these approaches because TaskFlow is a small full-stack application with a limited development period.

A modular monolith allows me to maintain authentication and task management within a single backend application while keeping their responsibilities separate.

Microservices are not required for the current project scope.

## 4. Technology Stack

| Technology | Responsibility |
|---|---|
| Next.js | Frontend application and user interface |
| NestJS | Backend API and server-side application logic |
| Supabase PostgreSQL | Persistent data storage |
| Supabase Auth | User authentication and session management |
| Prisma ORM | Backend database access |
| TypeScript | Type-safe application development |
| Git and GitHub | Version control and source code management |

Supabase Auth is my proposed authentication solution. It reduces the need to implement password management and token issuance from the beginning.

## 5. High-Level System Architecture

```mermaid
flowchart TD
    U[User / Web Browser]
    F[Next.js Frontend]
    A[Supabase Auth]
    B[NestJS Backend REST API]
    P[Prisma ORM]
    D[(Supabase PostgreSQL)]

    U --> F
    F <-->|Authentication and sessions| A
    F <-->|REST API, JSON and access token| B
    B -.->|Verify authentication token| A
    B <--> P
    P <--> D
```

The user interacts with the application through the Next.js frontend.

Supabase Auth manages user registration, login, and authentication sessions.

The frontend sends task management requests to the NestJS backend using REST APIs.

The backend verifies the authenticated user, validates the request, executes the required business logic, and communicates with the PostgreSQL database through Prisma ORM.

The frontend does not directly access task records in the database.

## 6. Clean Architecture Principles

I plan to organize the frontend and backend using four main layers:

1. Domain Layer
2. Application Layer
3. Infrastructure Layer
4. Presentation Layer

Each layer has a separate responsibility.

### 6.1 Domain Layer

The domain layer contains the core business concepts and rules of the application.

Responsibilities:

- Define domain entities.
- Define task status and priority values.
- Maintain core business rules.
- Define domain-related types.
- Remain independent of external frameworks.

The domain layer will not depend on Next.js, NestJS, Prisma, or Supabase SDKs.

### 6.2 Application Layer

The application layer contains application-specific logic and use cases.

Responsibilities:

- Define application use cases.
- Define repository interfaces.
- Coordinate domain operations.
- Define application input and output models.
- Apply application-specific authorization rules.
- Communicate with external systems through abstractions.

Example use cases:

- Register User
- Login User
- Logout User
- Create Task
- Get Tasks
- Get Task Details
- Update Task
- Delete Task

### 6.3 Infrastructure Layer

The infrastructure layer contains implementations that communicate with external technologies and services.

Responsibilities:

- Implement repository interfaces.
- Configure database access.
- Communicate with REST APIs.
- Integrate Supabase Auth.
- Implement Prisma database operations.
- Map external data into application and domain models.

External technology details will remain outside the core business logic.

### 6.4 Presentation Layer

The presentation layer handles communication between users or API clients and the application.

Frontend responsibilities:

- Display pages and layouts.
- Display task information.
- Handle user interactions.
- Collect form input.
- Display loading, empty, success, and error states.

Backend responsibilities:

- Receive HTTP requests.
- Validate incoming request data.
- Authenticate and authorize requests.
- Call application use cases.
- Return appropriate HTTP responses.

## 7. Dependency Rule

The dependencies between application layers will follow Clean Architecture principles.

```mermaid
flowchart TD
    P[Presentation Layer]
    I[Infrastructure Layer]
    A[Application Layer]
    D[Domain Layer]

    P --> A
    I --> A
    A --> D
    I --> D
```

The domain layer is the innermost layer and does not depend on external frameworks.

The application layer depends on domain models and defines abstractions for external operations.

Infrastructure implementations depend on inner-layer contracts.

The presentation layer communicates with application use cases.

Framework-specific configuration and dependency wiring will be handled in the outer application structure.

## 8. Frontend Architecture

### 8.1 Frontend Responsibilities

The Next.js frontend will be responsible for:

- User registration and login interfaces.
- Authentication session handling.
- Protected dashboard navigation.
- Displaying personal tasks.
- Task creation and editing forms.
- Individual task details.
- Task deletion controls.
- Responsive layouts.
- Frontend input validation.
- Loading, empty, and error states.
- Success and failure feedback.
- Communication with the NestJS API.

### 8.2 Frontend Architecture Diagram

```mermaid
flowchart TD
    P[Next.js Pages and UI Components]
    A[Frontend Application Use Cases]
    D[Domain Models]
    R[Repository Interfaces]
    I[Infrastructure Adapters]
    B[NestJS REST API]
    S[Supabase Auth]

    P --> A
    A --> D
    A --> R
    I -.->|Implements| R
    I --> D
    I --> B
    I --> S
```

The UI components will call application functions or use cases to perform application operations.

The application layer will use interfaces instead of directly depending on HTTP clients or Supabase SDKs.

The infrastructure layer will implement those interfaces and communicate with external services.

### 8.3 Proposed Frontend Folder Structure

```text
frontend/
├── public/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── (protected)/
│   │   │   └── dashboard/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── features/
│   │   ├── auth/
│   │   │   ├── domain/
│   │   │   ├── application/
│   │   │   │   ├── ports/
│   │   │   │   └── use-cases/
│   │   │   ├── infrastructure/
│   │   │   └── presentation/
│   │   │       ├── components/
│   │   │       └── hooks/
│   │   │
│   │   └── tasks/
│   │       ├── domain/
│   │       ├── application/
│   │       │   ├── ports/
│   │       │   └── use-cases/
│   │       ├── infrastructure/
│   │       └── presentation/
│   │           ├── components/
│   │           └── hooks/
│   │
│   ├── shared/
│   │   ├── components/
│   │   ├── types/
│   │   ├── utils/
│   │   └── config/
│   │
│   └── composition/
│
├── .env.example
├── package.json
└── tsconfig.json
```

### 8.4 Frontend Folder Responsibilities

| Folder | Responsibility |
|---|---|
| app | Next.js routing, pages, layouts, and route-level composition |
| features/auth | Authentication-related functionality |
| features/tasks | Task management functionality |
| domain | Feature-specific models and business rules |
| application | Use cases and repository interfaces |
| infrastructure | API and authentication service implementations |
| presentation | Feature components, forms, and hooks |
| shared | Common reusable components and utilities |
| composition | Connecting use cases with infrastructure implementations |

The Next.js app directory will remain focused on routing and page composition.

Feature-specific logic will be maintained inside the relevant feature folders.

## 9. Backend Architecture

### 9.1 Backend Responsibilities

The NestJS backend will be responsible for:

- Verifying authenticated users.
- Protecting task management APIs.
- Enforcing task ownership.
- Processing task CRUD operations.
- Validating incoming requests.
- Executing application use cases.
- Applying business rules.
- Managing database operations through Prisma.
- Handling application errors.
- Returning appropriate HTTP responses.

### 9.2 Backend Architecture Diagram

```mermaid
flowchart TD
    F[Next.js Frontend]
    G[Authentication Guard]
    C[NestJS Task Controller]
    U[Application Use Cases]
    E[Domain Entities]
    R[Task Repository Interface]
    I[Prisma Repository Implementation]
    P[Prisma ORM]
    D[(PostgreSQL)]

    F --> G
    G --> C
    C --> U
    U --> E
    U --> R
    I -.->|Implements| R
    I --> P
    P --> D
```

The authentication guard will verify the user before protected task operations are processed.

The controller will receive the request and call the appropriate application use case.

The use case will apply business rules and communicate with the repository through an interface.

The Prisma repository implementation will handle the actual database operations.

NestJS dependency injection will connect application use cases with their required infrastructure implementations.

### 9.3 Proposed Backend Folder Structure

```text
backend/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│
├── src/
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── domain/
│   │   │   ├── application/
│   │   │   │   └── ports/
│   │   │   ├── infrastructure/
│   │   │   ├── presentation/
│   │   │   │   └── guards/
│   │   │   └── auth.module.ts
│   │   │
│   │   └── tasks/
│   │       ├── domain/
│   │       │   ├── entities/
│   │       │   └── enums/
│   │       ├── application/
│   │       │   ├── ports/
│   │       │   └── use-cases/
│   │       ├── infrastructure/
│   │       │   ├── repositories/
│   │       │   └── mappers/
│   │       ├── presentation/
│   │       │   ├── controllers/
│   │       │   └── dto/
│   │       └── tasks.module.ts
│   │
│   ├── shared/
│   │   ├── errors/
│   │   ├── filters/
│   │   └── utils/
│   │
│   ├── infrastructure/
│   │   ├── database/
│   │   └── config/
│   │
│   ├── app.module.ts
│   └── main.ts
│
├── test/
├── .env.example
├── package.json
└── tsconfig.json
```

### 9.4 Backend Folder Responsibilities

| Folder | Responsibility |
|---|---|
| modules/auth | Authentication and access control |
| modules/tasks | Task management functionality |
| domain/entities | Core business entities |
| domain/enums | Task status and priority values |
| application/ports | Interfaces for external operations |
| application/use-cases | Application-specific business operations |
| infrastructure/repositories | Repository implementations |
| infrastructure/mappers | Conversion between domain and database models |
| presentation/controllers | REST API endpoints |
| presentation/dto | HTTP request and response data structures |
| presentation/guards | Authentication and access protection |
| shared/errors | Common application errors |
| shared/filters | HTTP exception handling |
| infrastructure/database | Prisma configuration and database access |
| prisma | Database schema and migration files |
| test | Application testing |

## 10. Authentication Architecture

I plan to use Supabase Auth for user authentication.

Supabase Auth will manage:

- User account registration.
- Email and password authentication.
- Access tokens.
- Refresh tokens.
- Authentication sessions.
- Password storage and verification.

### 10.1 Authentication Flow

```mermaid
sequenceDiagram
    actor User
    participant Frontend as Next.js
    participant Auth as Supabase Auth
    participant Backend as NestJS
    participant DB as PostgreSQL

    User->>Frontend: Enter login credentials
    Frontend->>Auth: Authenticate user
    Auth-->>Frontend: Authentication session
    Frontend->>Backend: Request tasks with access token
    Backend->>Auth: Verify access token
    Auth-->>Backend: Verified user identity
    Backend->>DB: Retrieve user's tasks through Prisma
    DB-->>Backend: Personal tasks
    Backend-->>Frontend: Task response
    Frontend-->>User: Display personal dashboard
```

### 10.2 Authorization

Authentication identifies the user.

Authorization determines which resources the authenticated user is allowed to access.

Every protected task API request must contain a valid access token.

The backend must obtain the user identity from the verified token rather than trusting a user ID supplied by the frontend.

Every task operation must enforce task ownership.

Users must not be able to read, update, or delete tasks belonging to other users.

Frontend route protection improves the user experience, but backend authorization is responsible for protecting task data.

## 11. Database Access Architecture

Supabase PostgreSQL will store application data.

Prisma ORM will be used by the NestJS backend to communicate with the database.

The database structure will contain task information and references to authenticated user identities.

User authentication records will be managed by Supabase Auth.

The detailed database schema, relationships, constraints, and ER diagram will be defined during the database design stage.

Prisma-specific models will remain within the infrastructure layer.

Database credentials must remain on the backend.

The frontend will not receive database credentials or service-role secrets.

Direct public access to task tables will be restricted. Backend authorization will be enforced even when database connections do not automatically apply end-user Row Level Security policies.

## 12. Task Creation Workflow

```mermaid
sequenceDiagram
    actor User
    participant UI as Next.js Frontend
    participant API as NestJS API
    participant UC as Create Task Use Case
    participant Repo as Repository
    participant DB as PostgreSQL

    User->>UI: Submit task form
    UI->>API: Send task information and token
    API->>API: Verify token and validate request
    API->>UC: Execute with authenticated user ID
    UC->>UC: Apply business rules
    UC->>Repo: Save task
    Repo->>DB: Insert record using Prisma
    DB-->>Repo: Saved record
    Repo-->>UC: Domain task
    UC-->>API: Operation result
    API-->>UI: Successful response
    UI-->>User: Display new task and feedback
```

The same architectural principles will be applied to task retrieval, updating, deletion, and status management.

## 13. API Communication

The frontend and backend will communicate through REST APIs using JSON.

The backend will expose endpoints for the required task management operations.

HTTP methods will be selected according to the operation:

| Method | Purpose |
|---|---|
| GET | Retrieve information |
| POST | Create new information |
| PATCH | Update existing information |
| DELETE | Remove information |

The detailed API endpoints, request formats, response formats, validation rules, and HTTP status codes will be defined during the API design stage.

## 14. Error Handling

The application will provide appropriate error handling at different layers.

Frontend error handling will include:

- Invalid form input.
- Authentication failures.
- Network failures.
- Loading states.
- Empty states.
- API error messages.

Backend error handling will include:

- Invalid requests.
- Missing or invalid authentication tokens.
- Unauthorized resource access.
- Task not found.
- Business rule violations.
- Database operation failures.

Internal error details, stack traces, and sensitive information must not be exposed to users.

## 15. Security Considerations

The following security measures will be applied:

- Use managed authentication instead of storing plain-text passwords.
- Verify access tokens on protected backend requests.
- Enforce task ownership for every task operation.
- Validate user input on the backend.
- Use Prisma ORM for database operations.
- Restrict direct public access to personal task data.
- Store sensitive configuration in environment variables.
- Prevent database credentials from being exposed to the frontend.
- Configure appropriate CORS rules.
- Avoid logging passwords, tokens, and other sensitive information.
- Maintain a proper .gitignore file.
- Include .env.example files without actual secrets.

The logout implementation will clear the user's application session. Token expiry and revocation behavior will be reviewed during authentication design.

## 16. Testing Strategy

Clean Architecture will help me test business logic independently of external technologies.

The proposed testing strategy includes:

### Unit Testing

- Domain business rules.
- Task validation rules.
- Application use cases.
- Task ownership behavior.

### Integration Testing

- Authentication token verification.
- Repository implementations.
- Database interactions.
- REST API functionality.

### Functional Testing

- User registration and login.
- Task creation, viewing, updating, and deletion.
- Task status and priority management.
- Unauthorized task access.
- Loading, empty, and error states.
- Responsive frontend behavior.

## 17. Overall Project Structure

```text
TaskFlow/
├── frontend/
├── backend/
├── docs/
│   ├── requirements.md
│   ├── project-plan.md
│   ├── architecture.md
│   ├── database-design.md
│   ├── api-design.md
│   ├── frontend-design.md
│   └── git-workflow.md
├── .gitignore
└── README.md
```

The frontend and backend will be maintained in a single GitHub repository.

Each application will have its own dependencies, configuration, and execution commands.

The docs directory will contain the technical planning and design documentation.

## 18. Architectural Decisions and Justifications

| Decision | Reason |
|---|---|
| Clean Architecture | Separates business logic from external technologies |
| Modular Monolith | Reduces complexity for a small application |
| Feature-Based Structure | Keeps related functionalities together |
| REST API | Provides clear frontend and backend communication |
| Repository Pattern | Separates database access from application logic |
| Dependency Injection | Supports replaceable implementations and testing |
| Supabase Auth | Reduces authentication implementation complexity |
| Prisma ORM | Provides structured and type-safe database access |
| Single Repository | Simplifies individual project management |
| Local Execution | Meets the confirmed delivery requirements |

## 19. Architecture Constraints

- Next.js and NestJS must remain part of the implementation.
- Supabase PostgreSQL and Prisma ORM must be used.
- Clean Architecture must be applied to both applications.
- Application source code must be written manually.
- AI tools may only be used for learning and planning.
- Development must be completed individually.
- Sensitive credentials must not be committed to GitHub.
- The architecture must remain appropriate for the project size and deadline.

## 20. Pending Technical Decisions

The following details will be finalized in the next design stages:

- Database schema and relationships.
- Task field constraints and default values.
- Authentication configuration and session settings.
- API request and response specifications.
- UI component design.
- Frontend state management.
- Environment variable configuration.
- Detailed Git workflow.

## Frontend UI Plan

The application will have a simple, clean, and responsive interface.

### Pages

- Login page
- Registration page
- Personal task dashboard

### Main Components

- Navigation and logout
- Task list
- Task details
- Create and edit task form
- Delete confirmation
- Status and priority labels
- Loading, empty, and error states
- Success and error messages

### Design Approach

The interface will use a minimalist light theme with
simple navigation, clear typography, and consistent spacing.

The frontend will follow Clean Architecture and communicate
with the NestJS backend through REST APIs.

The layout will support desktop and mobile devices.

## 21. Conclusion

This architecture provides a structured foundation for the TaskFlow application.

By applying Clean Architecture principles, I aim to maintain independent business logic, clear responsibilities, secure data access, and maintainable code.

I will follow this design during implementation while avoiding unnecessary complexity and ensuring that all required functionalities are completed within the assignment deadline.
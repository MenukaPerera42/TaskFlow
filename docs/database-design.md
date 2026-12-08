# TaskFlow – Database Design

## 1. Introduction

TaskFlow is a personal task management application that allows registered users to create, view, update, and delete their personal tasks.

I plan to use Supabase PostgreSQL as the relational database and Prisma ORM to manage database operations through the NestJS backend.

The database will be designed to maintain data accuracy, security, task ownership, and efficient data retrieval.

## 2. Database Design Objectives

The main objectives of my database design are:

- Store task information reliably.
- Maintain user and task relationships.
- Allow users to manage only their own tasks.
- Prevent unauthorized access to personal information.
- Maintain data integrity using database constraints.
- Support efficient CRUD operations.
- Avoid unnecessary data duplication.
- Maintain a simple and scalable database structure.
- Follow Clean Architecture principles.

## 3. Database Technologies

| Technology | Purpose |
|---|---|
| PostgreSQL | Relational database management |
| Supabase | Hosted PostgreSQL database |
| Supabase Auth | User authentication and account management |
| Prisma ORM | Database access through the NestJS backend |

Supabase Auth will manage user accounts, authentication credentials, and authentication sessions.

Prisma ORM will be used to access application task data.

## 4. Database Entities

The initial database design contains two main entities.

| Entity | Database Table | Responsibility |
|---|---|---|
| User | auth.users | Stores authenticated user accounts |
| Task | public.tasks | Stores personal task information |

The auth.users table is managed by Supabase Auth.

The public.tasks table will be managed by the application.

A separate application user table is not required because the current application does not require additional user profile information.

## 5. User Entity

### Table: auth.users

The User entity represents a registered application user.

Supabase Auth manages this table automatically.

The following fields are relevant to the application design:

| Field | Data Type | Description |
|---|---|---|
| id | UUID | Unique user identifier and primary key |
| email | VARCHAR | User email address |
| created_at | TIMESTAMPTZ | User account creation timestamp |

These are selected fields from the existing Supabase Auth table, not its complete schema.

The application will use the authenticated user's ID to identify the owner of each task.

I will not manually create or modify the internal Supabase Auth user table.

Password storage, password verification, and authentication sessions will be managed by Supabase Auth.

## 6. Task Entity

### Table: public.tasks

The Task entity represents a personal task created by an authenticated user.

| Field | PostgreSQL Type | Required | Description |
|---|---|---|---|
| id | UUID | Yes | Unique task identifier |
| user_id | UUID | Yes | Identifier of the task owner |
| title | VARCHAR(150) | Yes | Task title |
| description | TEXT | No | Additional task information |
| status | ENUM | Yes | Current task status |
| priority | ENUM | Yes | Task priority |
| due_date | DATE | No | Expected completion date |
| created_at | TIMESTAMPTZ | Yes | Task creation timestamp |
| updated_at | TIMESTAMPTZ | Yes | Most recent update timestamp |

### 6.1 Default Values

| Field | Default Value |
|---|---|
| id | Automatically generated UUID |
| status | PENDING |
| priority | MEDIUM |
| description | NULL |
| due_date | NULL |
| created_at | Current timestamp |
| updated_at | Current timestamp on creation |

The updated_at field will also be updated whenever task information is modified through the application.

The user_id field will be assigned using the authenticated user identity verified by the backend.

## 7. Enumeration Design

Enumerations will be used to restrict task status and priority to valid values.

### 7.1 Task Status

| Value | Description |
|---|---|
| PENDING | The task has not been started |
| IN_PROGRESS | The task is currently being worked on |
| COMPLETED | The task has been completed |

The default status will be PENDING.

Users will be allowed to change task status when necessary.

### 7.2 Task Priority

| Value | Description |
|---|---|
| LOW | Low-priority task |
| MEDIUM | Normal-priority task |
| HIGH | High-priority task |

The default priority will be MEDIUM.

These values will be validated by the application and enforced by the database enumeration types.

## 8. Entity Relationship Design

The relationship between User and Task is a one-to-many relationship.

One user can create zero or multiple tasks.

Each task must belong to exactly one registered user.

The user_id field in the tasks table will reference the id field in the Supabase Auth users table.

| Parent Entity | Child Entity | Relationship |
|---|---|---|
| auth.users | public.tasks | One-to-Many |

### 8.1 Entity Relationship Diagram

```mermaid
erDiagram
    AUTH_USERS ||--o{ TASKS : owns

    AUTH_USERS {
        UUID id PK
        VARCHAR email
        TIMESTAMPTZ created_at
    }

    TASKS {
        UUID id PK
        UUID user_id FK
        VARCHAR title
        TEXT description
        ENUM status
        ENUM priority
        DATE due_date
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }
```

AUTH_USERS represents the Supabase-managed auth.users table.

TASKS represents the application-managed public.tasks table.

## 9. Primary Keys and Foreign Keys

### 9.1 Primary Keys

The id field in each entity is the primary key.

UUID values will be used as unique identifiers.

A primary key ensures that each record can be uniquely identified.

### 9.2 Foreign Keys

The user_id field in the tasks table is a foreign key.

It will reference auth.users.id.

The foreign key will maintain the relationship between users and their tasks and prevent tasks from referencing nonexistent user accounts.

### 9.3 Referential Integrity

I propose using cascade deletion for the user-to-task relationship.

If a user account is permanently deleted from Supabase Auth, the associated task records will also be deleted.

User account deletion is not part of the initial application interface.

Deleting an individual task must not delete its owner account.

## 10. Database Constraints and Validation

Database constraints and application validation will be used together to maintain valid task information.

| Field | Constraint or Validation Rule |
|---|---|
| id | Primary key, unique and not null |
| user_id | Foreign key and not null |
| title | Required, non-blank, maximum 150 characters |
| description | Optional, maximum 2,000 characters |
| status | Must contain a valid task status |
| priority | Must contain a valid task priority |
| due_date | Optional and must contain a valid date |
| created_at | Required timestamp |
| updated_at | Required timestamp |

The primary key, foreign key, required fields, maximum title length, and enum values will be enforced by the database.

The non-blank title rule and description length limit will be validated by the backend. Additional database check constraints may be used where appropriate.

Task titles do not need to be unique because users may create tasks with the same title.

Past due dates will be permitted so users can manage overdue tasks.

Users must not be able to change task IDs, task ownership, or creation timestamps through normal update requests.

## 11. Database Index Design

Database indexes will be used to improve the performance of common database queries.

| Index | Fields | Purpose |
|---|---|---|
| Primary key index | id | Retrieve individual tasks efficiently |
| User and creation date index | user_id, created_at | Retrieve and sort a user's personal tasks efficiently |

The primary key index will be created automatically by PostgreSQL.

The composite index will support queries that retrieve tasks belonging to a specific user and sort them by creation date.

Additional indexes involving status or due_date may be added if filtering features are implemented and query performance requires them.

Unnecessary indexes will be avoided because they increase storage requirements and database write operations.

## 12. Database Normalization

I plan to follow basic database normalization principles.

### First Normal Form (1NF)

Each table will contain individual values in its columns.

Multiple tasks will not be stored inside a single user record.

### Second Normal Form (2NF)

Task information will depend on the task's primary key.

### Third Normal Form (3NF)

User account information will not be duplicated inside the tasks table.

The tasks table will store the user ID instead of storing the user's email address or authentication credentials.

This design reduces data duplication and supports data consistency.

## 13. Database Access Architecture

The NestJS backend will communicate with the PostgreSQL database through Prisma ORM.

```mermaid
flowchart TD
    F[Next.js Frontend]
    C[NestJS Controller]
    U[Application Use Case]
    R[Repository Interface]
    I[Prisma Repository]
    P[Prisma ORM]
    D[(Supabase PostgreSQL)]

    F --> C
    C --> U
    U --> R
    I -.->|Implements| R
    I --> P
    P --> D
```

The application use case will communicate with a repository interface.

The Prisma repository implementation will provide database access.

The domain and application layers will not directly depend on Prisma.

The frontend will communicate with the backend through REST APIs instead of directly accessing task records in the database.

## 14. Database Security

### 14.1 Authentication

Supabase Auth will manage user authentication.

The NestJS backend will verify access tokens before processing protected task requests.

### 14.2 Task Ownership

The backend will identify the current user using the verified authentication token.

The backend must not trust a user ID supplied by the frontend.

All task retrieval, update, and deletion operations must be restricted to tasks belonging to the authenticated user.

New tasks must be assigned to the authenticated user.

### 14.3 Row Level Security

Row Level Security will be enabled on the application task table.

Because task management will be handled through NestJS and Prisma, direct task-table access through the Supabase Data API will not be required.

Direct access permissions for public API roles will be restricted.

Prisma database connections do not automatically inherit the authenticated frontend user's Row Level Security context.

Therefore, backend ownership validation will remain mandatory.

The backend database role and permissions will be configured to support the required operations without granting unnecessary privileges.

### 14.4 Credential Management

The following security practices will be followed:

- Database credentials will be stored in backend environment variables.
- Sensitive credentials will never be committed to GitHub.
- Database passwords will not be exposed to the frontend.
- Supabase secret keys will remain in a secure server environment.
- Only appropriate public configuration values will be used in the frontend.
- Actual environment files will be excluded using .gitignore.
- Environment variable names will be documented in .env.example files.
- Sensitive information will not be included in application logs.

## 15. Database Operations

| Operation | Description |
|---|---|
| Create | Insert a task for the authenticated user |
| Read All | Retrieve tasks owned by the authenticated user |
| Read One | Retrieve a specific task belonging to the authenticated user |
| Update | Modify an existing task belonging to the authenticated user |
| Delete | Permanently remove a task belonging to the authenticated user |

Update and delete operations will include ownership conditions to prevent unauthorized modification.

## 16. Date and Time Management

The due_date field will store a calendar date without a time component.

The created_at and updated_at fields will use timezone-aware timestamps.

Application timestamps will be handled consistently using UTC.

The frontend will display timestamps in a suitable user-friendly format.

Task due dates will be displayed without unnecessary timezone conversion to avoid changing the selected calendar date.

## 17. Prisma ORM and Database Management

Prisma ORM will be configured inside the NestJS backend.

The database model will be designed according to the fields and relationships defined in this document.

The application task table will be managed using a version-controlled database schema change process.

Supabase-managed authentication tables will remain under Supabase management.

During project setup, I will confirm the installed Prisma version and select the appropriate method for referencing the externally managed auth.users table.

The migration process must not create, remove, or modify Supabase-managed authentication tables.

Database schema changes will be reviewed before being applied.

Database credentials will be excluded from the repository, but the application schema and relevant migration files will be included.

## 18. Database Naming Conventions

The following naming conventions will be used:

- Database tables will use lowercase plural names.
- Database columns will use snake_case.
- Primary keys will use the name id.
- User foreign keys will use the name user_id.
- Enumeration values will use uppercase names.
- Application properties may use camelCase.

Prisma mapping features will be used where necessary to maintain consistent database and application naming conventions.

## 19. Database Testing

The following scenarios will be tested during implementation.

| Test | Expected Result |
|---|---|
| Create a valid task | Task is stored successfully |
| Create a task without a title | Request is rejected |
| Create a task with an invalid status | Request is rejected |
| Create a task with an invalid priority | Request is rejected |
| Create a task for a nonexistent user | Operation fails |
| Retrieve personal tasks | Only the authenticated user's tasks are returned |
| Access another user's task | Access is denied |
| Update another user's task | Operation is prevented |
| Delete another user's task | Operation is prevented |
| Modify an existing task | Updated information and timestamp are saved |
| Delete a personal task | Task is removed |
| Access tasks directly without permission | Access is denied |
| Database connection failure | Application handles the error appropriately |

## 20. Design Decisions and Justifications

| Decision | Reason |
|---|---|
| PostgreSQL | Supports relational data and database constraints |
| Supabase | Provides hosted PostgreSQL and managed authentication |
| UUID | Provides unique identifiers for users and tasks |
| One-to-Many relationship | A user can own multiple personal tasks |
| Foreign key | Maintains user and task relationships |
| Enum types | Prevent invalid status and priority values |
| Optional description | Allows simple tasks to be created easily |
| Optional due date | Supports tasks without fixed deadlines |
| Composite index | Improves personal task retrieval |
| Hard deletion | Keeps task deletion simple |
| Repository pattern | Separates database logic from business logic |
| Backend ownership validation | Protects personal tasks |
| No additional user table | Avoids unnecessary data duplication |

## 21. Future Improvements

The database may be extended in the future to support:

- Task categories.
- Task labels.
- Recurring tasks.
- Task attachments.
- User profile information.
- Task activity history.
- Soft deletion.

These features are outside the initial project scope.

## 22. Conclusion

This database design provides a simple, secure, and maintainable structure for the TaskFlow application.

The relationship between users and tasks will ensure that each user can manage their own personal tasks.

Database constraints, backend authorization, validation, and appropriate indexes will help maintain data integrity and efficient database operations.

The design will be implemented using Supabase PostgreSQL, Prisma ORM, and Clean Architecture principles.
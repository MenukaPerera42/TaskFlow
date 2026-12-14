
# TaskFlow – Database Design

## 1. Introduction

TaskFlow uses Supabase PostgreSQL to store personal task information and Supabase Auth to manage user accounts.

The NestJS backend communicates with the database through Prisma ORM.

The database design focuses on data integrity, task ownership, security, maintainability, and efficient task management.

## 2. Database Technologies

| Technology | Responsibility |
|---|---|
| PostgreSQL | Relational database management |
| Supabase | Hosted PostgreSQL database |
| Supabase Auth | User account and session management |
| Prisma ORM | Type-safe database access |
| Prisma PostgreSQL Adapter | Database connectivity |

## 3. Database Design Objectives

- Maintain accurate and consistent task information.
- Maintain relationships between users and tasks.
- Protect personal task information.
- Prevent unauthorized task access.
- Support task CRUD operations.
- Avoid unnecessary data duplication.
- Maintain a simple relational database structure.

## 4. Database Entities

| Entity | Database Table | Responsibility |
|---|---|---|
| User | auth.users | Stores authenticated user accounts |
| Task | public.tasks | Stores personal task information |

Supabase Auth manages the user table.

The application manages the tasks table through Prisma ORM.

A separate application user table is not required. Profile display names are stored in Supabase user metadata.

Passwords and authentication sessions are managed by Supabase Auth.

## 5. User Entity

### Table: auth.users

The following fields represent selected properties relevant to the application.

| Field | Data Type | Description |
|---|---|---|
| id | UUID | Unique user identifier |
| email | VARCHAR | Registered email address |
| created_at | TIMESTAMPTZ | Account creation timestamp |
| raw_user_meta_data | JSONB | User metadata, including display name |

These fields do not represent the complete Supabase authentication schema.

The application does not manually manage Supabase authentication tables.

User metadata is not used as a trusted authorization mechanism.

## 6. Task Entity

### Table: public.tasks

| Field | PostgreSQL Type | Required | Description |
|---|---|---|---|
| id | UUID | Yes | Unique task identifier |
| user_id | UUID | Yes | Authenticated task owner |
| title | VARCHAR(150) | Yes | Task title |
| description | TEXT | No | Additional task information |
| status | ENUM | Yes | Task status |
| priority | ENUM | Yes | Task priority |
| due_date | DATE | No | Task deadline |
| created_at | TIMESTAMPTZ | Yes | Creation timestamp |
| updated_at | TIMESTAMPTZ | Yes | Last modification timestamp |

### Default Values

| Field | Default |
|---|---|
| id | Generated UUID |
| status | PENDING |
| priority | MEDIUM |
| description | NULL |
| due_date | NULL |
| created_at | Current timestamp |
| updated_at | Managed creation and modification timestamp |

Task ownership is assigned using the authenticated user identity verified by the backend.

## 7. Enumeration Design

### Task Status

| Value | Description |
|---|---|
| PENDING | Task has not been started |
| IN_PROGRESS | Task is currently being worked on |
| COMPLETED | Task has been completed |

The default status is PENDING.

### Task Priority

| Value | Description |
|---|---|
| LOW | Low-priority task |
| MEDIUM | Normal-priority task |
| HIGH | High-priority task |

The default priority is MEDIUM.

Application validation and database enumeration types restrict unsupported values.

## 8. Entity Relationship Design

The relationship between users and tasks is one-to-many.

- A user can own zero or multiple tasks.
- Each task belongs to exactly one user.
- The task owner is represented by user_id.
- The user_id foreign key references auth.users.id.

### Entity Relationship Diagram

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

The existing database diagram is available at:

[Database ERD](diagrams/database-erd.svg)

## 9. Primary Keys and Foreign Keys

### Primary Keys

UUID values uniquely identify users and tasks.

The primary key prevents duplicate record identifiers.

### Foreign Keys

The user_id field references auth.users.id.

This relationship prevents tasks from referencing nonexistent user accounts.

### Referential Integrity

The user-to-task relationship uses cascade deletion.

When a user account is permanently deleted, its associated task records are deleted.

User account deletion is not exposed through the current application interface.

Deleting an individual task does not delete its owner account.

## 10. Database Constraints and Validation

| Field | Constraint or Validation |
|---|---|
| id | Primary key, unique, required |
| user_id | Foreign key, required |
| title | Required, non-blank, maximum 150 characters |
| description | Optional, maximum 2000 characters |
| status | Valid task status |
| priority | Valid task priority |
| due_date | Optional valid calendar date |
| created_at | Required timestamp |
| updated_at | Required timestamp |

Database constraints enforce record identity, relationships, required fields, column types, and enumeration values.

Backend validation enforces additional application rules, including non-blank titles and description length.

Duplicate task titles are allowed.

Past due dates are allowed so users can manage overdue tasks.

The task owner, identifier, and system-managed timestamps cannot be directly modified through normal task update requests.

## 11. Database Index Design

The database design includes indexes for common task retrieval operations.

| Index | Fields | Purpose |
|---|---|---|
| Primary key index | id | Individual task retrieval |
| User and creation date index | user_id, created_at | Personal task retrieval |

The primary key index is managed by PostgreSQL.

Additional indexes may be considered if server-side filtering or pagination is introduced.

The current frontend performs searching, filtering, and sorting using the retrieved task list.

## 12. Database Normalization

The database design follows basic relational normalization principles.

### First Normal Form

Each column contains an individual value.

Multiple tasks are stored as separate records.

### Second Normal Form

Task information depends on the task primary key.

### Third Normal Form

User account information is not duplicated in the tasks table.

The task record references the user through user_id instead of storing email addresses or authentication credentials.

## 13. Database Access Architecture

```mermaid
flowchart TD
    F[Next.js Frontend]
    C[NestJS Controller]
    U[Application Use Case]
    R[Repository Contract]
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

The frontend communicates with the NestJS backend through REST APIs.

Application use cases communicate with repository contracts.

The Prisma repository performs actual database operations.

The application and domain layers are separated from Prisma-specific persistence logic.

## 14. Prisma Configuration

Prisma is configured inside the NestJS backend.

| Item | Location |
|---|---|
| Prisma Configuration | backend/prisma7.config.ts |
| Database Schema | backend/prisma/schema.prisma |
| Migration Directory | backend/prisma/migrations |
| Initial Migration | 20261208_init_tasks/migration.sql |
| Generated Client | backend/src/generated/prisma |

The generated Prisma Client is not maintained manually.

It can be generated using:

```bash
npx prisma generate --config prisma7.config.ts
```

Existing migrations can be applied using:

```bash
npx prisma migrate deploy --config prisma7.config.ts
```

These commands must be executed from the backend directory using a correctly configured development database.

Database migrations are maintained in version control.

Supabase-managed authentication tables remain under Supabase management.

## 15. Database Security

### Authentication

Supabase Auth manages authenticated user identities.

The backend verifies access tokens before processing protected database operations.

### Task Ownership

All task operations use the authenticated user identity.

| Operation | Ownership Requirement |
|---|---|
| Create | Assign authenticated user as owner |
| Read All | Retrieve only user-owned tasks |
| Read One | Match task ID and user ID |
| Update | Match task ID and user ID |
| Delete | Match task ID and user ID |

Update and delete operations include ownership conditions within the database operation.

### Row Level Security

Row Level Security is enabled on the tasks table.

Direct access through public Supabase API roles is restricted.

The frontend does not directly access the task table.

Privileged Prisma database connections may bypass Row Level Security.

Therefore, backend ownership validation remains mandatory.

### Credential Management

- Database credentials remain in backend environment variables.
- Database passwords must not be exposed to frontend code.
- Actual environment files are excluded from version control.
- Example environment files contain configuration names without actual secrets.
- Supabase publishable keys are distinguished from private credentials.
- Sensitive credentials must not be included in application logs.

The current Git tracking check confirms that only example environment files are tracked.

This does not establish that the entire Git history is free of previously exposed credentials.

## 16. Database Operations

| Operation | Description |
|---|---|
| Create | Insert a new personal task |
| Read All | Retrieve tasks belonging to the user |
| Read One | Retrieve a specific user-owned task |
| Update | Modify selected task fields |
| Delete | Permanently remove a user-owned task |

Task updates also maintain the modification timestamp.

## 17. Date and Time Management

The due_date field stores a calendar date without a time component.

Creation and modification timestamps use timezone-aware timestamp values.

The frontend handles due dates as calendar dates to avoid unnecessary timezone-related date changes.

Calendar and scheduled-task functionality use the stored task due dates.

Overdue tasks are identified using the due date and task completion status.

## 18. Database Testing

Database behavior has been evaluated through API integration and manual application testing.

| Scenario | Expected Result |
|---|---|
| Create valid task | Task is stored |
| Create task without title | Request is rejected |
| Invalid task status | Request is rejected |
| Invalid priority | Request is rejected |
| Retrieve personal tasks | Only user-owned records are returned |
| Read another user's task | Request is rejected |
| Update another user's task | Operation is prevented |
| Delete another user's task | Operation is prevented |
| Update task | Changes are persisted |
| Delete personal task | Record is removed |
| Refresh dashboard | Stored records remain available |

Direct database constraint testing and comprehensive automated repository tests have not been fully documented.

See [Testing Report](testing.md) for verification results and outstanding tests.

## 19. Database Naming Conventions

- Tables use lowercase plural names.
- Database columns use snake_case.
- Application properties use camelCase.
- Primary keys use id.
- Task ownership uses user_id.
- Enumeration values use uppercase names.

Prisma mappings connect database naming conventions with application models.

## 20. Architectural Decisions

| Decision | Reason |
|---|---|
| PostgreSQL | Relational data integrity |
| Supabase Auth | Managed user authentication |
| UUID | Unique record identifiers |
| One-to-Many Relationship | Supports multiple tasks per user |
| Foreign Key | Maintains referential integrity |
| Enum Types | Restricts status and priority values |
| Optional Description | Supports simple task creation |
| Optional Due Date | Supports tasks without deadlines |
| Hard Deletion | Keeps deletion simple |
| Repository Pattern | Separates persistence from application logic |
| Backend Ownership Checks | Protects personal task information |
| User Metadata | Avoids an unnecessary profile table |

## 21. Known Limitations

- Comprehensive automated database tests are not implemented.
- Server-side pagination is not implemented.
- Database performance has not been tested at large scale.
- Production database role hardening requires further review.
- Backend dependency security vulnerabilities remain outstanding.
- The application is configured for local execution.

## 22. Future Improvements

- Comprehensive database integration tests.
- Server-side pagination.
- Additional indexes based on query requirements.
- Database backup and recovery verification.
- Task categories and labels.
- Recurring tasks.
- Soft deletion and task activity history.

## 23. Conclusion

TaskFlow uses Supabase PostgreSQL and Prisma ORM to maintain personal task information.

The database design supports authenticated task ownership, relational integrity, task CRUD operations, and maintainable database access.

Backend authorization and database access restrictions work together to protect personal task information.

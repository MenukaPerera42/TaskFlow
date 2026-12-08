# TaskFlow – REST API Design

## 1. Introduction

TaskFlow is a personal task management application that allows registered users to manage their daily tasks.

I plan to use REST APIs for communication between the Next.js frontend and the NestJS backend.

The API will support secure authentication, task management, input validation, error handling, and access control.

The API design will follow Clean Architecture principles and the existing database design.

## 2. API Design Objectives

The main objectives of my API design are:

- Provide clear communication between frontend and backend.
- Support all required CRUD operations.
- Protect personal task information.
- Maintain consistent request and response formats.
- Provide appropriate HTTP status codes.
- Validate incoming requests.
- Prevent unauthorized resource access.
- Separate API handling from business logic.
- Support maintainability and testing.
- Avoid unnecessary API endpoints.

## 3. API Configuration

| Item | Details |
|---|---|
| API Architecture | REST |
| Data Format | JSON |
| Frontend URL | http://localhost:3000 |
| Backend URL | http://localhost:3001 |
| API Base URL | http://localhost:3001/api |
| Authentication | Supabase Auth |
| Token Type | JWT Bearer Token |
| Authorization | Resource ownership |
| Backend Framework | NestJS |
| ORM | Prisma |
| Database | Supabase PostgreSQL |

The frontend and backend will run separately during local development.

The NestJS backend will handle task management requests and communicate with the database through Prisma ORM.

## 4. API Architecture

```mermaid
flowchart TD
    F[Next.js Frontend]
    G[Authentication Guard]
    C[Task Controller]
    U[Application Use Case]
    R[Repository Interface]
    I[Prisma Repository]
    P[Prisma ORM]
    D[(Supabase PostgreSQL)]

    F --> G
    G --> C
    C --> U
    U --> R
    I -.->|Implements| R
    I --> P
    P --> D
```

The authentication guard will verify the access token.

The controller will receive and validate the HTTP request.

The application use case will execute the required business logic.

The repository implementation will handle database operations.

The domain and application layers will remain independent of HTTP and Prisma-specific implementation details.

## 5. Authentication Design

I plan to use Supabase Auth for user registration, login, logout, and session management.

Authentication operations will be handled through the frontend authentication adapter.

NestJS will not implement a separate password storage or token issuance system.

### 5.1 Authentication Operations

| Operation | Provider | Description |
|---|---|---|
| Register | Supabase Auth | Create a new user account |
| Login | Supabase Auth | Authenticate using email and password |
| Logout | Supabase Auth | End the application session |
| Refresh Session | Supabase Auth | Refresh expired or expiring access tokens |
| Verify Identity | NestJS and Supabase Auth | Verify the access token for protected requests |

### 5.2 Registration

Users will register using an email address and password.

Example registration input:

```json
{
  "email": "user@example.com",
  "password": "ExamplePassword123!"
}
```

This example represents the data passed to the authentication provider, not a custom NestJS endpoint.

The application will handle successful registration and registration errors.

If email confirmation is enabled, the user must complete the required verification before accessing protected resources.

The authentication provider will manage password storage and verification.

### 5.3 Login

Users will provide their email address and password.

Example login input:

```json
{
  "email": "user@example.com",
  "password": "ExamplePassword123!"
}
```

After successful authentication, Supabase Auth will provide the authenticated user's session.

The session will contain an access token and refresh token.

The frontend will use the access token when communicating with protected NestJS endpoints.

Invalid login attempts will display a suitable error message.

### 5.4 Logout

When the user logs out, the application will end the current authentication session, clear application authentication state, and redirect the user to the login page.

The application will stop sending authenticated task requests after logout.

Previously issued access tokens may remain valid until their expiry time. Immediate token revocation is not included in the initial implementation unless separately required.

### 5.5 Authentication Flow

```mermaid
sequenceDiagram
    actor User
    participant UI as Next.js
    participant Auth as Supabase Auth
    participant API as NestJS
    participant DB as PostgreSQL

    User->>UI: Enter email and password
    UI->>Auth: Authenticate user
    Auth-->>UI: Authentication session
    UI->>API: Request with access token
    API->>Auth: Verify token
    Auth-->>API: Verified user identity
    API->>DB: Query tasks through Prisma
    DB-->>API: User-owned tasks
    API-->>UI: JSON response
    UI-->>User: Display task information
```

## 6. API Authentication Headers

All task management endpoints will require an authenticated user.

Example request headers:

```http
Authorization: Bearer ACCESS_TOKEN
Content-Type: application/json
```

The Content-Type header will be required for requests containing JSON bodies.

ACCESS_TOKEN is a placeholder for a valid Supabase access token.

The backend will verify the token before executing protected application operations.

Missing, expired, or invalid tokens will result in an appropriate authentication error.

The backend will obtain the user ID from the verified authentication identity.

The frontend must not provide a trusted user ID in the task request body.

## 7. API Endpoint Overview

| Method | Endpoint | Authentication Required | Purpose |
|---|---|---|---|
| POST | /api/tasks | Yes | Create a task |
| GET | /api/tasks | Yes | Retrieve personal tasks |
| GET | /api/tasks/:id | Yes | Retrieve individual task details |
| PATCH | /api/tasks/:id | Yes | Update an existing task |
| DELETE | /api/tasks/:id | Yes | Delete an existing task |

The id parameter represents the unique UUID of a task.

Registration, login, and logout will be handled through Supabase Auth rather than additional NestJS authentication endpoints.

## 8. Task Data Model

The API will use camelCase naming conventions.

The database will use snake_case naming conventions.

| API Property | Database Column | Data Type |
|---|---|---|
| id | id | UUID string |
| title | title | String |
| description | description | String or null |
| status | status | Enum |
| priority | priority | Enum |
| dueDate | due_date | Date string or null |
| createdAt | created_at | ISO 8601 timestamp |
| updatedAt | updated_at | ISO 8601 timestamp |

The user_id column will be maintained internally by the backend.

The task owner ID does not need to be included in the public task response because users can only access their own tasks.

### 8.1 Task Status Values

- PENDING
- IN_PROGRESS
- COMPLETED

### 8.2 Task Priority Values

- LOW
- MEDIUM
- HIGH

## 9. Create Task

### Endpoint

POST /api/tasks

### Description

Creates a new task belonging to the authenticated user.

### Request Body

```json
{
  "title": "Complete TaskFlow assignment",
  "description": "Develop and test the task management application.",
  "status": "PENDING",
  "priority": "HIGH",
  "dueDate": "2026-12-13"
}
```

### Request Fields

| Field | Required | Description |
|---|---|---|
| title | Yes | Task title |
| description | No | Additional task information |
| status | No | Task status |
| priority | No | Task priority |
| dueDate | No | Expected completion date |

The default task status will be PENDING.

The default task priority will be MEDIUM.

The backend will automatically generate the task ID and assign the authenticated user as the task owner.

### Successful Response

HTTP 201 Created

```json
{
  "success": true,
  "message": "Task created successfully.",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Complete TaskFlow assignment",
    "description": "Develop and test the task management application.",
    "status": "PENDING",
    "priority": "HIGH",
    "dueDate": "2026-12-13",
    "createdAt": "2026-12-08T08:00:00Z",
    "updatedAt": "2026-12-08T08:00:00Z"
  }
}
```

### Possible Error Responses

- 400 Bad Request
- 401 Unauthorized
- 500 Internal Server Error

## 10. Get All Tasks

### Endpoint

GET /api/tasks

### Description

Retrieves all tasks belonging to the authenticated user.

Tasks will be sorted by creation date, with the newest tasks displayed first.

### Request Body

Not required.

### Successful Response

HTTP 200 OK

```json
{
  "success": true,
  "message": "Tasks retrieved successfully.",
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Complete TaskFlow assignment",
      "description": "Develop and test the task management application.",
      "status": "PENDING",
      "priority": "HIGH",
      "dueDate": "2026-12-13",
      "createdAt": "2026-12-08T08:00:00Z",
      "updatedAt": "2026-12-08T08:00:00Z"
    }
  ]
}
```

### Empty Response

If the user does not have any tasks, the API will return HTTP 200 OK with an empty array.

```json
{
  "success": true,
  "message": "Tasks retrieved successfully.",
  "data": []
}
```

An empty task list is not an application error.

### Possible Error Responses

- 401 Unauthorized
- 500 Internal Server Error

## 11. Get Individual Task

### Endpoint

GET /api/tasks/:id

### Example Request

GET /api/tasks/550e8400-e29b-41d4-a716-446655440000

### Description

Retrieves the details of a specific task belonging to the authenticated user.

### Successful Response

HTTP 200 OK

```json
{
  "success": true,
  "message": "Task retrieved successfully.",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Complete TaskFlow assignment",
    "description": "Develop and test the task management application.",
    "status": "PENDING",
    "priority": "HIGH",
    "dueDate": "2026-12-13",
    "createdAt": "2026-12-08T08:00:00Z",
    "updatedAt": "2026-12-08T08:00:00Z"
  }
}
```

If the task does not exist or belongs to another user, the API will return HTTP 404 Not Found.

This prevents the application from unnecessarily revealing whether another user's task exists.

### Possible Error Responses

- 400 Bad Request
- 401 Unauthorized
- 404 Not Found
- 500 Internal Server Error

## 12. Update Task

### Endpoint

PATCH /api/tasks/:id

### Description

Updates an existing task belonging to the authenticated user.

PATCH will allow users to update selected task fields without replacing the entire task record.

### Request Body

```json
{
  "status": "IN_PROGRESS",
  "priority": "HIGH"
}
```

### Allowed Update Fields

- title
- description
- status
- priority
- dueDate

The request must contain at least one valid update field.

Users will not be allowed to update the task ID, owner ID, creation timestamp, or modification timestamp directly.

An omitted field will remain unchanged.

A null description or dueDate will remove the existing value from that optional field.

### Successful Response

HTTP 200 OK

```json
{
  "success": true,
  "message": "Task updated successfully.",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Complete TaskFlow assignment",
    "description": "Develop and test the task management application.",
    "status": "IN_PROGRESS",
    "priority": "HIGH",
    "dueDate": "2026-12-13",
    "createdAt": "2026-12-08T08:00:00Z",
    "updatedAt": "2026-12-08T09:00:00Z"
  }
}
```

The updatedAt field will be updated automatically when task information changes.

### Status Update Example

```json
{
  "status": "COMPLETED"
}
```

The same PATCH endpoint will be used for changing task status and priority.

### Possible Error Responses

- 400 Bad Request
- 401 Unauthorized
- 404 Not Found
- 500 Internal Server Error

## 13. Delete Task

### Endpoint

DELETE /api/tasks/:id

### Description

Permanently deletes a task belonging to the authenticated user.

### Request Body

Not required.

### Successful Response

HTTP 200 OK

```json
{
  "success": true,
  "message": "Task deleted successfully.",
  "data": null
}
```

Deleting a task will not affect its owner account or other tasks.

If the task does not exist or belongs to another user, the API will return HTTP 404 Not Found.

### Possible Error Responses

- 400 Bad Request
- 401 Unauthorized
- 404 Not Found
- 500 Internal Server Error

## 14. Standard API Response Format

I plan to maintain a consistent response structure for NestJS task APIs.

### 14.1 Successful Response

```json
{
  "success": true,
  "message": "Operation completed successfully.",
  "data": null
}
```

The data property may contain an object, an array, or null depending on the operation.

### 14.2 Error Response

```json
{
  "success": false,
  "message": "The request could not be completed.",
  "error": {
    "code": "ERROR_CODE"
  }
}
```

Validation errors may contain additional field-level details.

### 14.3 Validation Error Example

HTTP 400 Bad Request

```json
{
  "success": false,
  "message": "Validation failed.",
  "error": {
    "code": "VALIDATION_ERROR",
    "details": [
      {
        "field": "title",
        "message": "Task title is required."
      }
    ]
  }
}
```

### 14.4 Authentication Error Example

HTTP 401 Unauthorized

```json
{
  "success": false,
  "message": "Authentication is required.",
  "error": {
    "code": "UNAUTHORIZED"
  }
}
```

### 14.5 Task Not Found Example

HTTP 404 Not Found

```json
{
  "success": false,
  "message": "Task not found.",
  "error": {
    "code": "TASK_NOT_FOUND"
  }
}
```

### 14.6 Internal Server Error Example

HTTP 500 Internal Server Error

```json
{
  "success": false,
  "message": "An unexpected error occurred.",
  "error": {
    "code": "INTERNAL_SERVER_ERROR"
  }
}
```

Internal database errors, stack traces, passwords, and authentication tokens will not be exposed in API responses.

Supabase Auth responses will be handled separately through the authentication adapter.

## 15. HTTP Status Codes

| Status Code | Name | Usage |
|---|---|---|
| 200 | OK | Successful retrieval, update, or deletion |
| 201 | Created | Successful task creation |
| 400 | Bad Request | Invalid input or task ID |
| 401 | Unauthorized | Missing or invalid authentication |
| 403 | Forbidden | Authenticated user lacks permission for an operation |
| 404 | Not Found | Task is missing or not owned by the current user |
| 429 | Too Many Requests | Request limit exceeded, where rate limiting applies |
| 500 | Internal Server Error | Unexpected backend failure |

For task ownership failures, I will use 404 instead of 403 to avoid exposing the existence of another user's task.

## 16. Input Validation

Frontend validation will improve the user experience.

Backend validation will enforce the application requirements and protect the database.

| Field | Validation Rule |
|---|---|
| Email | Valid email format |
| Password | Meets the configured Supabase Auth password policy |
| Task ID | Valid UUID |
| Title | Required on creation, trimmed, non-blank, maximum 150 characters |
| Description | Optional, maximum 2,000 characters |
| Status | PENDING, IN_PROGRESS, or COMPLETED |
| Priority | LOW, MEDIUM, or HIGH |
| Due Date | Optional valid calendar date in YYYY-MM-DD format |

Past due dates will be allowed.

Unknown or restricted task request fields will be rejected.

Null values will not be accepted for required task fields.

The application will use appropriate request DTOs and validation mechanisms in the NestJS presentation layer.

Important business rules will also be maintained in the domain and application layers.

## 17. Authorization and Task Ownership

Authentication verifies the identity of the user.

Authorization determines whether the user has permission to perform an operation.

Each task must belong to exactly one authenticated user.

The backend will apply the following authorization rules:

| Operation | Authorization Rule |
|---|---|
| Create Task | Assign the verified user as the task owner |
| Get All Tasks | Retrieve only tasks owned by the verified user |
| Get Individual Task | Check task ID and owner ID |
| Update Task | Update only if task ID and owner ID match |
| Delete Task | Delete only if task ID and owner ID match |

The user ID will be obtained from the verified authentication token.

The backend will never trust an owner ID provided by the frontend.

Ownership conditions will be included in database operations, especially updates and deletions.

Frontend route protection will not replace backend authorization.

## 18. API Security

I plan to apply the following security practices:

- Verify authentication tokens before processing protected requests.
- Validate token authenticity, expiry, and expected project identity.
- Enforce task ownership for every protected operation.
- Validate incoming request data.
- Restrict unexpected request fields.
- Configure CORS for the local frontend origin.
- Keep database credentials on the backend.
- Avoid exposing Supabase secret keys.
- Avoid logging passwords and authentication tokens.
- Return safe and meaningful error messages.
- Restrict direct public access to task tables.
- Use environment variables for sensitive configuration.

Local development will use localhost URLs. HTTPS will be required if the application is deployed outside the local environment.

## 19. Clean Architecture Integration

The API implementation will be organized according to Clean Architecture.

| Layer | Responsibility |
|---|---|
| Presentation | Controllers, authentication guards, HTTP DTOs and responses |
| Application | Use cases, input and output models, repository interfaces |
| Domain | Task entities, status, priority and business rules |
| Infrastructure | Prisma repositories and Supabase token verification adapters |

The controller will not directly perform database operations.

Application use cases will not depend directly on NestJS controllers or Prisma implementations.

Repository interfaces will define the operations required by the application layer.

Infrastructure implementations will provide the actual database access.

Dependency injection will connect use cases with repository implementations.

## 20. Error Handling Strategy

The backend will handle errors consistently.

Application and domain errors will be converted into appropriate HTTP responses by the presentation layer.

Validation errors will return suitable field-level messages.

Authentication errors will prevent access to protected endpoints.

Missing resources and task ownership failures will return a task-not-found response.

Unexpected failures will return a safe internal server error message.

The frontend will display appropriate feedback based on the API response.

## 21. API Testing Plan

I plan to use Postman and appropriate automated testing tools to verify the API.

| Test ID | Scenario | Expected Result |
|---|---|---|
| API-01 | Create a valid task | 201 Created |
| API-02 | Create task without title | 400 Bad Request |
| API-03 | Create task with invalid status | 400 Bad Request |
| API-04 | Create task with invalid priority | 400 Bad Request |
| API-05 | Access API without a token | 401 Unauthorized |
| API-06 | Access API with an invalid token | 401 Unauthorized |
| API-07 | Access API with an expired token | 401 Unauthorized |
| API-08 | Retrieve personal tasks | 200 OK |
| API-09 | Retrieve an empty task list | 200 OK with empty array |
| API-10 | Retrieve a valid personal task | 200 OK |
| API-11 | Retrieve a task using invalid UUID | 400 Bad Request |
| API-12 | Retrieve a nonexistent task | 404 Not Found |
| API-13 | Update a personal task | 200 OK |
| API-14 | Update task status | 200 OK |
| API-15 | Submit an empty update request | 400 Bad Request |
| API-16 | Attempt to change task ownership | 400 Bad Request |
| API-17 | Retrieve another user's task | 404 Not Found |
| API-18 | Update another user's task | 404 Not Found |
| API-19 | Delete another user's task | 404 Not Found |
| API-20 | Delete a personal task | 200 OK |
| API-21 | Retrieve a deleted task | 404 Not Found |
| API-22 | Database operation failure | Safe server error response |

At least two different user accounts will be used to verify task ownership and access restrictions.

## 22. Naming Conventions

The following naming conventions will be followed:

- API endpoint names will use lowercase plural resource names.
- HTTP methods will follow REST conventions.
- JSON properties will use camelCase.
- Enumeration values will use uppercase names.
- Resource IDs will use UUID strings.
- Due dates will use YYYY-MM-DD format.
- Timestamps will use ISO 8601 UTC format.

## 23. Optional Future API Improvements

The following API improvements may be considered after completing all mandatory requirements:

- Task searching.
- Task filtering by status and priority.
- Task sorting options.
- Pagination.
- Dashboard statistics.
- API documentation using Swagger or OpenAPI.

These improvements are not part of the initial mandatory implementation.

## 24. Design Decisions and Justifications

| Decision | Reason |
|---|---|
| REST API | Provides clear frontend and backend communication |
| JSON | Provides a standard data exchange format |
| Supabase Auth | Reduces authentication implementation complexity |
| Bearer Token | Supports authenticated API requests |
| PATCH Method | Supports partial task updates |
| Resource Ownership | Protects personal task information |
| Consistent Responses | Simplifies frontend error and success handling |
| UUID Validation | Prevents invalid resource identifiers |
| HTTP 404 for Foreign Tasks | Avoids exposing another user's resource existence |
| Repository Pattern | Separates business logic from database access |
| DTO Validation | Provides structured request validation |
| Local API Execution | Meets the confirmed assignment delivery requirements |

## 25. Conclusion

This REST API design provides a clear contract between the Next.js frontend and the NestJS backend.

The API will support all required task management operations while maintaining authentication, authorization, input validation, and error handling.

By following Clean Architecture principles, I aim to develop a secure, maintainable, and testable backend that meets the TaskFlow assignment requirements.
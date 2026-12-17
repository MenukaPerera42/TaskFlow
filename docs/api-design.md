
# TaskFlow – REST API Design

## 1. Introduction

TaskFlow uses REST APIs to communicate between the Next.js frontend and the NestJS backend.

The API supports authenticated task management, input validation, resource ownership, database operations, and consistent error handling.

The backend follows Clean Architecture principles to separate HTTP handling, application logic, domain models, and infrastructure implementations.

## 2. API Design Objectives

- Provide clear frontend and backend communication.
- Support task CRUD operations.
- Protect personal task information.
- Maintain consistent API response formats.
- Validate incoming requests.
- Prevent unauthorized resource access.
- Separate HTTP handling from application logic.
- Support maintainability and testing.

## 3. API Configuration

| Property | Value |
|---|---|
| Architecture | REST |
| Data Format | JSON |
| Frontend URL | http://localhost:3000 |
| Backend URL | http://localhost:3001 |
| API Base URL | http://localhost:3001/api |
| Authentication | Supabase Auth |
| Token Type | JWT Bearer Token |
| Authorization | Resource Ownership |
| Backend Framework | NestJS |
| ORM | Prisma |
| Database | Supabase PostgreSQL |

The frontend and backend run as separate applications during local development.

## 4. API Architecture

```mermaid
flowchart TD
    F[Next.js Frontend]
    G[Authentication Guard]
    A[Supabase Auth]
    C[Task Controller]
    U[Application Use Case]
    R[Repository Contract]
    I[Prisma Repository]
    P[Prisma ORM]
    D[(Supabase PostgreSQL)]

    F --> G
    G --> A
    G --> C
    C --> U
    U --> R
    I -.->|Implements| R
    I --> P
    P --> D
```

The authentication guard verifies the authenticated user.

The controller receives HTTP requests and calls the appropriate application use case.

Application use cases coordinate business operations through repository contracts.

The Prisma repository implementation performs database operations.

NestJS dependency injection connects application logic with infrastructure implementations.

## 5. Authentication

TaskFlow uses Supabase Auth for authentication and session management.

The backend does not implement a separate password storage or token issuance system.

### 5.1 Authentication Operations

| Operation | Provider |
|---|---|
| User Registration | Supabase Auth |
| User Login | Supabase Auth |
| User Logout | Supabase Auth |
| Session Management | Supabase Auth |
| Token Refresh | Supabase Auth |
| Update Display Name | Supabase Auth |
| Change Password | Supabase Auth |
| Verify User Identity | NestJS and Supabase Auth |

Registration, login, logout, and profile operations are handled through the frontend authentication integration rather than custom NestJS endpoints.

### 5.2 Registration

Users create an account using an email address and password.

Example authentication input:

```json
{
  "email": "user@example.com",
  "password": "ExamplePassword123!"
}
```

Supabase Auth manages account creation and password storage.

The earlier local testing environment used disabled email confirmation. Current verification requires it to be enabled.

This configuration should be reviewed before production deployment.

### 5.3 Login

Users authenticate using their registered email address and password.

After successful authentication, Supabase provides an authentication session containing access and refresh tokens.

The frontend uses the access token when communicating with protected NestJS endpoints.

Invalid login attempts display appropriate authentication feedback.

### 5.4 Profile Management

Profile operations are performed through Supabase Auth.

Supported operations include:

- Updating the user's display name.
- Changing the user's password.
- Verifying the current password during password changes.

Display names are stored in user metadata.

User metadata is not used as a trusted authorization mechanism.

The application does not expose separate NestJS endpoints for these operations.

### 5.5 Authentication Flow

```mermaid
sequenceDiagram
    actor User
    participant UI as Next.js
    participant Auth as Supabase Auth
    participant API as NestJS
    participant DB as PostgreSQL

    User->>UI: Enter login credentials
    UI->>Auth: Authenticate user
    Auth-->>UI: Authentication session
    UI->>API: Request with access token
    API->>Auth: Verify user identity
    Auth-->>API: Verified user
    API->>DB: Retrieve user-owned tasks
    DB-->>API: Task records
    API-->>UI: JSON response
    UI-->>User: Display personal tasks
```

### 5.6 Logout

When a user signs out, Supabase Auth handles session termination.

The frontend redirects the user to the login page.

Protected application routes require an authenticated session.

Previously issued tokens must not be assumed to become invalid immediately in every authentication configuration.

### 5.7 Session Refresh

Supabase Auth provides access-token and refresh-token management.

The frontend integrates Supabase session handling with Next.js.

Dedicated end-to-end verification of automatic token refresh remains outstanding.

## 6. Authentication Headers

Protected NestJS endpoints require a valid Supabase access token.

```http
Authorization: Bearer ACCESS_TOKEN
Content-Type: application/json
```

The Content-Type header is used when sending a JSON request body.

ACCESS_TOKEN represents a valid Supabase access token.

The backend verifies the token before executing protected operations.

The authenticated user ID is obtained from the verified identity.

The frontend cannot provide a trusted task owner ID.

Passwords, access tokens, refresh tokens, and database credentials must not be included in application logs or committed to GitHub.

## 7. API Endpoint Overview

| Method | Endpoint | Protected | Purpose |
|---|---|---|---|
| GET | /api | No | Server availability check |
| GET | /api/auth/me | Yes | Retrieve authenticated user identity |
| POST | /api/tasks | Yes | Create a task |
| GET | /api/tasks | Yes | Retrieve personal tasks |
| GET | /api/tasks/:id | Yes | Retrieve task details |
| PATCH | /api/tasks/:id | Yes | Update a task |
| DELETE | /api/tasks/:id | Yes | Delete a task |

The id parameter represents a task UUID.

The JSON examples in this document illustrate the API contract. Generated identifiers, timestamps, and response messages may differ in actual responses.

## 8. Server Availability Check

### Endpoint

GET /api

### Authentication

Not required.

### Successful Response

HTTP 200 OK

```text
Hello World!
```

This endpoint verifies basic backend availability.

It does not verify database connectivity or the availability of every external service.

## 9. Get Authenticated User

### Endpoint

GET /api/auth/me

### Authentication

Required.

### Description

Returns information about the currently authenticated user after verifying the supplied access token.

### Request Headers

```http
Authorization: Bearer ACCESS_TOKEN
```

### Expected Status Codes

| Status | Description |
|---|---|
| 200 | Authenticated user information returned |
| 401 | Missing or invalid access token |
| 503 | Authentication service temporarily unavailable |

## 10. Task Data Model

The API uses camelCase property names, while the database uses snake_case column names.

| API Property | Database Column | Type |
|---|---|---|
| id | id | UUID |
| title | title | String |
| description | description | String or null |
| status | status | Enum |
| priority | priority | Enum |
| dueDate | due_date | Date or null |
| createdAt | created_at | ISO 8601 timestamp |
| updatedAt | updated_at | ISO 8601 timestamp |

The task owner is maintained internally through the user_id database column.

The backend assigns task ownership using the authenticated user's verified identity.

### 10.1 Task Status Values

- PENDING
- IN_PROGRESS
- COMPLETED

### 10.2 Task Priority Values

- LOW
- MEDIUM
- HIGH

## 11. Create Task

### Endpoint

POST /api/tasks

### Authentication

Required.

### Description

Creates a new task belonging to the authenticated user.

### Request Body

```json
{
  "title": "Complete project documentation",
  "description": "Review and update the final documentation.",
  "status": "PENDING",
  "priority": "HIGH",
  "dueDate": "2026-12-15"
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

The default task status is PENDING.

The default task priority is MEDIUM.

The backend assigns the authenticated user as the task owner.

### Successful Response

HTTP 201 Created

```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Complete project documentation",
    "description": "Review and update the final documentation.",
    "status": "PENDING",
    "priority": "HIGH",
    "dueDate": "2026-12-15",
    "createdAt": "2026-12-14T06:00:00.000Z",
    "updatedAt": "2026-12-14T06:00:00.000Z"
  }
}
```

### Possible Error Responses

- 400 Bad Request
- 401 Unauthorized
- 500 Internal Server Error
- 503 Service Unavailable

## 12. Get All Tasks

### Endpoint

GET /api/tasks

### Authentication

Required.

### Description

Retrieves tasks belonging to the authenticated user.

### Request Body

Not required.

### Successful Response

HTTP 200 OK

```json
{
  "success": true,
  "message": "Tasks retrieved successfully",
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Complete project documentation",
      "description": "Review and update the final documentation.",
      "status": "PENDING",
      "priority": "HIGH",
      "dueDate": "2026-12-15",
      "createdAt": "2026-12-14T06:00:00.000Z",
      "updatedAt": "2026-12-14T06:00:00.000Z"
    }
  ]
}
```

### Empty Task List

HTTP 200 OK

```json
{
  "success": true,
  "message": "Tasks retrieved successfully",
  "data": []
}
```

An empty task list is a successful response, not an application error.

The frontend performs additional searching, filtering, sorting, and dashboard calculations using the retrieved tasks.

### Possible Error Responses

- 401 Unauthorized
- 500 Internal Server Error
- 503 Service Unavailable

## 13. Get Individual Task

### Endpoint

GET /api/tasks/:id

### Authentication

Required.

### Example Request

```http
GET /api/tasks/550e8400-e29b-41d4-a716-446655440000
```

### Description

Retrieves a specific task belonging to the authenticated user.

### Successful Response

HTTP 200 OK

```json
{
  "success": true,
  "message": "Task retrieved successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Complete project documentation",
    "description": "Review and update the final documentation.",
    "status": "PENDING",
    "priority": "HIGH",
    "dueDate": "2026-12-15",
    "createdAt": "2026-12-14T06:00:00.000Z",
    "updatedAt": "2026-12-14T06:00:00.000Z"
  }
}
```

If the task does not exist or belongs to another user, the API returns HTTP 404 Not Found.

### Possible Error Responses

- 400 Bad Request
- 401 Unauthorized
- 404 Not Found
- 500 Internal Server Error
- 503 Service Unavailable

## 14. Update Task

### Endpoint

PATCH /api/tasks/:id

### Authentication

Required.

### Description

Updates selected fields of an existing task belonging to the authenticated user.

### Request Body

```json
{
  "title": "Finalize project documentation",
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

Omitted fields remain unchanged.

Optional description and due date values can be cleared using null.

Task ownership, task IDs, and system-managed timestamps cannot be changed directly.

### Successful Response

HTTP 200 OK

```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Finalize project documentation",
    "description": "Review and update the final documentation.",
    "status": "IN_PROGRESS",
    "priority": "HIGH",
    "dueDate": "2026-12-15",
    "createdAt": "2026-12-14T06:00:00.000Z",
    "updatedAt": "2026-12-14T07:00:00.000Z"
  }
}
```

### Status Update Example

```json
{
  "status": "COMPLETED"
}
```

### Priority Update Example

```json
{
  "priority": "LOW"
}
```

The same PATCH endpoint supports task editing, status changes, and priority changes.

### Clear Due Date Example

```json
{
  "dueDate": null
}
```

### Possible Error Responses

- 400 Bad Request
- 401 Unauthorized
- 404 Not Found
- 500 Internal Server Error
- 503 Service Unavailable

## 15. Delete Task

### Endpoint

DELETE /api/tasks/:id

### Authentication

Required.

### Description

Permanently deletes a task belonging to the authenticated user.

### Request Body

Not required.

### Successful Response

HTTP 200 OK

```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": null
}
```

Deleting a task does not delete the user account or other task records.

If the selected task does not exist or belongs to another user, the API returns HTTP 404 Not Found.

### Possible Error Responses

- 400 Bad Request
- 401 Unauthorized
- 404 Not Found
- 500 Internal Server Error
- 503 Service Unavailable

## 16. Standard API Response Format

The task API uses structured success and error responses.

### 16.1 Success Response

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": null
}
```

The data property contains an object, array, or null depending on the operation.

### 16.2 Error Response

```json
{
  "success": false,
  "message": "The request could not be completed",
  "error": {
    "code": "ERROR_CODE"
  }
}
```

Validation failures may provide additional validation information.

The exact error message and details depend on the underlying exception and global exception filter.

### 16.3 Invalid Authentication Response

HTTP 401 Unauthorized

The following response was observed during invalid session testing:

```json
{
  "success": false,
  "message": "Invalid access token",
  "error": {
    "code": "UNAUTHORIZED"
  }
}
```

### 16.4 Resource Not Found Response

HTTP 404 Not Found

This response is used when a task does not exist or is not owned by the authenticated user.

### 16.5 Internal Server Error

HTTP 500 Internal Server Error

Unexpected backend failures return a safe error response.

Internal stack traces, database credentials, and authentication tokens should not be exposed to API clients.

### 16.6 Service Unavailable

HTTP 503 Service Unavailable

This response is used when an unexpected authentication service failure prevents identity verification.

Service unavailability is handled differently from an invalid authentication session.

The basic GET /api availability endpoint returns plain text rather than the standard task response envelope.

## 17. HTTP Status Codes

| Status | Name | Usage |
|---|---|---|
| 200 | OK | Successful retrieval, update, or deletion |
| 201 | Created | Successful task creation |
| 400 | Bad Request | Invalid request data or task ID |
| 401 | Unauthorized | Missing, invalid, or revoked authentication |
| 404 | Not Found | Task does not exist or is not owned by the user |
| 500 | Internal Server Error | Unexpected backend failure |
| 503 | Service Unavailable | Temporary authentication service failure |

Task ownership failures return 404 instead of 403 to avoid exposing another user's resource existence.

## 18. Input Validation

Frontend validation improves the user experience.

Backend validation independently enforces API requirements.

| Field | Validation Rule |
|---|---|
| Task ID | Valid UUID |
| Title | Required, trimmed, non-blank, maximum 150 characters |
| Description | Optional, maximum 2000 characters |
| Status | Supported task status value |
| Priority | Supported task priority value |
| Due Date | Optional valid calendar date |
| Email | Valid email format |
| Password | Authentication provider and application password requirements |

Past due dates are allowed.

Unknown or restricted request fields are rejected.

Required task fields must not contain null values.

The backend uses DTO validation and application-level validation to protect task operations.

## 19. Authorization and Task Ownership

Every task belongs to exactly one authenticated user.

The backend obtains the user identity from the verified access token.

The frontend cannot override task ownership.

| Operation | Authorization Rule |
|---|---|
| Create Task | Assign the authenticated user as the task owner |
| Get All Tasks | Retrieve only tasks owned by the authenticated user |
| Get Task Details | Match the task ID and authenticated user ID |
| Update Task | Match the task ID and authenticated user ID |
| Delete Task | Match the task ID and authenticated user ID |

Ownership restrictions are included directly in database queries.

Update and delete operations apply ownership conditions within the database operation.

This prevents unauthorized users from accessing or modifying another user's tasks.

## 20. Invalid and Revoked Session Handling

The backend verifies authentication through Supabase Auth.

During development, a revoked session could produce an AuthSessionMissingError that was incorrectly classified as a temporary service failure.

This issue was corrected through pull request #6.

The updated authentication service recognizes missing authentication sessions and returns an unauthorized response through the authentication guard.

### Session Recovery Flow

```mermaid
flowchart TD
    A[Protected Task Request]
    B[Verify Access Token]
    C{Authentication Result}
    D[Continue Operation]
    E[HTTP 401 Unauthorized]
    F[HTTP 503 Service Unavailable]
    G[Clear Task State]
    H[Attempt Local Session Cleanup]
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

The frontend task repository converts authentication failures into a dedicated SessionExpiredError.

The task management hook handles this error by:

- Clearing previously loaded task state.
- Preventing further task operations in the invalid session.
- Attempting local session cleanup.
- Redirecting the user to the login page.

Temporary network or authentication service failures do not automatically trigger logout.

## 21. Frontend Data Processing

The backend returns tasks belonging to the authenticated user.

The frontend performs additional task processing.

| Feature | Implementation |
|---|---|
| Task Search | Frontend filtering |
| Status Filter | Frontend filtering |
| Priority Filter | Frontend filtering |
| Due Date Sorting | Frontend sorting |
| Creation Date Sorting | Frontend sorting |
| Priority Sorting | Frontend sorting |
| Title Sorting | Frontend sorting |
| Calendar | Frontend date-based task selection |
| Dashboard Statistics | Calculated from retrieved tasks |
| Overdue Reminders | Frontend task state and due date comparison |
| Completion Progress | Calculated from task status values |

Separate backend endpoints are not required for these features in the current application.

Server-side searching, filtering, sorting, and pagination may be considered for larger datasets.

## 22. API Security

The application includes the following API security measures:

- Supabase access-token verification.
- Backend-enforced task ownership.
- Request DTO validation.
- Restricted update fields.
- User-specific database queries.
- Prisma ORM integration.
- CORS configuration for the frontend origin.
- Backend-only database credentials.
- Environment-based configuration.
- Restricted direct access to the task table.
- Safe exception handling.
- Invalid session recovery.

The backend does not trust a user ID supplied by the frontend as proof of ownership.

Row Level Security and database access restrictions provide additional protection.

However, privileged Prisma database connections may bypass Row Level Security. Therefore, backend ownership validation remains essential.

The current application uses localhost URLs for local development.

Production deployment requires HTTPS and additional security review.

## 23. Clean Architecture Integration

| Layer | Responsibility |
|---|---|
| Presentation | Controllers, guards, DTOs, and HTTP responses |
| Application | Task management use cases and application logic |
| Domain | Task models, business concepts, and repository contracts |
| Infrastructure | Prisma persistence and Supabase integration |

Controllers delegate business operations to application use cases.

Application logic uses repository abstractions.

Infrastructure implementations provide database access and authentication integration.

NestJS dependency injection connects application operations with their implementations.

A global HTTP exception filter provides consistent error handling.

## 24. API Testing Strategy

The API has been evaluated through manual API testing, application testing, authentication checks, and build verification.

The following table describes the API test scenarios and their expected results.

It is a test specification rather than a claim that every individual scenario has been independently verified.

| Test ID | Scenario | Expected Result |
|---|---|---|
| API-01 | Create a valid task | 201 Created |
| API-02 | Create task without title | 400 Bad Request |
| API-03 | Invalid task status | 400 Bad Request |
| API-04 | Invalid task priority | 400 Bad Request |
| API-05 | Request without token | 401 Unauthorized |
| API-06 | Request with invalid token | 401 Unauthorized |
| API-07 | Request with expired token | 401 Unauthorized |
| API-08 | Retrieve personal tasks | 200 OK |
| API-09 | Retrieve empty task list | 200 OK |
| API-10 | Retrieve valid personal task | 200 OK |
| API-11 | Invalid task UUID | 400 Bad Request |
| API-12 | Retrieve nonexistent task | 404 Not Found |
| API-13 | Update personal task | 200 OK |
| API-14 | Update task status | 200 OK |
| API-15 | Submit empty update request | 400 Bad Request |
| API-16 | Attempt to change task ownership | 400 Bad Request |
| API-17 | Retrieve another user's task | 404 Not Found |
| API-18 | Update another user's task | 404 Not Found |
| API-19 | Delete another user's task | 404 Not Found |
| API-20 | Delete personal task | 200 OK |
| API-21 | Retrieve deleted task | 404 Not Found |
| API-22 | Unexpected database failure | Safe server error |
| API-23 | Verify authenticated user | 200 OK |
| API-24 | Request with revoked session | 401 Unauthorized |
| API-25 | Authentication service failure | 503 Service Unavailable |
| API-26 | Automatic access-token refresh | Session remains usable |

Multiple user accounts were used to evaluate task ownership and access restrictions.

Dedicated automatic token refresh verification remains outstanding.

## 25. Manual API Verification

### Server Availability

```bash
curl -i http://localhost:3001/api
```

Expected status:

```text
HTTP/1.1 200 OK
```

### Missing Authentication

```bash
curl -i http://localhost:3001/api/tasks
```

Expected status:

```text
HTTP/1.1 401 Unauthorized
```

### Invalid Authentication

```bash
curl -i http://localhost:3001/api/tasks \
  -H "Authorization: Bearer invalid-token"
```

Expected status:

```text
HTTP/1.1 401 Unauthorized
```

### Authenticated Task Retrieval

```bash
curl -i http://localhost:3001/api/tasks \
  -H "Authorization: Bearer ACCESS_TOKEN"
```

Replace ACCESS_TOKEN with a valid token from a dedicated test account.

Do not include actual authentication tokens in documentation, screenshots, commits, or shared terminal logs.

## 26. Automated Testing

The backend uses Vitest.

Available verification commands include:

```bash
npx tsc --noEmit
npm run lint
npm run test
npm run build
```

The existing automated backend test verifies the basic root controller response.

Comprehensive automated API, domain, and application integration testing is not included in the current implementation.

## 27. Naming Conventions

- REST resource names use lowercase plural nouns.
- JSON properties use camelCase.
- Database columns use snake_case.
- Enumeration values use uppercase names.
- Resource identifiers use UUID strings.
- Due date inputs use YYYY-MM-DD format.
- Timestamps use ISO 8601 format.

## 28. API Design Decisions

| Decision | Justification |
|---|---|
| REST API | Clear frontend and backend communication |
| JSON | Standard structured data exchange |
| Supabase Auth | Managed authentication and identity verification |
| Bearer Token | Authenticated API requests |
| PATCH | Partial task updates |
| Resource Ownership | Protects personal task information |
| HTTP 404 for Foreign Tasks | Avoids exposing resource existence |
| DTO Validation | Protects API input handling |
| Repository Pattern | Separates application and persistence logic |
| Global Exception Filter | Consistent HTTP error handling |
| HTTP 401 and 503 Separation | Distinguishes invalid sessions from temporary failures |
| Client-Side Filtering | Keeps the current small-scale API simple |

## 29. Known Limitations

- Automatic access-token refresh requires dedicated verification.
- Comprehensive automated API testing is not implemented.
- Server-side pagination is not implemented.
- Search, filtering, and sorting are performed on the frontend.
- Production deployment is not included.
- Production-level rate limiting has not been established in the current documentation.
- Backend dependency vulnerabilities require further investigation and remediation.

## 30. Future Improvements

Potential API improvements include:

- Swagger or OpenAPI documentation.
- Comprehensive automated API integration tests.
- Server-side pagination.
- Server-side searching and filtering.
- Rate limiting.
- Production monitoring and logging.
- Compatible dependency security updates.

## 31. Conclusion

The TaskFlow REST API provides authenticated task management operations with structured request handling, input validation, resource ownership, and database integration.

The backend separates HTTP handling, application logic, domain concepts, and infrastructure implementations through Clean Architecture principles.

The current implementation supports the core functional requirements and provides a foundation for future security, testing, and scalability improvements.

### Task trash endpoints

All endpoints require the existing bearer token and return 404 for tasks that do not belong to the authenticated user or are in the wrong deletion state.

- `GET /api/tasks/trash` lists the user's deleted tasks.
- `DELETE /api/tasks/:id` moves an active task to Trash.
- `PATCH /api/tasks/:id/restore` restores a deleted task.
- `DELETE /api/tasks/:id/permanent` permanently deletes a task already in Trash.

The regular task list, detail, and update endpoints exclude deleted tasks.

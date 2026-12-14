
# TaskFlow – Requirement Analysis

## 1. Project Overview

| Property | Details |
|---|---|
| Project Name | TaskFlow |
| Project Type | Personal Task Management Application |
| Organization | Kangaro Tech |
| Development Type | Individual |
| Planned Duration | 7 Calendar Days |
| Original Submission Deadline | December 13, 2026 |
| Architecture | Clean Architecture |
| Delivery | Local Application and Live Demonstration |

TaskFlow is a full-stack web application that helps registered users organize, manage, and track their daily tasks.

Each authenticated user can create, view, update, and delete their own tasks through a responsive application interface.

This document records the original requirements and additional functionality included during implementation.

## 2. Project Objectives

- Develop a functional personal task management application.
- Implement user authentication and access control.
- Protect personal task information.
- Support task CRUD operations.
- Apply Clean Architecture principles.
- Maintain an understandable and maintainable codebase.
- Follow professional Git and GitHub practices.
- Provide testing and technical documentation.
- Deliver a locally executable application.

## 3. Target Users

TaskFlow is intended for individuals who need to organize daily activities.

Target users include:

- Students.
- Working professionals.
- Individuals managing personal activities.
- Users tracking deadlines and priorities.

## 4. Functional Requirements

### 4.1 Authentication and Access Control

| ID | Requirement |
|---|---|
| FR-01 | Users shall be able to register an account. |
| FR-02 | Users shall be able to log in using valid credentials. |
| FR-03 | Users shall be able to log out securely. |
| FR-04 | Only authenticated users shall access protected dashboards and task APIs. |
| FR-05 | Users shall only access and manage their own tasks. |

### 4.2 Task Management

| ID | Requirement |
|---|---|
| FR-06 | Users shall be able to create tasks. |
| FR-07 | Users shall be able to view their personal tasks. |
| FR-08 | Users shall be able to view individual task details. |
| FR-09 | Users shall be able to update existing tasks. |
| FR-10 | Users shall be able to delete their tasks. |
| FR-11 | Users shall be able to update task status. |
| FR-12 | Users shall be able to assign task priority. |
| FR-13 | Users shall be able to assign and update due dates. |
| FR-14 | The system shall maintain creation and modification timestamps. |

### 4.3 Dashboard

| ID | Requirement |
|---|---|
| FR-15 | The system shall provide a personal task dashboard. |
| FR-16 | The dashboard shall display task information clearly. |
| FR-17 | The dashboard shall provide task management controls. |
| FR-18 | The system shall provide operation feedback. |
| FR-19 | The system shall provide loading, empty, and error states. |

### 4.4 Additional Implemented Functionality

The following requirements extend the original mandatory scope.

| ID | Requirement |
|---|---|
| FR-20 | Users shall be able to search their tasks. |
| FR-21 | Users shall be able to filter tasks by status. |
| FR-22 | Users shall be able to filter tasks by priority. |
| FR-23 | Users shall be able to sort tasks by due date. |
| FR-24 | Users shall be able to sort tasks by creation date. |
| FR-25 | Users shall be able to sort tasks by priority and title. |
| FR-26 | The dashboard shall display task summary statistics. |
| FR-27 | The dashboard shall display an interactive task calendar. |
| FR-28 | Users shall be able to view tasks scheduled for selected dates. |
| FR-29 | Users shall be able to create tasks for selected calendar dates. |
| FR-30 | The dashboard shall identify overdue tasks. |
| FR-31 | The dashboard shall display overall completion progress. |
| FR-32 | Users shall confirm task deletion before removal. |
| FR-33 | Users shall be able to update their display name. |
| FR-34 | Users shall be able to change their password. |
| FR-35 | The application shall handle invalid and revoked sessions. |
| FR-36 | Temporary network failures shall provide suitable feedback without unnecessary logout. |

## 5. Task Information

| Field | Description |
|---|---|
| Task ID | Unique task identifier |
| User ID | Authenticated task owner |
| Title | Task name |
| Description | Optional additional information |
| Status | Current task status |
| Priority | Importance of the task |
| Due Date | Optional expected completion date |
| Created At | Creation timestamp |
| Updated At | Modification timestamp |

### Supported Task Statuses

- PENDING
- IN_PROGRESS
- COMPLETED

### Supported Task Priorities

- LOW
- MEDIUM
- HIGH

## 6. Business Rules

| ID | Business Rule |
|---|---|
| BR-01 | Every task belongs to exactly one authenticated user. |
| BR-02 | Task titles are required. |
| BR-03 | Task titles must not contain only whitespace. |
| BR-04 | Task titles must not exceed 150 characters. |
| BR-05 | Task descriptions are optional. |
| BR-06 | Task descriptions must not exceed 2000 characters. |
| BR-07 | Default task status is PENDING. |
| BR-08 | Default task priority is MEDIUM. |
| BR-09 | Due dates are optional. |
| BR-10 | Past due dates are allowed. |
| BR-11 | Completed tasks are excluded from active overdue reminders. |
| BR-12 | Task ownership cannot be changed through normal update operations. |
| BR-13 | Task IDs and system-managed timestamps cannot be modified directly. |
| BR-14 | Users cannot access another user's tasks. |
| BR-15 | Unsupported status and priority values are rejected. |

## 7. Non-Functional Requirements

| ID | Requirement | Description |
|---|---|---|
| NFR-01 | Usability | Provide a simple and intuitive interface. |
| NFR-02 | Responsiveness | Support desktop, tablet and mobile layouts. |
| NFR-03 | Security | Protect authentication credentials and personal task information. |
| NFR-04 | Maintainability | Apply Clean Architecture and separation of concerns. |
| NFR-05 | Reliability | Support reliable task CRUD operations under normal usage. |
| NFR-06 | Input Validation | Validate frontend and backend inputs. |
| NFR-07 | Error Handling | Provide meaningful and safe error feedback. |
| NFR-08 | Testability | Support independent testing of important application logic. |
| NFR-09 | Credential Protection | Prevent sensitive credentials from being committed. |
| NFR-10 | Code Quality | Maintain readable and organized source code. |
| NFR-11 | Data Integrity | Maintain consistent and valid database records. |
| NFR-12 | Portability | Support local execution using documented instructions. |

These requirements describe intended quality attributes.

They do not establish that the application has completed a production security certification or comprehensive automated testing.

## 8. Project Scope

### In Scope

- Email and password authentication.
- User registration and logout.
- Protected routes and APIs.
- Personal task management.
- Task ownership and authorization.
- Task status and priority management.
- Due date management.
- Responsive interface.
- Validation and error handling.
- Loading and empty states.
- Supabase PostgreSQL integration.
- Prisma ORM integration.
- Clean Architecture implementation.
- Basic application testing.
- Git and GitHub version control.
- Technical documentation.
- Local application execution.
- Live demonstration.

### Additional Implemented Scope

- Searching, filtering, and sorting.
- Dashboard statistics.
- Internal task calendar.
- Scheduled task list.
- Overdue task reminders.
- Completion progress.
- Profile settings.
- Password change functionality.
- Revoked session recovery.

### Out of Scope

- Administrative roles and dashboard.
- Employee task assignment and approval.
- Team collaboration.
- Social authentication.
- Email notifications.
- File attachments.
- Recurring tasks.
- External calendar synchronization.
- Real-time collaboration.
- Advanced analytics.
- AI-powered functionality.
- Native mobile applications.
- Microservices.
- Production hosting.

## 9. User Stories

| ID | User Story |
|---|---|
| US-01 | As a new user, I want to register an account so that I can manage personal tasks. |
| US-02 | As a registered user, I want to log in securely. |
| US-03 | As a user, I want to create tasks to organize my daily activities. |
| US-04 | As a user, I want to view my personal tasks. |
| US-05 | As a user, I want to view task details. |
| US-06 | As a user, I want to edit task information. |
| US-07 | As a user, I want to delete unnecessary tasks. |
| US-08 | As a user, I want to update task status. |
| US-09 | As a user, I want to assign task priorities. |
| US-10 | As a user, I want to manage task deadlines. |
| US-11 | As a user, I want my tasks to remain private. |
| US-12 | As a user, I want to log out securely. |
| US-13 | As a user, I want to search and filter tasks. |
| US-14 | As a user, I want to sort tasks. |
| US-15 | As a user, I want to view tasks using a calendar. |
| US-16 | As a user, I want to identify overdue tasks. |
| US-17 | As a user, I want to monitor completion progress. |
| US-18 | As a user, I want to update my display name. |
| US-19 | As a user, I want to change my password. |
| US-20 | As a user, I want meaningful feedback when my session becomes invalid. |

## 10. Acceptance Criteria

### Core Acceptance Criteria

| ID | Scenario | Expected Result |
|---|---|---|
| AC-01 | Valid registration | User account is created. |
| AC-02 | Duplicate registration | Duplicate account creation is prevented. |
| AC-03 | Valid login | User can access the dashboard. |
| AC-04 | Invalid login | Access is denied with suitable feedback. |
| AC-05 | Unauthenticated access | Protected access is denied. |
| AC-06 | Valid task creation | Task is assigned to the authenticated user. |
| AC-07 | Invalid task creation | Request is rejected. |
| AC-08 | Retrieve task list | Only personal tasks are displayed. |
| AC-09 | View task details | Correct task information is displayed. |
| AC-10 | Update task | Updated information is saved. |
| AC-11 | Delete task | Selected task is removed. |
| AC-12 | Change status | New status is saved. |
| AC-13 | Change priority | New priority is saved. |
| AC-14 | Update due date | New due date is saved. |
| AC-15 | Access another user's task | Unauthorized operation is prevented. |
| AC-16 | Empty task list | Empty state is displayed. |
| AC-17 | Pending API response | Loading state is displayed. |
| AC-18 | API failure | Appropriate error feedback is displayed. |
| AC-19 | Mobile screen | Interface adapts to screen size. |
| AC-20 | Logout | Local authenticated access ends and protected navigation is prevented. |

### Additional Acceptance Criteria

| ID | Scenario | Expected Result |
|---|---|---|
| AC-21 | Search tasks | Matching personal tasks are displayed. |
| AC-22 | Filter tasks | Selected status or priority is applied. |
| AC-23 | Sort tasks | Tasks follow the selected sorting order. |
| AC-24 | Select calendar date | Scheduled tasks are displayed. |
| AC-25 | Create scheduled task | Selected due date is applied. |
| AC-26 | View overdue tasks | Incomplete overdue tasks are identified. |
| AC-27 | Complete a task | Dashboard statistics and progress are updated. |
| AC-28 | Update display name | Updated name is displayed. |
| AC-29 | Change password | Valid password change succeeds. |
| AC-30 | Incorrect current password | Password change is rejected. |
| AC-31 | Revoked session | Task access is rejected and session recovery is initiated. |
| AC-32 | Temporary network failure | Error is displayed without unnecessary logout. |
| AC-33 | Cancel task deletion | Existing task remains unchanged. |

The acceptance criteria define expected behavior.

Actual verification results are recorded in [Testing Report](testing.md).

## 11. Mandatory Technologies

| Technology | Purpose |
|---|---|
| Next.js | Frontend application |
| NestJS | Backend API |
| Supabase | Authentication and PostgreSQL |
| Prisma ORM | Database access |
| Git | Version control |
| GitHub | Repository management |

TypeScript, React, Tailwind CSS, Vitest, ESLint, and Oxlint support the implementation.

## 12. Architecture Requirements

- Apply Clean Architecture principles to both applications.
- Separate business logic from external infrastructure.
- Organize authentication and task management independently.
- Use repository abstractions.
- Maintain clear application responsibilities.
- Support maintainability and testability.

The implemented architecture uses a pragmatic approach appropriate for a small application.

Known dependency-boundary limitations are documented in [System Architecture](architecture.md).

## 13. Version Control Requirements

- Maintain a dedicated GitHub repository.
- Use feature-based branches.
- Maintain meaningful commit messages.
- Use pull requests for feature integration.
- Review changes before merging.
- Maintain Git ignore rules.
- Provide example environment files.
- Protect database credentials and authentication secrets.

## 14. Confirmed Technical Decisions

| Decision | Selected Approach |
|---|---|
| Authentication | Supabase Auth |
| Session Management | Supabase session integration |
| Authorization | Backend task ownership validation |
| Backend Architecture | Modular Monolith |
| Application Structure | Feature-Based Clean Architecture |
| Database | Supabase PostgreSQL |
| ORM | Prisma |
| API Communication | REST and JSON |
| Task Identifier | UUID |
| Frontend State | React State and Custom Hooks |
| Frontend Styling | Tailwind CSS |
| Search and Filtering | Client-Side Processing |
| Testing | Manual, API and Basic Automated Testing |
| Git Workflow | Feature Branches and Pull Requests |
| Execution | Local Frontend and Backend |

## 15. Development Constraints

- Individual development.
- Manual application source code development.
- AI assistance restricted to learning and planning.
- Required technology stack.
- Clean Architecture requirements.
- Sensitive credential protection.
- Local application execution.
- Live demonstration.
- Original submission deadline of December 13, 2026.

## 16. Project Deliverables

- Complete GitHub source code repository.
- README with setup instructions.
- Application architecture documentation.
- Database design and ERD.
- REST API documentation.
- Functional frontend and backend.
- Environment configuration examples.
- Testing documentation.
- Live application demonstration.

## 17. Outstanding Verification

- Dedicated automatic token refresh testing.
- Final confirmation of remaining individual test cases.
- Clean installation verification.
- Comprehensive automated test coverage.
- Dependency security remediation.
- Final release and submission confirmation.

The exact submission procedure and any approved deadline extension are not established in this document.

## 18. Conclusion

TaskFlow provides personal task management functionality with authenticated access, backend ownership protection, database integration, and responsive application interfaces.

The implemented application includes the original mandatory features together with additional task organization and profile management capabilities.

Remaining verification and security limitations are documented separately.

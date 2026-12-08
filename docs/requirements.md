# TaskFlow – Requirement Analysis

## 1. Project Overview

**Project Name:** TaskFlow  
**Project Type:** Personal To-Do Management Application  
**Organization:** KangaroTech  
**Development Type:** Individual  
**Development Duration:** 7 Calendar Days  
**Submission Deadline:** December 13, 2026  
**Architecture:** Clean Architecture

TaskFlow is a full-stack web application designed to help users organize, manage, and track their daily tasks. The application allows registered users to securely create, view, update, and delete their personal tasks through a responsive and user-friendly interface.

## 2. Project Objectives

- Develop a functional and user-friendly task management application.
- Implement secure user authentication and access control.
- Allow users to manage their personal tasks independently.
- Implement reliable CRUD operations.
- Apply Clean Architecture principles to both frontend and backend development.
- Maintain clean, scalable, testable, and maintainable code.
- Follow professional Git and GitHub development practices.
- Provide appropriate testing and technical documentation.

## 3. Target Users

The application is intended for individuals who need to organize and manage their daily activities, including:

- Students
- Working professionals
- Individuals managing personal activities
- Users who need to track tasks, deadlines, and priorities

## 4. Functional Requirements

### 4.1 Authentication and Access Control

| ID | Requirement |
|---|---|
| FR-01 | Users shall be able to register an account. |
| FR-02 | Users shall be able to log in using valid credentials. |
| FR-03 | Users shall be able to log out securely. |
| FR-04 | Only authenticated users shall be able to access the personal dashboard and task APIs. |
| FR-05 | Users shall only be able to access and manage their own tasks. |

### 4.2 Task Management

| ID | Requirement |
|---|---|
| FR-06 | Users shall be able to create new tasks. |
| FR-07 | Users shall be able to view all their personal tasks. |
| FR-08 | Users shall be able to view individual task details. |
| FR-09 | Users shall be able to update existing tasks. |
| FR-10 | Users shall be able to delete their tasks. |
| FR-11 | Users shall be able to update task status. |
| FR-12 | Users shall be able to assign task priority. |
| FR-13 | Users shall be able to assign and update task due dates. |
| FR-14 | The system shall maintain task creation and modification timestamps. |

### 4.3 Task Information

Each task shall support the following information:

| Field | Description |
|---|---|
| Task ID | Unique task identifier |
| User ID | Identifier of the task owner |
| Title | Name of the task |
| Description | Additional task information |
| Status | Pending, In Progress, or Completed |
| Priority | Low, Medium, or High |
| Due Date | Expected task completion date |
| Created At | Task creation timestamp |
| Updated At | Most recent modification timestamp |

### 4.4 Dashboard

| ID | Requirement |
|---|---|
| FR-15 | The system shall provide a personal task management dashboard. |
| FR-16 | The dashboard shall display task information clearly. |
| FR-17 | The dashboard shall provide controls for creating, viewing, updating, and deleting tasks. |
| FR-18 | The system shall provide appropriate success and failure messages. |
| FR-19 | The system shall display appropriate loading, empty, and error states. |

## 5. Non-Functional Requirements

| ID | Requirement | Description |
|---|---|---|
| NFR-01 | Usability | The application shall provide a simple and intuitive interface. |
| NFR-02 | Responsiveness | The application shall support desktop, tablet, and mobile screen sizes. |
| NFR-03 | Security | User credentials and personal task information shall be protected. |
| NFR-04 | Maintainability | The application shall follow Clean Architecture and separation of concerns. |
| NFR-05 | Reliability | CRUD operations shall work reliably under normal usage conditions. |
| NFR-06 | Input Validation | User input shall be validated appropriately on the frontend and backend. |
| NFR-07 | Error Handling | The system shall handle errors and provide meaningful feedback. |
| NFR-08 | Testability | Important application functionalities and business rules shall be testable. |
| NFR-09 | Credential Protection | Sensitive information shall not be committed to the GitHub repository. |
| NFR-10 | Code Quality | Source code shall be readable, organized, and maintainable. |
| NFR-11 | Data Integrity | Database operations shall maintain accurate and consistent task information. |
| NFR-12 | Portability | The application shall be executable locally using documented setup instructions. |

## 6. Project Scope

### 6.1 In Scope

- User registration, login, and logout
- Authentication and authorization
- Personal task management dashboard
- Task creation, retrieval, updating, and deletion
- Task ownership and access control
- Task status management
- Task priority management
- Task due date management
- Responsive user interface
- Input validation and error handling
- Loading, empty, and error states
- Supabase PostgreSQL database integration
- Prisma ORM integration
- Clean Architecture implementation
- Basic application testing
- GitHub version control
- Project documentation
- Local application execution
- Live project demonstration

### 6.2 Out of Scope

The following features are excluded from the initial implementation:

- Administrative dashboard
- Team collaboration
- Social media authentication
- Email notifications
- File attachments
- Recurring tasks
- Calendar integration
- Real-time collaboration
- Advanced analytics
- AI-powered features
- Native mobile applications
- Microservices architecture
- Online production deployment

These features may be considered for future improvements if necessary.

## 7. User Stories

| ID | User Story |
|---|---|
| US-01 | As a new user, I want to register an account so that I can manage my personal tasks. |
| US-02 | As a registered user, I want to log in securely so that I can access my dashboard. |
| US-03 | As a user, I want to create tasks so that I can organize my daily activities. |
| US-04 | As a user, I want to view my tasks so that I can monitor my activities. |
| US-05 | As a user, I want to view individual task details so that I can understand task requirements. |
| US-06 | As a user, I want to edit my tasks so that I can keep task information up to date. |
| US-07 | As a user, I want to delete tasks that are no longer required. |
| US-08 | As a user, I want to update task status so that I can track my progress. |
| US-09 | As a user, I want to assign task priorities so that I can identify important tasks. |
| US-10 | As a user, I want to assign due dates so that I can manage deadlines. |
| US-11 | As a user, I want my tasks to remain private so that other users cannot access them. |
| US-12 | As a user, I want to log out securely so that my account remains protected. |

## 8. Acceptance Criteria

| ID | Scenario | Expected Result |
|---|---|---|
| AC-01 | Register using valid information | A new user account is created successfully. |
| AC-02 | Register using an existing email address | The system prevents duplicate registration and provides suitable feedback. |
| AC-03 | Login using valid credentials | The user is authenticated and can access the dashboard. |
| AC-04 | Login using invalid credentials | Access is denied and an appropriate error message is displayed. |
| AC-05 | Access a protected resource without authentication | Access is denied. |
| AC-06 | Create a task with valid information | The task is stored under the authenticated user's account. |
| AC-07 | Create a task with invalid information | The system rejects the request and displays validation feedback. |
| AC-08 | View the task list | Only tasks belonging to the authenticated user are displayed. |
| AC-09 | View an individual task | The correct task details are displayed to its owner. |
| AC-10 | Update an existing task | The updated information is saved successfully. |
| AC-11 | Delete an existing task | The selected task is removed successfully. |
| AC-12 | Change task status | The selected status is saved and displayed correctly. |
| AC-13 | Change task priority | The selected priority is saved and displayed correctly. |
| AC-14 | Update a task due date | The updated due date is saved correctly. |
| AC-15 | Access another user's task | Unauthorized reading, updating, and deletion are prevented. |
| AC-16 | View the dashboard without existing tasks | An appropriate empty state is displayed. |
| AC-17 | Wait for an API response | An appropriate loading state is displayed. |
| AC-18 | Experience an application or API error | A meaningful error message is displayed without exposing sensitive information. |
| AC-19 | Open the application on a mobile device | The interface adjusts to the screen size. |
| AC-20 | Log out | The authenticated session is ended and protected resources cannot be accessed using that session. |

## 9. Technical Constraints

### 9.1 Mandatory Technologies

| Technology | Purpose |
|---|---|
| Next.js | Frontend application development |
| NestJS | Backend API and server-side application logic |
| Supabase | Hosted PostgreSQL database |
| Prisma ORM | Database access and management |
| Git | Source code version control |
| GitHub | Repository management and feature integration |

### 9.2 Architecture Requirements

- Clean Architecture shall be applied to both frontend and backend.
- Business logic shall be separated from external frameworks and infrastructure.
- Dependencies shall follow the Clean Architecture Dependency Rule.
- Application responsibilities shall be separated appropriately.
- The architecture shall support maintainability and independent testing.

### 9.3 Version Control Requirements

- Maintain a dedicated public GitHub repository.
- Follow a feature-based branching workflow.
- Maintain meaningful and descriptive commit messages.
- Create pull requests for feature integration.
- Review changes before merging pull requests.
- Maintain an appropriate .gitignore file.
- Provide .env.example files without actual credentials.
- Never commit passwords, database credentials, API keys, or environment secrets.

### 9.4 Project Deliverables

- Complete GitHub source code repository
- Comprehensive README.md documentation
- Application architecture diagram
- Database ER diagram or equivalent database documentation
- Functional full-stack web application
- Environment configuration examples
- Live application demonstration

## 10. Assumptions and Pending Decisions

### 10.1 Confirmed Project Decisions

- The application supports multiple users.
- User authentication is required.
- Each user can manage only their own tasks.
- Clean Architecture applies to both frontend and backend.
- The developer will create an individual Supabase project.
- The GitHub repository will be public.
- Pull requests will be reviewed and merged by the developer.
- Local application execution is sufficient.
- The final demonstration will be conducted live.
- The submission deadline is December 13, 2026.

### 10.2 Proposed Assumptions

- The application will initially support standard registered users without administrative roles.
- Task management will be limited to individual users.
- Advanced functionality will be excluded from the initial implementation.
- The application will prioritize mandatory functionality, security, and usability.

### 10.3 Pending Technical Decisions

The following decisions will be finalized during the architecture and technical design phase:

- Authentication provider and authentication strategy
- Password and session management
- Frontend Clean Architecture structure
- Backend Clean Architecture structure
- Database schema and relationships
- API endpoint specifications
- Task field validation rules
- Default task status and priority
- Due date requirements and handling
- Frontend state management
- UI design and component structure
- Testing strategy
- Development branch naming conventions

### 10.4 Pending Clarifications

- Assigned mentor details
- Exact submission time and submission procedure
- Permitted use of AI-generated source code

## 11. Conclusion

TaskFlow aims to deliver a secure, reliable, maintainable, and user-friendly personal task management application using the required technologies and Clean Architecture principles.

This requirement analysis establishes the foundation for project planning, system architecture design, database design, API design, implementation, testing, and final delivery.

All implementation decisions shall align with the assignment requirements and professional software engineering practices.
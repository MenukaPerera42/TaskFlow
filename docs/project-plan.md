# TaskFlow – Project Plan

## 1. Project Overview

| Item | Details |
|---|---|
| Project Name | TaskFlow |
| Organization | KangaroTech |
| Project Type | Personal To-Do Management Application |
| Developer | Menuka Perera |
| Development Type | Individual |
| Duration | 7 Calendar Days |
| Start Date | December 7, 2026 |
| Submission Deadline | December 13, 2026 |
| Architecture | Clean Architecture |
| Demonstration | Live Demonstration |

TaskFlow is a full-stack web application that allows users to manage their daily tasks. Users can create an account, log in, create tasks, view task details, update tasks, and delete tasks.

I plan to develop this application using Clean Architecture and the mandatory technologies mentioned in the assignment.

## 2. Project Objectives

My main objectives for this project are:

- Develop a complete and functional task management application.
- Implement secure user authentication.
- Allow users to manage their own personal tasks.
- Implement all required CRUD operations.
- Apply Clean Architecture to both frontend and backend.
- Develop a clean and responsive user interface.
- Maintain readable and maintainable code.
- Follow professional Git and GitHub practices.
- Test important application functionalities.
- Complete the project within the given deadline.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend development |
| NestJS | Backend development and REST API |
| Supabase | Hosted PostgreSQL database |
| Prisma ORM | Database access and management |
| TypeScript | Type-safe application development |
| Git | Version control |
| GitHub | Source code management |
| VS Code | Development environment |

Additional libraries and development tools will be selected based on the project requirements.

## 4. Project Management Methodology

I plan to follow a Kanban-based and feature-driven development approach.

This approach will help me divide the project into smaller tasks, manage priorities, track development progress, and complete the project within the available time.

I plan to use GitHub Projects and GitHub Issues for task management.

The project board will contain the following statuses:

- To Do
- In Progress
- In Review
- Done

Each development feature will be managed using a separate GitHub issue or a group of related issues.

## 5. Project Epics and Task Breakdown

### EP-01 – Planning and Technical Design

The purpose of this epic is to understand the requirements and complete the technical design before starting implementation.

| Task ID | Task |
|---|---|
| PLAN-01 | Complete requirement analysis |
| PLAN-02 | Prepare project plan and task breakdown |
| PLAN-03 | Design frontend and backend architecture |
| PLAN-04 | Design database schema and ER diagram |
| PLAN-05 | Design API endpoints |
| PLAN-06 | Plan frontend components and user interface |
| PLAN-07 | Define Git and development workflow |

### EP-02 – Project Setup and Infrastructure

The purpose of this epic is to prepare the development environment and configure the required technologies.

| Task ID | Task |
|---|---|
| SETUP-01 | Create GitHub repository |
| SETUP-02 | Create project board and GitHub issues |
| SETUP-03 | Initialize Next.js frontend |
| SETUP-04 | Initialize NestJS backend |
| SETUP-05 | Create Supabase project |
| SETUP-06 | Configure Prisma ORM and database connection |
| SETUP-07 | Configure environment variables and Git ignore rules |

### EP-03 – Authentication and Authorization

The purpose of this epic is to provide secure user access and protect personal task information.

| Task ID | Task |
|---|---|
| AUTH-01 | Configure authentication strategy |
| AUTH-02 | Implement user registration |
| AUTH-03 | Implement user login |
| AUTH-04 | Implement logout and session management |
| AUTH-05 | Implement protected routes and API authorization |
| AUTH-06 | Implement task ownership and access control |

### EP-04 – Task Management Backend

The purpose of this epic is to implement the core task management functionality using Clean Architecture.

| Task ID | Task |
|---|---|
| TASK-01 | Implement task domain entity and business rules |
| TASK-02 | Define repository interfaces |
| TASK-03 | Implement task application use cases |
| TASK-04 | Implement Prisma repository adapters |
| TASK-05 | Implement task creation and retrieval APIs |
| TASK-06 | Implement task update and deletion APIs |
| TASK-07 | Implement input validation and error handling |

### EP-05 – Frontend Development

The purpose of this epic is to develop a clean, responsive, and user-friendly interface.

| Task ID | Task |
|---|---|
| UI-01 | Configure frontend Clean Architecture structure |
| UI-02 | Create reusable UI components |
| UI-03 | Develop login and registration pages |
| UI-04 | Develop dashboard and task list |
| UI-05 | Develop task creation and editing forms |
| UI-06 | Develop task details and deletion controls |
| UI-07 | Implement responsive layouts |
| UI-08 | Implement loading, empty, and error states |

### EP-06 – Application Integration

The purpose of this epic is to connect the frontend, backend, authentication, and database.

| Task ID | Task |
|---|---|
| INT-01 | Connect frontend authentication |
| INT-02 | Integrate task creation and retrieval APIs |
| INT-03 | Integrate task update and deletion APIs |
| INT-04 | Integrate task status, priority, and due dates |
| INT-05 | Implement success and error feedback |

### EP-07 – Testing and Quality Assurance

The purpose of this epic is to verify that the application works correctly and securely.

| Task ID | Task |
|---|---|
| TEST-01 | Test authentication functionality |
| TEST-02 | Test all CRUD operations |
| TEST-03 | Test user authorization and task ownership |
| TEST-04 | Test input validation and error handling |
| TEST-05 | Test responsive user interface |
| TEST-06 | Fix bugs and verify application stability |

### EP-08 – Documentation and Final Delivery

The purpose of this epic is to complete the required documentation and prepare the application for submission.

| Task ID | Task |
|---|---|
| DOC-01 | Complete README documentation |
| DOC-02 | Review architecture diagram and database ER diagram |
| DOC-03 | Review environment configuration examples |
| DOC-04 | Review Git history, pull requests, and secret protection |
| DOC-05 | Prepare live application demonstration |
| DOC-06 | Complete final submission |

## 6. Task Dependencies

I plan to follow the development sequence below:

1. Requirement analysis
2. Project planning
3. Clean Architecture design
4. Database design
5. API design
6. Frontend component and UI design
7. Git workflow planning
8. Project setup
9. Authentication and authorization
10. Backend and frontend development
11. Application integration
12. Final testing and debugging
13. Final documentation
14. Live demonstration and submission

I will complete the initial planning and design before starting application implementation.

Testing, documentation, and version control will also be maintained throughout the development process.

## 7. Requirement Prioritization

I plan to use the MoSCoW prioritization method to manage project requirements.

### 7.1 Must Have

- User registration and login
- User logout
- Authentication and authorization
- Personal task ownership
- Task creation
- Task retrieval
- Task updating
- Task deletion
- Task status management
- Task priority management
- Task due dates
- Responsive dashboard
- Input validation
- Error handling
- Loading and empty states
- Clean Architecture
- Database integration
- Basic testing
- Project documentation

### 7.2 Should Have

- Task deletion confirmation
- Reusable UI components
- Simple dashboard statistics
- Clear operation feedback

### 7.3 Could Have

- Task searching
- Task filtering
- Task sorting
- Dark mode

These features will only be considered after completing all mandatory requirements.

### 7.4 Won't Have

- Team collaboration
- Administrative dashboard
- Email notifications
- Real-time chat
- File attachments
- Calendar integration
- AI-powered features
- Microservices architecture
- Online production deployment

These features are outside the initial project scope.

## 8. Development Timeline

The development timeline is based on the seven-day schedule provided in the assignment.

| Day | Date | Planned Activities |
|---|---|---|
| Day 01 | Dec 7 | Requirement analysis, planning, architecture and database design |
| Day 02 | Dec 8 | Complete remaining technical design, project setup, database integration and initial implementation |
| Day 03 | Dec 9 | Authentication and core backend development |
| Day 04 | Dec 10 | Complete core backend and frontend development |
| Day 05 | Dec 11 | Complete CRUD operations and application integration |
| Day 06 | Dec 12 | Testing, debugging and documentation |
| Day 07 | Dec 13 | Final improvements, live demonstration and submission |

I will monitor my progress regularly and prioritize mandatory requirements to complete the project within the deadline.

## 9. Risk Assessment and Mitigation

| Risk | Severity | Mitigation |
|---|---|---|
| Limited development time | High | Prioritize mandatory requirements and follow the development plan |
| Unauthorized task access | High | Implement authentication and backend ownership checks |
| Exposed credentials | High | Use environment variables and proper Git ignore rules |
| Complex architecture | High | Apply Clean Architecture without unnecessary complexity |
| Database connection issues | Medium | Verify the database connection during project setup |
| Limited experience with technologies | Medium | Study relevant documentation and request technical guidance |
| Frontend and backend integration issues | Medium | Define API specifications before implementation |
| Application bugs | Medium | Perform regular testing and debugging |
| Unassigned mentor | Medium | Request technical guidance from available team members |
| Unnecessary additional features | Medium | Follow the defined project scope |

## 10. Git and Development Workflow

I plan to use a feature-based development workflow.

The proposed branch structure includes:

- main – Stable application version
- develop – Development integration branch
- feat/* – Feature development branches
- fix/* – Bug-fixing branches
- docs/* – Documentation branches
- test/* – Testing branches

For each feature, I plan to:

1. Create or select a GitHub issue.
2. Create an appropriate feature branch.
3. Implement the functionality manually.
4. Test the implemented functionality.
5. Create meaningful commits.
6. Push the branch to GitHub.
7. Create a pull request.
8. Review the changes.
9. Merge the approved changes.
10. Update the issue status.

I will avoid developing the entire project in a single commit or pushing all changes directly to the main branch.

## 11. Definition of Done

A development task will be considered complete when the relevant conditions below are satisfied:

- The functionality meets its requirements.
- The acceptance criteria are satisfied.
- The implementation follows Clean Architecture principles.
- The code is manually developed and understood.
- Input validation and error handling are implemented where necessary.
- The functionality has been tested.
- No sensitive credentials are exposed.
- The changes have been reviewed.
- Meaningful Git commits have been created.
- The relevant pull request has been reviewed and merged.
- Relevant documentation has been updated.
- The GitHub issue status has been updated.

## 12. Project Deliverables

The final project will include the following deliverables:

1. Complete GitHub repository with source code and meaningful commit history.
2. Comprehensive README documentation with setup instructions.
3. Application architecture diagram.
4. Database ER diagram or equivalent database documentation.
5. Fully functional TaskFlow application.
6. Environment configuration examples without actual credentials.
7. Live demonstration of the completed application.

## 13. Development Constraints

The following constraints must be followed throughout the development process:

- The project must be completed individually.
- The application must use the mandatory technologies.
- Clean Architecture must be applied to both frontend and backend.
- Application source code must be developed manually.
- AI tools may only be used for learning and planning.
- Sensitive information must not be committed to GitHub.
- Professional Git and GitHub practices must be maintained.
- The application must be executable locally.
- The project must be completed by December 13, 2026.

## 14. Success Criteria

The project will be considered successful when:

- Users can register and log in securely.
- Users can manage their own tasks.
- Unauthorized access to other users' tasks is prevented.
- All required CRUD operations work correctly.
- Task status, priority, and due dates are managed correctly.
- The user interface is responsive and user-friendly.
- The application follows Clean Architecture principles.
- Important functionalities have been tested.
- All required deliverables are completed.
- I can explain the architecture and technical decisions during the final demonstration.

## 15. Conclusion

This project plan provides a structured approach for developing the TaskFlow application.

I will follow the planned development stages, prioritize mandatory requirements, maintain code quality, and apply professional software engineering practices throughout the project.

My goal is to complete a secure, functional, maintainable, and user-friendly application within the given deadline.
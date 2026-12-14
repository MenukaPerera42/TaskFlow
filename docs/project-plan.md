
# TaskFlow – Project Plan

## 1. Project Overview

| Property | Details |
|---|---|
| Project Name | TaskFlow |
| Organization | Kangaro Tech |
| Developer | Menuka Perera |
| Project Type | Personal Task Management Application |
| Development Type | Individual |
| Planned Duration | 7 Calendar Days |
| Start Date | December 7, 2026 |
| Original Submission Deadline | December 13, 2026 |
| Architecture | Clean Architecture |
| Delivery Method | GitHub Repository and Live Demonstration |
| Progress Review Date | December 14, 2026 |

TaskFlow is a full-stack personal task management application that allows users to organize daily activities, manage priorities, and track task completion.

This document records the original development plan and the current implementation progress.

The original assignment deadline has not been changed in this document.

## 2. Project Objectives

- Develop a functional full-stack application.
- Implement managed user authentication.
- Support personal task CRUD operations.
- Protect task ownership.
- Apply Clean Architecture principles.
- Develop a responsive user interface.
- Maintain professional version control practices.
- Perform application testing.
- Prepare technical documentation.
- Demonstrate the completed application.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend development |
| React | User interface |
| Tailwind CSS | Application styling |
| NestJS | Backend REST API |
| TypeScript | Application development |
| Supabase Auth | Authentication |
| Supabase PostgreSQL | Persistent data storage |
| Prisma ORM | Database operations |
| Vitest | Automated backend testing |
| ESLint | Frontend linting |
| Oxlint | Backend linting |
| Git | Version control |
| GitHub | Repository and pull request management |
| VS Code | Development environment |

## 4. Development Methodology

The project follows a feature-driven development approach supported by incremental implementation and Git-based version control.

The original project plan proposed Kanban-based task management.

Typical task stages are:

- To Do
- In Progress
- In Review
- Done

Features are implemented, tested, committed, and integrated through separate Git branches and pull requests.

GitHub Projects and issue tracking were included in the original planning approach. Complete board and issue status verification is not included in this report.

## 5. Project Epics and Task Breakdown

### EP-01 – Planning and Technical Design

| Task ID | Task | Status |
|---|---|---|
| PLAN-01 | Requirement analysis | Completed |
| PLAN-02 | Project planning | Completed |
| PLAN-03 | Architecture design | Completed |
| PLAN-04 | Database schema and ERD | Completed |
| PLAN-05 | REST API design | Completed |
| PLAN-06 | Frontend UI planning | Included in architecture |
| PLAN-07 | Git workflow planning | Completed |

### EP-02 – Project Setup and Infrastructure

| Task ID | Task | Status |
|---|---|---|
| SETUP-01 | GitHub repository | Completed |
| SETUP-02 | Project board and GitHub issues | Not independently verified |
| SETUP-03 | Next.js initialization | Completed |
| SETUP-04 | NestJS initialization | Completed |
| SETUP-05 | Supabase project setup | Completed |
| SETUP-06 | Prisma database integration | Completed |
| SETUP-07 | Environment configuration | Completed |

### EP-03 – Authentication and Authorization

| Task ID | Task | Status |
|---|---|---|
| AUTH-01 | Supabase authentication | Implemented |
| AUTH-02 | User registration | Implemented |
| AUTH-03 | User login | Implemented |
| AUTH-04 | Logout and session management | Implemented |
| AUTH-05 | Protected routes and APIs | Implemented |
| AUTH-06 | Task ownership | Implemented |
| AUTH-07 | Revoked session recovery | Implemented |
| AUTH-08 | Profile management | Implemented |
| AUTH-09 | Automatic token refresh verification | Pending dedicated verification |

### EP-04 – Backend Task Management

| Task ID | Task | Status |
|---|---|---|
| TASK-01 | Task domain models | Completed |
| TASK-02 | Repository contracts | Completed |
| TASK-03 | Application use cases | Completed |
| TASK-04 | Prisma repository | Completed |
| TASK-05 | Create and retrieve APIs | Completed |
| TASK-06 | Update and delete APIs | Completed |
| TASK-07 | Validation and error handling | Completed |

### EP-05 – Frontend Development

| Task ID | Task | Status |
|---|---|---|
| UI-01 | Feature-based architecture | Completed |
| UI-02 | Reusable UI components | Completed |
| UI-03 | Authentication pages | Completed |
| UI-04 | Personal dashboard | Completed |
| UI-05 | Task forms | Completed |
| UI-06 | Task details and deletion | Completed |
| UI-07 | Responsive layouts | Implemented |
| UI-08 | Loading and error states | Completed |
| UI-09 | Search, filtering and sorting | Completed |
| UI-10 | Calendar and scheduled tasks | Completed |
| UI-11 | Dashboard statistics | Completed |
| UI-12 | Application branding | Implemented |
| UI-13 | Profile settings | Completed |

### EP-06 – Application Integration

| Task ID | Task | Status |
|---|---|---|
| INT-01 | Frontend authentication integration | Completed |
| INT-02 | Create and retrieve task integration | Completed |
| INT-03 | Update and delete task integration | Completed |
| INT-04 | Status, priority and due dates | Completed |
| INT-05 | Operation feedback | Completed |
| INT-06 | Invalid session handling | Implemented |
| INT-07 | Network failure handling | Implemented |

### EP-07 – Testing and Quality Assurance

| Task ID | Task | Status |
|---|---|---|
| TEST-01 | Authentication testing | Mostly completed |
| TEST-02 | Task management testing | Performed |
| TEST-03 | User isolation testing | Completed |
| TEST-04 | Validation and error testing | Performed |
| TEST-05 | Browser and responsive testing | Reported completed |
| TEST-06 | Authentication bug fixing | Completed |
| TEST-07 | Build verification | Passed |
| TEST-08 | Dependency security review | Findings outstanding |
| TEST-09 | Comprehensive automated testing | Limited coverage |

Detailed verification results are maintained in [Testing Report](testing.md).

### EP-08 – Documentation and Final Delivery

| Task ID | Task | Status |
|---|---|---|
| DOC-01 | README documentation | Updated |
| DOC-02 | Architecture documentation | Updated |
| DOC-03 | API documentation | Updated |
| DOC-04 | Database documentation | Updated in finalization |
| DOC-05 | Testing report | Prepared for finalization |
| DOC-06 | Environment example review | Completed |
| DOC-07 | Final release | Pending |
| DOC-08 | Live demonstration | Pending confirmation |
| DOC-09 | Final submission | Pending confirmation |

## 6. Original Requirement Prioritization

The original project plan used MoSCoW prioritization.

### Must Have

- User registration, login, and logout.
- Authentication and authorization.
- Personal task ownership.
- Task CRUD operations.
- Task status and priority management.
- Task due dates.
- Responsive dashboard.
- Input validation.
- Error handling.
- Clean Architecture.
- Database integration.
- Basic testing.
- Technical documentation.

### Should Have

- Task deletion confirmation.
- Reusable UI components.
- Dashboard statistics.
- Clear operation feedback.

### Could Have

- Task searching.
- Task filtering.
- Task sorting.
- Dark mode.

### Additional Implemented Features

The final implementation extends the original mandatory scope with:

- Task search, filtering, and sorting.
- Interactive calendar.
- Date-based scheduled tasks.
- Overdue task reminders.
- Overall completion progress.
- Profile display name management.
- Password change functionality.
- Improved invalid session recovery.
- Application branding.

The calendar is an internal task calendar rather than integration with an external calendar service.

Dark mode is not included.

### Out of Scope

- Team collaboration.
- Administrative dashboard.
- Email notifications.
- Real-time chat.
- File attachments.
- Recurring tasks.
- External calendar synchronization.
- AI-powered functionality.
- Microservices.
- Production deployment.

## 7. Original Development Timeline

| Day | Date | Planned Activities |
|---|---|---|
| Day 01 | Dec 7 | Requirements, planning, architecture and database design |
| Day 02 | Dec 8 | Remaining technical design and project setup |
| Day 03 | Dec 9 | Authentication and backend development |
| Day 04 | Dec 10 | Backend and frontend implementation |
| Day 05 | Dec 11 | CRUD operations and integration |
| Day 06 | Dec 12 | Testing, debugging and documentation |
| Day 07 | Dec 13 | Final improvements, demonstration and submission |

This table represents the original plan, not a verified daily work log.

## 8. Finalization Status

Final testing and documentation activities continued on December 14, 2026.

Activities included:

- Authentication bug fixing.
- Revoked session recovery improvements.
- Frontend and backend build verification.
- Application testing.
- Dependency security audits.
- Browser and responsive testing.
- Technical documentation updates.
- Release preparation.

The original submission deadline remains December 13, 2026.

An approved deadline extension has not been established in this report.

## 9. Risk Assessment

| Risk | Severity | Mitigation or Current Status |
|---|---|---|
| Limited development time | High | Prioritize mandatory requirements |
| Unauthorized task access | High | Backend ownership verification |
| Credential exposure | High | Environment files and secret management |
| Excessive architectural complexity | Medium | Modular monolith and feature-based structure |
| Database connection failures | Medium | Prisma connectivity verification |
| Authentication session failures | High | Improved invalid session handling |
| Dependency vulnerabilities | High | Document findings and review compatible remediation |
| Limited automated testing | Medium | Manual testing and future automated coverage |
| Additional feature scope | Medium | Avoid further nonessential development |
| Production deployment risks | High | Limit current delivery to local execution |

## 10. Git Workflow

The project uses feature-based branching.

| Branch | Purpose |
|---|---|
| main | Stable release |
| develop | Development integration |
| feat/* | Feature development |
| fix/* | Bug fixes |
| docs/* | Documentation updates |
| test/* | Testing changes, when required |

The development workflow consists of implementation, local verification, commits, feature branch pushes, pull requests, review, and integration.

## 11. Pull Request Progress

| Pull Request | Purpose | Status |
|---|---|---|
| PR #1 | Earlier project development integration | Merged |
| PR #2 | Earlier project development integration | Merged |
| PR #3 | Earlier project development integration | Merged |
| PR #4 | Integration testing improvements | Merged |
| PR #5 | UI/UX improvements | Merged |
| PR #6 | Authentication session recovery | Merged |

The latest confirmed implementation merge is:

- Merge commit: f6cd1ec
- Feature commit: dc2532d

Final documentation is prepared on the docs/final-documentation branch.

The final release to main remains pending.

## 12. Definition of Done

A task is considered complete when:

- The relevant requirement is implemented.
- Expected behavior is verified.
- Validation and error handling are included where required.
- Changes are reviewed.
- Source code is understandable and maintainable.
- Sensitive credentials are protected.
- Relevant documentation is updated.
- Changes are committed and integrated appropriately.

Implementation completion does not automatically mean that every possible test has passed.

## 13. Project Deliverables

| Deliverable | Status |
|---|---|
| GitHub repository | Available |
| Frontend application | Implemented |
| Backend application | Implemented |
| Supabase database | Configured |
| README documentation | Updated |
| Architecture documentation | Updated |
| Database ERD | Available |
| API documentation | Updated |
| Environment examples | Available |
| Testing report | Prepared for finalization |
| Stable main release | Pending |
| Live demonstration | Pending confirmation |
| Submission | Pending confirmation |

## 14. Development Constraints

- Individual development assignment.
- Required frontend and backend frameworks.
- Supabase PostgreSQL and Prisma ORM.
- Clean Architecture principles.
- Manual application source code development.
- AI assistance restricted to learning and planning.
- Protection of sensitive credentials.
- Professional Git and GitHub workflow.
- Local application execution.
- Live demonstration.

## 15. Remaining Work

- Complete outstanding session lifecycle verification.
- Confirm any remaining individual test results.
- Review final documentation against implementation.
- Verify root page and favicon.
- Verify clean installation instructions.
- Review known dependency security findings.
- Confirm credential history protection and any necessary rotations.
- Complete final build verification.
- Integrate documentation changes.
- Prepare the stable release.
- Complete demonstration and submission.

## 16. Success Criteria

The project should demonstrate:

- Working authentication.
- Personal task management.
- Protected task ownership.
- Reliable CRUD operations.
- Responsive application design.
- Clear architectural separation.
- Documented installation and configuration.
- Meaningful Git history.
- Appropriate testing evidence.
- Understanding of technical decisions and limitations.

## 17. Conclusion

TaskFlow implements the core requirements of the personal task management assignment together with additional usability features.

The remaining activities focus on final verification, documentation, security review, release preparation, and demonstration.

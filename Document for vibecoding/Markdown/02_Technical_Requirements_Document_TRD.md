---
title: "Technical Requirements Document (TRD)"
subtitle: "Smart Grievance Redressal and Complaint Management System"
---

## 1. Confirmed Technology Stack

This stack is fixed for the project and is not to be substituted:

| Layer | Technology | Notes |
|-------|------------|-------|
| Frontend | **React.js** (functional components + hooks) | Responsive, role-based views |
| Backend | **Java 17+ with Spring Boot** | Layered as Controller → Service → Repository |
| Database | **PostgreSQL** | Relational schema, see Backend Schema document |
| Security | **Spring Security + JWT** | Stateless auth, Role-Based Access Control |
| API style | **RESTful JSON APIs** | Consumed by the React frontend |
| Build tools | Maven (backend), npm/Vite or Create React App (frontend) | |
| Version control | Git + GitHub | Feature-branch workflow |

## 2. Architecture Requirements

- 3-tier architecture: Presentation (React) → Business logic (Spring Boot) → Data (PostgreSQL).
- Backend exposes REST endpoints only; no server-rendered HTML pages.
- Stateless authentication: every protected request carries a JWT in the `Authorization: Bearer <token>` header; the server holds no session state.
- CORS must be explicitly configured to allow the React dev server (and later, the deployed frontend origin) to call the API.

## 3. Environment Requirements

| Environment | Purpose | Notes |
|-------------|---------|-------|
| Local development | Each team member runs backend (`localhost:8080`) and frontend (`localhost:3000` or `5173`) separately | Use `.env`/`application.yml` for DB credentials, never hard-code them |
| Local PostgreSQL instance | Schema matches the Backend Schema document | Use Flyway or Hibernate `ddl-auto=update` only in development, never in a shared/demo DB without review |
| Demo/deployment (optional) | A single reachable instance for the viva demo | Can be a free-tier cloud DB (e.g. Render, Railway, Neon) + a simple backend/frontend host; this is optional polish, not a core requirement |

## 4. API Requirements

- All endpoints versioned under `/api/...` as listed in the System Design Document (e.g. `/api/auth/login`, `/api/complaints`, `/api/admin/dashboard`).
- Every write endpoint (`POST`, `PUT`) must validate its request body (Spring `@Valid` + DTO validation annotations) and return meaningful HTTP status codes (`400` for validation errors, `401`/`403` for auth failures, `404` for missing resources).
- File upload endpoint must restrict file type (PDF/JPG/PNG only) and a maximum file size (e.g. 5 MB per file) at both the frontend and backend.

## 5. Security Requirements

- Passwords hashed with BCrypt — never stored or logged in plain text.
- JWT must have a defined expiry (e.g. 24 hours) and be verified on every protected request via a Spring Security filter.
- Role checks enforced on the backend (`@PreAuthorize` or method security) — the frontend hiding a button is not sufficient security by itself.
- Uploaded files should be stored outside the web root (or in object storage) and served only through an authenticated endpoint, not as static public files.

## 6. Performance & Scalability Requirements

- Target response time: 2–3 seconds for standard operations, consistent with the SRS.
- Minimum concurrent-user target for the demo: 100 simulated users (can be verified with a simple load test using a tool like JMeter or k6, as a stretch goal rather than a hard requirement).
- Database indexes on frequently filtered columns: `complaints.status`, `complaints.department_id`, `complaints.citizen_id`.

## 7. Development & QA Tooling

- **Git/GitHub** for version control and collaboration between the three team members.
- **Postman** for manual API testing during backend development, before the frontend is wired up.
- **Browser DevTools** for frontend debugging and network inspection.
- Basic unit tests for service-layer logic (especially the auto-assignment rule) and at least a few integration tests for the authentication flow, as covered in Chapter 6 of the Project Report.

## 8. Constraints

- Tech stack is fixed per project brief — no alternative frameworks or databases should be introduced mid-project without explicit sign-off from the guide.
- The project targets a web-only delivery for this academic cycle; a mobile app and third-party government portal integration are explicitly future scope, not current requirements.

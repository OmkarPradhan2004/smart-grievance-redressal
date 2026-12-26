---
title: "System Design Document"
subtitle: "Smart Grievance Redressal and Complaint Management System"
date: "Version 1.0"
---

## 1. System Architecture

The system follows a **3-Tier Architecture**:

1. **Presentation Layer** → React.js (Frontend)
2. **Business Logic Layer** → Spring Boot (Backend APIs)
3. **Data Layer** → PostgreSQL Database

```
Citizen / Officer / Admin
          |
     React.js Frontend
          | (REST APIs + JWT)
     Spring Boot Backend
          |
     PostgreSQL Database
```

## 2. High-Level Modules

| Module                  | Description                                     |
|---------------------------|--------------------------------------------------|
| Authentication Module      | Login, Registration, JWT Token generation         |
| User Management             | Role-based user handling                           |
| Complaint Module             | Create, View, Update, Track complaints             |
| Document Upload Module      | Handle supporting files                             |
| Assignment Engine            | Auto-assign department based on category           |
| Dashboard & Analytics        | Admin statistics and reports                        |
| Escalation Module            | Escalate delayed complaints                         |

## 3. Database Design (ER Overview)

### Major Tables

**1. users**
id, name, email, password, role, department_id, created_at

**2. departments**
id, name, description

**3. categories**
id, name, department_id (for auto-assignment)

**4. complaints**
id, title, description, category_id, citizen_id, department_id, status, location, created_at, updated_at

**5. complaint_documents**
id, complaint_id, file_name, file_path, uploaded_at

**6. complaint_status_history**
id, complaint_id, status, remarks, updated_by, updated_at

**7. escalations**
id, complaint_id, escalated_by, reason, escalated_at

## 4. Status Workflow

```
Submitted -> Under Review -> In Progress -> Resolved
                  |
               Rejected
                  |
             Escalated (if delayed)
```

## 5. Role-Based Access

| Feature                    | Citizen | Officer          | Admin |
|-------------------------------|---------|---------------------|-------|
| Submit Complaint                | Yes     | No                   | No    |
| View Own Complaints              | Yes     | No                   | Yes   |
| Update Status                      | No      | Yes                  | Yes   |
| View All Complaints                | No      | Department only    | Yes   |
| Escalate Complaint                 | No      | No                   | Yes   |
| View Analytics                      | No      | Limited              | Yes   |

## 6. API Design (Sample Endpoints)

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`

### Complaints
- `POST /api/complaints`
- `GET /api/complaints/my`
- `GET /api/complaints/{id}`
- `PUT /api/complaints/{id}/status`

### Admin
- `GET /api/admin/dashboard`
- `POST /api/admin/escalate/{id}`

### Officer
- `GET /api/officer/complaints`

## 7. Security Design

- Passwords stored using BCrypt
- JWT tokens with expiration
- Role-based method security in Spring Boot
- CORS configuration
- File type and size validation for uploads

## 8. Future Enhancements (Design Consideration)

- SMS / Email notifications
- Mobile application
- AI-based complaint categorization
- Integration with government portals

---

**End of Design Document**

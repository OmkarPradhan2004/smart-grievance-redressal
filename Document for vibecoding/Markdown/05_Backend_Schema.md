---
title: "Backend Schema"
subtitle: "Core data structure — Smart Grievance Redressal and Complaint Management System"
---

## Legend

| Symbol | Meaning |
|--------|---------|
| PK | Primary Key |
| FK | Foreign Key |
| 1–1 | One-to-One |
| 1–N | One-to-Many |
| N–N | Many-to-Many |

## 1. users

| Field | Type | Key | Notes |
|-------|------|-----|-------|
| id | BIGINT | PK | |
| name | VARCHAR | | |
| email | VARCHAR | | unique |
| password | VARCHAR | | BCrypt hash |
| role | VARCHAR/ENUM | | `CITIZEN`, `OFFICER`, `ADMIN` |
| department_id | BIGINT | FK → departments.id | null for citizens/admins |
| created_at | TIMESTAMP | | |

## 2. departments

| Field | Type | Key | Notes |
|-------|------|-----|-------|
| id | BIGINT | PK | |
| name | VARCHAR | | e.g. "Water Supply", "Roads & Infrastructure" |
| description | TEXT | | |

## 3. categories

| Field | Type | Key | Notes |
|-------|------|-----|-------|
| id | BIGINT | PK | |
| name | VARCHAR | | e.g. "Water Leakage", "Pothole" |
| department_id | BIGINT | FK → departments.id | drives auto-assignment |

## 4. complaints

| Field | Type | Key | Notes |
|-------|------|-----|-------|
| id | BIGINT | PK | |
| title | VARCHAR | | |
| description | TEXT | | |
| category_id | BIGINT | FK → categories.id | |
| citizen_id | BIGINT | FK → users.id | |
| department_id | BIGINT | FK → departments.id | set automatically from category |
| status | VARCHAR/ENUM | | `SUBMITTED`, `UNDER_REVIEW`, `IN_PROGRESS`, `RESOLVED`, `REJECTED`, `ESCALATED` |
| location | VARCHAR | | |
| created_at | TIMESTAMP | | |
| updated_at | TIMESTAMP | | |

## 5. complaint_documents

| Field | Type | Key | Notes |
|-------|------|-----|-------|
| id | BIGINT | PK | |
| complaint_id | BIGINT | FK → complaints.id | |
| file_name | VARCHAR | | |
| file_path | VARCHAR | | |
| uploaded_at | TIMESTAMP | | |

## 6. complaint_status_history

| Field | Type | Key | Notes |
|-------|------|-----|-------|
| id | BIGINT | PK | |
| complaint_id | BIGINT | FK → complaints.id | |
| status | VARCHAR/ENUM | | snapshot of status at this point |
| remarks | TEXT | | officer's note |
| updated_by | BIGINT | FK → users.id | |
| updated_at | TIMESTAMP | | |

## 7. escalations

| Field | Type | Key | Notes |
|-------|------|-----|-------|
| id | BIGINT | PK | |
| complaint_id | BIGINT | FK → complaints.id | |
| escalated_by | BIGINT | FK → users.id | admin who escalated |
| reason | TEXT | | |
| escalated_at | TIMESTAMP | | |

## Relationships Overview

```
departments 1-N categories        one department, many categories
departments 1-N users              one department, many officers
departments 1-N complaints         one department, many complaints
categories  1-N complaints         one category, many complaints
citizen     1-N complaints         one citizen, many complaints
complaints  1-N complaint_documents       many attached files
complaints  1-N complaint_status_history  many history entries
complaints  1-N escalations        usually escalated once
officer/admin 1-N complaint_status_history  many updates made
```

## Indexing Recommendations

- `complaints(status)` — used by every dashboard filter
- `complaints(department_id)` — used by the officer queue
- `complaints(citizen_id)` — used by "My Complaints"
- `complaint_status_history(complaint_id)` — used to build the citizen's timeline

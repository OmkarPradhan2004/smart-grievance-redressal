---
title: "AppFlow"
subtitle: "Screen-by-screen flow — Smart Grievance Redressal and Complaint Management System"
---

This document maps the screen-to-screen journey for each of the three roles. It is meant to guide React routing/page structure, not final visual design (see the UI/UX Design Brief for that).

## 1. Shared Entry Flow

```
START
  |
  v
1. Landing / Splash  -->  2. Login  -->  3. Register (if no account)
                              |                |
                              v                v
          4. Role-based redirect
             (Citizen / Officer / Admin Dashboard)
```

- **1. Landing / Splash** — Project name, short tagline ("Track your complaint, every step of the way"), Login and Register buttons.
- **2. Login** — Email + password, JWT issued on success, role read from the token to decide the redirect target.
- **3. Register** — Available to citizens only; officer and admin accounts are created by the administrator, not self-registered.
- **4. Role-based redirect** — same login screen, three possible destinations depending on the authenticated user's role.

## 2. Citizen Flow

```
Citizen Dashboard ("My Complaints")
  |-- 2a. File New Complaint
  |       Category -> Description -> Location -> Upload Documents -> Submit
  |       (On submit: backend auto-assigns department)
  |
  |-- 2b. Complaint List
  |       Filter by status (Submitted / Under Review / In Progress /
  |                         Resolved / Rejected / Escalated)
  |
  |-- 2c. Complaint Detail
          Status tracker (visual timeline) + officer remarks
          + uploaded documents
```

1. **Citizen Dashboard** — summary cards (total complaints, pending, resolved) + "File New Complaint" call-to-action.
2. **File New Complaint** — a single form: category dropdown (drives auto-assignment), description, location, file upload (PDF/JPG/PNG).
3. **Complaint List** — table/card list, sortable/filterable by status.
4. **Complaint Detail** — status history shown as a timeline (Submitted → Under Review → In Progress → Resolved/Rejected/Escalated), with any officer remarks and attached documents.

## 3. Department Officer Flow

```
Officer Dashboard (Department Queue)
  |-- 3a. Complaint List (own department only)
  |       Filter: New / Under Review / In Progress
  |
  |-- 3b. Complaint Detail
          View citizen's documents -> Update Status -> Add Remarks -> Save
```

1. **Officer Dashboard** — queue of complaints assigned to the officer's own department, with status filters.
2. **Complaint Detail (Officer view)** — same complaint information as the citizen sees, plus an action panel: change status, write a remark/resolution note.
3. Every save writes a new row to `complaint_status_history` (see Backend Schema), which is what powers the citizen's timeline view.

## 4. Administrator Flow

```
Admin Dashboard (Analytics)
  |-- 4a. Analytics Overview
  |       Total / Pending / Resolved / Escalated, department-wise breakdown
  |
  |-- 4b. All Complaints
  |       Full list across every department, with filters
  |
  |-- 4c. Escalation
  |       Complaints past SLA highlighted -> "Escalate" action
  |       -> reason logged
  |
  |-- 4d. Department & Category Management
          Add/edit departments and categories
          (feeds the auto-assignment engine)
```

1. **Analytics Overview** — the first screen after admin login; charts/cards summarising system health.
2. **All Complaints** — the only view with cross-department visibility.
3. **Escalation** — complaints that have exceeded the defined time limit are visually flagged; the admin can escalate with a reason, which is recorded in the `escalations` table.
4. **Department & Category Management** — where the predefined category → department mapping used by the auto-assignment engine is maintained.

## 5. Navigation Notes

- A single top-level route guard reads the role from the JWT and prevents a citizen from reaching `/officer/*` or `/admin/*` routes, and vice versa (enforced again on the backend — see TRD, Section 5).
- The "Complaint Detail" screen is shared across all three roles as one component, with the action panel at the bottom conditionally rendered based on role.

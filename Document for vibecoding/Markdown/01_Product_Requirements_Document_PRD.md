---
title: "Product Requirements Document (PRD)"
subtitle: "Smart Grievance Redressal and Complaint Management System"
author: "Pasupureddy Sumanth · Omkar Pradhan · Sagar Sahu"
date: "Guide: Dr. D Anil Kumar — GIET University, Odisha, Gunupur"
---

## 1. Overview

The Smart Grievance Redressal and Complaint Management System is a role-based web platform that lets citizens register public complaints against government departments, have those complaints automatically routed to the right department, track their resolution in real time, and escalate them if they are not resolved in time.

The product exists to replace the current, mostly offline or semi-digital grievance process — where a citizen has no visibility into who is handling their complaint or how long it will take — with a single transparent system that both the citizen and the department can see and act on.

**Product name:** Smart Grievance Redressal and Complaint Management System
**Platform:** Web application (desktop and mobile browser)
**Primary users:** Citizens, Department Officers, Administrators

## 2. Goals & Objectives

| Goal | Why it matters |
|------|------------------|
| Give citizens a simple way to file and track complaints | Removes the "black box" feeling of not knowing complaint status |
| Automatically route complaints to the correct department | Removes manual sorting delay and misrouting |
| Give officers a focused queue of only their department's complaints | Keeps officers accountable for a clearly owned workload |
| Give administrators visibility across all departments | Enables oversight and escalation of delayed cases |
| Keep the system secure and role-restricted | Citizen data and department actions must not be accessible to the wrong role |

These goals map directly to the project's stated objectives: reduce paperwork, improve accountability, save time, and improve citizen–department communication.

## 3. Requirements (Product-Level Summary)

This PRD gives the product-level view; the detailed, numbered functional/non-functional requirements (FR1–FR15 and performance/security/usability requirements) are specified in the **Software Requirements Specification (SRS)** document, which this PRD is consistent with.

- A citizen must be able to register, log in, submit a complaint with a category, description, location and supporting documents, and track its status.
- A complaint must be automatically assigned to a department the moment it is submitted, based on its category — no manual routing step.
- An officer must only ever see complaints belonging to their own department.
- An administrator must be able to see every complaint, view system-wide analytics, and manually escalate a complaint that has crossed its resolution SLA.
- Every status change must be recorded with who made it and when, so a complaint's full history can be shown to the citizen.

## 4. User Experience

- **Citizen:** Register/Login → Dashboard with "My Complaints" → "File New Complaint" form (category, description, location, file upload) → Complaint detail page with a visual status tracker.
- **Officer:** Login → Dashboard showing only their department's queue, filterable by status → Complaint detail page with an "Update Status" and "Add Remarks" action.
- **Administrator:** Login → Analytics dashboard (totals, pending, resolved, escalated, department-wise breakdown) → All-complaints table → Escalate action on any complaint past its SLA.

The experience should feel closer to a courier-tracking page (clear, linear status states) than a ticketing tool, since the primary audience is an ordinary citizen, not a technical user.

## 5. Success Metrics

For a final-year academic project, "success" is demonstrated rather than measured in production, so the metrics below are the ones to show at the demo/viva and validate during testing:

| Metric | Target for demo |
|--------|-------------------|
| Correct auto-assignment of a complaint to department | 100% of test cases route correctly based on category |
| End-to-end status update visible to citizen | Status change by an officer reflects on the citizen's tracking view without a page-breaking error |
| Role isolation | An officer cannot view another department's complaints; a citizen cannot access admin or officer routes |
| Escalation trigger | A complaint left "Under Review"/"In Progress" past the defined SLA window appears in the admin's escalation list |
| Document upload integrity | Uploaded PDF/JPG/PNG is stored, retrievable, and validated for type and size |

## 6. Out of Scope (for this version)

- Mobile application (native) — web is mobile-responsive instead
- Payment integration
- SMS/email notifications and AI-based auto-categorization — listed as future enhancements, not part of the current build

---
title: "Software Requirements Specification (SRS)"
subtitle: "Smart Grievance Redressal and Complaint Management System"
author: "Project Team: Pasupureddy Sumanth, Omkar Pradhan, Sagar Sahu"
date: "Document Version 1.0 — Guided by Dr. D Anil Kumar"
---

## 1. Introduction

### 1.1 Purpose
This document specifies the functional and non-functional requirements of the Smart Grievance Redressal and Complaint Management System. It serves as a reference for developers, testers, and project evaluators.

### 1.2 Scope
The system is a web-based application that allows citizens to register public complaints, track their status, and enables department officers and administrators to manage and resolve those complaints efficiently.

### 1.3 Definitions and Acronyms
- **JWT** – JSON Web Token
- **RBAC** – Role-Based Access Control
- **API** – Application Programming Interface
- **SLA** – Service Level Agreement

## 2. Overall Description

### 2.1 Product Perspective
The system is a standalone web application with three user roles. It follows a client-server architecture with a React.js frontend and a Spring Boot backend.

### 2.2 User Classes

| User Role          | Description                                      |
|---------------------|--------------------------------------------------|
| Citizen              | Registers and tracks complaints                  |
| Department Officer   | Manages complaints of a specific department       |
| Administrator        | Monitors system and escalates unresolved cases    |

### 2.3 Operating Environment
- Web Browser (Chrome, Firefox, Edge)
- Backend Server (Spring Boot)
- PostgreSQL Database

## 3. Functional Requirements

### 3.1 User Authentication & Authorization
- FR1: Users shall be able to register and login.
- FR2: System shall authenticate users using JWT.
- FR3: Access shall be controlled based on user roles (RBAC).

### 3.2 Complaint Management (Citizen)
- FR4: Citizen shall be able to submit a new complaint (title, description, category, location, documents).
- FR5: Citizen shall be able to view a list of their submitted complaints.
- FR6: Citizen shall be able to track the real-time status of any complaint.
- FR7: Citizen shall be able to upload supporting documents (PDF/JPG/PNG).

### 3.3 Complaint Management (Department Officer)
- FR8: Officer shall view only complaints assigned to their department.
- FR9: Officer shall update complaint status (Under Review, In Progress, Resolved, Rejected).
- FR10: Officer shall add remarks/resolution notes.

### 3.4 Administrator Functions
- FR11: Admin shall view all complaints across departments.
- FR12: Admin shall view a dashboard with statistics (total, pending, resolved, escalated).
- FR13: Admin shall escalate complaints that exceed defined time limits.
- FR14: Admin shall manage departments and categories.

### 3.5 Automatic Assignment
- FR15: System shall automatically assign a complaint to the correct department based on the selected category.

## 4. Non-Functional Requirements

### 4.1 Performance
- System should respond within 2–3 seconds for most operations.
- Support concurrent users (minimum 100).

### 4.2 Security
- Password hashing
- JWT-based authentication
- Role-based authorization
- Secure file upload validation

### 4.3 Usability
- Simple and intuitive user interface
- Mobile-responsive design

### 4.4 Reliability
- Data consistency and integrity
- Proper error handling and logging

### 4.5 Scalability
- Modular design to allow future addition of new departments and categories

## 5. System Features Summary

| Feature                         | Priority |
|-----------------------------------|----------|
| User Registration & Login          | High     |
| Complaint Submission                | High     |
| Automatic Department Assignment    | High     |
| Status Tracking                      | High     |
| Document Upload                     | Medium   |
| Admin Dashboard & Analytics         | High     |
| Escalation Mechanism                | Medium   |

## 6. Assumptions and Dependencies
- Users have basic internet access and a modern web browser.
- Department list and complaint categories will be predefined.
- File storage will be handled on the server (or cloud storage in future).

---

**Document End**

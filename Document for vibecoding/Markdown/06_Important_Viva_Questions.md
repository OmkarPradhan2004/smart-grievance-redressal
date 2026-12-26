---
title: "Important Viva Questions & Answers"
subtitle: "Smart Grievance Redressal and Complaint Management System"
---

### 1. What is the main objective of your project?
**Answer:** The main objective is to develop a transparent and efficient web-based platform that allows citizens to register public complaints, track their status in real-time, and enables department officers and administrators to manage and resolve them effectively, thereby improving accountability and reducing resolution time.

### 2. Why did you choose this project?
**Answer:** Traditional grievance systems lack transparency and real-time tracking. Citizens often do not know the status of their complaints. This project addresses a real-world governance problem using modern full-stack technologies.

### 3. Explain the technology stack and justification.
**Answer:**
- **React.js** – For building a responsive and interactive user interface.
- **Spring Boot** – For rapid development of robust REST APIs.
- **PostgreSQL** – Reliable open-source relational database.
- **Spring Security + JWT** – For secure authentication and role-based access control.

This combination is industry-standard and suitable for scalable web applications.

### 4. How does automatic department assignment work?
**Answer:** Each complaint category is mapped to a specific department in the database. When a citizen selects a category while submitting a complaint, the system automatically assigns the complaint to the corresponding department using predefined rules.

### 5. Explain the different user roles.
**Answer:**
- **Citizen:** Can register complaints, upload documents, and track status.
- **Department Officer:** Can view and update the status of complaints assigned to their department.
- **Administrator:** Can monitor all complaints, view analytics, and escalate delayed cases.

### 6. What is JWT and why did you use it?
**Answer:** JWT (JSON Web Token) is a compact, URL-safe token used for securely transmitting information. We use it for stateless authentication. After login, the server issues a JWT which the client sends with every subsequent request.

### 7. What is the status workflow of a complaint?
**Answer:** Submitted -> Under Review -> In Progress -> Resolved / Rejected. If a complaint remains unresolved beyond a defined time, it can be Escalated by the Administrator.

### 8. How is security implemented in your project?
**Answer:**
- Passwords are encrypted using BCrypt.
- Authentication is done using JWT.
- Role-based access control (RBAC) is implemented using Spring Security.
- File uploads are validated for type and size.

### 9. What are the advantages of your system over existing systems?
**Answer:**
- Real-time tracking
- Automatic department assignment
- Role-based dashboards
- Escalation mechanism
- Reduced paperwork and better transparency

### 10. What challenges did you face during development?
**Answer:** (Prepare honestly, based on your own experience — typical points include)
- Implementing secure JWT authentication
- Designing proper database relationships
- Handling file uploads
- Creating role-specific dashboards
- Managing state in React

### 11. What is the future scope of this project?
**Answer:**
- Email and SMS notifications
- Mobile application (React Native)
- AI-based complaint categorization
- Integration with official government portals
- Multilingual support

### 12. Explain the architecture of your system.
**Answer:** It follows a 3-tier architecture:
1. Presentation Layer – React.js
2. Business Logic Layer – Spring Boot
3. Data Layer – PostgreSQL

Communication happens through RESTful APIs secured with JWT.

### 13. How do you handle concurrent users?
**Answer:** Spring Boot is capable of handling multiple concurrent requests. We can further improve performance using connection pooling, caching, and load balancing if required in production.

### 14. What is the difference between Authentication and Authorization?
**Answer:**
- **Authentication** verifies who the user is (Login).
- **Authorization** determines what the user is allowed to do (Role-based permissions).

### 15. Did you follow any software development model?
**Answer:** We followed an iterative / Agile-inspired approach — developing core modules first (Authentication -> Complaint -> Dashboard) and improving them based on testing.

---

**Tip:** Be confident and relate answers to your actual implementation. Keep answers short and clear (30–60 seconds each).

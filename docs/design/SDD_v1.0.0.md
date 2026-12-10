# System Design Document (SDD)

| Field | Detail |
|---|---|
| CI ID | SCAS-SDD-001 |
| Project | Student Counselling Appointment System (SCAS) |
| Version | v1.0.0 |
| Date | 11 December 2026 |
| Prepared by | Project Manager |
| Approved by | Configuration Manager (via Pull Request review) |
| Course | DEQ3093 Software Configuration Management |

## 1. System Overview
SCAS is a web-based application using a 3-tier architecture:
1. **Frontend:** React 19 (Vite, Tailwind CSS 4)
2. **Backend:** Node.js + Express 5 (REST API)
3. **Database:** PostgreSQL 16 (Relational database)

## 2. Data Flow Architecture
The frontend interacts with the backend via a shared Axios instance. The backend handles validation, SQL queries, and responses, passing data to the PostgreSQL database. Authentication is handled via JWT (JSON Web Tokens).

## 3. Design Traceability Matrix
| Requirement ID | Design Artifact | Component / File |
|---|---|---|
| FR1 (Login/Logout) | Use Case: Log in/out; ERD: `users` table | `authController.js`, `Login.jsx`, `authMiddleware.js` |
| FR2 (Add Appt) | Use Case: Add appointment; ERD: `appointments` table | `appointmentController.js`, `AppointmentForm.jsx` |
| FR3 (Delete Appt) | Use Case: Delete Pending; ERD: `appointments` table | `appointmentController.js`, `AppointmentDetails.jsx` |
| FR4 (Update Appt) | Use Case: Update Pending; ERD: `appointments` table | `appointmentController.js`, `AppointmentForm.jsx` |
| FR5 (Admin Process) | Use Case: Approve/Reject; ERD: `appointments` table | `adminAppointmentRoutes.js`, `AdminDashboard.jsx` |

## 4. Database Design Summary
The database consists of two primary tables:
1. **`users`**: Stores ID, name, email, password hash, and role (student/admin).
2. **`appointments`**: Stores appointment details, student ID, preferred date/time, purpose category, status (Pending, Approved, Rejected), and processed_by (admin ID).

Refer to `ERD_v1.0.0.md` for the detailed entity relationship diagram.

## 5. Business Rules Enforced in Design
*   New records default to `Pending` status.
*   Updates and deletes are only allowed if status is `Pending`.
*   Processed appointments (Approved/Rejected) are read-only.
*   Students can only access their own records.
*   Only administrators can process (approve/reject) appointments.

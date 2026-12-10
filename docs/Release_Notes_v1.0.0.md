# Release Notes  

| Field | Detail |
|---|---|
| CI ID | SCAS-DOC-001 |
| Project | Student Counselling Appointment System (SCAS) |
| Version | v1.0.0 |
| Baseline | v1.0.0-prod |
| Release Date | 11 December 2026 |
| Prepared by | Configuration Manager |
| Approved by | Project Manager |
| Course | DEQ3093 Software Configuration Management |

## 1. Release Overview
This document serves as the official release notes for the first frozen Product Baseline (v1.0.0) of the Student Counselling Appointment System. This release includes the full implementation of the 5 core Functional Requirements (FR1-FR5) and all associated business rules as defined in the SRS (v1.0.0). The system is now ready for deployment.

## 2. Configuration Items Included in this Baseline
The following Configuration Items (CIs) are formally frozen in this release:

| No | CI ID | Item Name | Category | File Location (Repo) | Baseline |
|---|---|---|---|---|---|
| 1 | SCAS-SRS-001 | Software Requirements Specification (SRS) | Requirement | `docs/requirements/SRS_v1.0.0.md` | v1.0.0-req |
| 2 | SCAS-SDD-001 | System Design Document (SDD) | Design | `docs/design/SDD_v1.0.0.md` | v1.0.0-des |
| 3 | SCAS-ERD-001 | Entity Relationship Diagram (ERD) | Design | `docs/design/ERD_v1.0.0.md` | v1.0.0-des |
| 4 | SCAS-UCD-001 | UML Use Case Diagram | Design | `docs/design/UseCase_v1.0.0.md` | v1.0.0-des |
| 5 | SCAS-ARC-001 | System Architecture Diagram | Design | `docs/design/Architecture_v1.0.0.md` | v1.0.0-des |
| 6 | SCAS-SRC-001 | Authentication Module (Login/Logout) | Source Code | `backend/supabase/src/controllers/authController.js`<br>`frontend/src/pages/Login.jsx` | v1.0.0-prod |
| 7 | SCAS-SRC-002 | Student Appointments Module | Source Code | `backend/supabase/src/controllers/appointmentController.js`<br>`frontend/src/pages/AppointmentForm.jsx` | v1.0.0-prod |
| 8 | SCAS-SRC-003 | Admin Management Module | Source Code | `backend/supabase/src/routes/adminAppointmentRoutes.js`<br>`frontend/src/pages/AdminDashboard.jsx` | v1.0.0-prod |
| 9 | SCAS-DB-001 | Database Scripts | Source Code | `backend/supabase/init.sql`<br>`backend/supabase/seed.sql` | v1.0.0-prod |
| 10 | SCAS-TST-001 | Test Cases & QA Results | Test | `docs/testing/TestCases_v1.0.0.md` | v1.0.0-prod |
| 11 | SCAS-DOC-001 | Release Notes | Document | `docs/Release_Notes_v1.0.0.md` | v1.0.0-prod |

## 3. New Features & Requirements Implemented
*   **FR1 (Authentication):** Secure login and logout for Students and Administrators using JWT (JSON Web Tokens) and bcrypt password hashing.
*   **FR2 (Add Appointment):** Students can submit a new appointment request with preferred date, time, and purpose category. Default status is `Pending`.
*   **FR3 (Delete Appointment):** Students can delete their own appointments, strictly limited to `Pending` status.
*   **FR4 (Update Appointment):** Students can update their own appointments, strictly limited to `Pending` status.
*   **FR5 (Admin Approval):** Administrators can view and process (Approve/Reject) `Pending` appointment requests.
*   **Business Rule:** Processed appointments (Approved/Rejected) are set to **read-only**. No further modifications are allowed.

## 4. Technical Stack
| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, Vite, Tailwind CSS 4, Zustand (State Management), Axios |
| **Backend** | Node.js (v18+), Express 5 |
| **Database** | PostgreSQL 16 |
| **Authentication** | JWT (jsonwebtoken), bcryptjs |

## 5. QA & Verification Status
*   **Testing Phase:** Completed
*   **Total Test Cases Executed:** 7
*   **Pass Rate:** 100% (7/7 Passed)
*   **Verification:** All Functional Requirements (FR1-FR5) and Business Rules have been verified. Refer to CI `SCAS-TST-001` for the detailed Test Case Execution Report.

## 6. Known Limitations
1.  **No Self-Registration:** User accounts are pre-created (seeded) in the database. The system does not support public sign-up (as per project scope).
2.  **No Password Reset:** The "Forgot Password" feature is not implemented in this release.
3.  **In-Memory Token:** The JWT token is stored in Zustand (memory). Refreshing the browser will log the user out.

# Software Requirements Specification (SRS)

| Field | Detail |
|---|---|
| CI ID | SCAS-SRS-001 |
| Project | Student Counselling Appointment System (SCAS) |
| Version | v1.0.0 |
| Date | 10 December 2026 |
| Prepared by | Project Manager |
| Approved by | Configuration Manager (via Pull Request review) |
| Course | DEQ3093 Software Configuration Management |

## Revision History
| Version | Date | Description | Author |
|---|---|---|---|
| v1.0.0 | 10 Dec 2026 | Initial approved requirements | Project Manager |

## 1. Introduction
### 1.1 Purpose
This document specifies the requirements of a web-based system that allows
university students to request counselling appointments and allows
administrators to manage those requests.

### 1.2 Scope
The system supports login, appointment request management by students, and
approval or rejection of requests by administrators.

Scope Limitation: The system does not include counselling notes, medical
records or automatic appointment scheduling.

### 1.3 Definitions
| Term | Meaning |
|---|---|
| Appointment | A request containing preferred date, preferred time and purpose category |
| Pending | Appointment submitted and not yet decided by an administrator |
| Approved | Appointment accepted by an administrator |
| Rejected | Appointment declined by an administrator |

## 2. Functional Requirements
| ID | Requirement |
|---|---|
| FR1 | Students and administrators shall log in and log out using authorised accounts. |
| FR2 | Students shall add an appointment record containing preferred date, preferred time and appointment purpose category. The initial status shall be Pending. |
| FR3 | Students shall delete their own appointment record only when its status is Pending. |
| FR4 | Students shall update their own appointment record only when its status is Pending. |
| FR5 | The administrator shall approve or reject a Pending appointment record. Once Approved or Rejected, the record cannot be changed by the student. |

## 3. Non-Functional Requirements
| ID | Category | Requirement |
|---|---|---|
| NFR1 | Security | Passwords shall be stored as salted hashes (e.g. bcrypt). |
| NFR2 | Security | Access shall use token-based authentication with an expiry time. |
| NFR3 | Security | Students shall only access their own appointment records. |
| NFR4 | Usability | A student shall be able to submit an appointment in no more than 3 steps after login. |
| NFR5 | Performance | Appointment list pages shall load within 3 seconds under normal load. |
| NFR6 | Reliability | Appointment data shall persist in the database after system restart. |
| NFR7 | Platform | The system shall run in a web browser, with a Node.js backend and PostgreSQL database. |

## 4. User Requirements
| ID | User | Requirement |
|---|---|---|
| UR1 | Student | Submit and manage appointment requests easily. |
| UR2 | Administrator | Review and decide on appointment requests efficiently. |

## 5. Requirement Traceability Note
Each requirement ID above is referenced by the Design, Code, Test and Change
Request artefacts in the Traceability Matrix (CSA Report v1.1.0).

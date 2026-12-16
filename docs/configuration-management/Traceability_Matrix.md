# Traceability Matrix

## 1. Introduction

This document presents the Traceability Matrix for the Student Counselling Appointment System (SCAS). It shows the relationship between the Change Requests (CRs) and Configuration Items (CIs) involved in the project.

The matrix helps the team identify which parts of the system may be affected by a requested change. It also makes it easier to track changes and maintain consistency between project documents and system components.

## 2. Purpose

The purpose of this Traceability Matrix is to:

- Connect each Change Request with its related Configuration Item.
- Identify which project components may be affected by changes.
- Make it easier to track approved and rejected requests.
- Support Configuration Status Accounting activities.
- Maintain consistency between project documentation and system files.

## 3. Traceability Matrix

The following table shows the relationship between the identified Change Requests and Configuration Items.

| CR ID | Change Request | Related CI | Approval Decision | GitHub Status | Implementation Status |
|---|---|---|---|---|---|
| CR-001 | Fix the login authentication issue. | SCAS-SRS-001, SCAS-SRC-001 | Approved | Backlog | To be verified |
| CR-002 | Add the function to update and delete pending appointments. | SCAS-SRS-001, SCAS-SRC-002, SCAS-DB-001 | Approved | Backlog | To be verified |
| CR-003 | Improve the student profile and admin record sorting. | SCAS-SRS-001, SCAS-SRC-003, SCAS-DB-001 | Approved | Backlog | To be verified |
| CR-004 | Implement automatic counselling appointment scheduling. | To be confirmed | Rejected | Backlog | Not implemented |

**Note:** The CI references are mapped according to the functions described in each Change Request and the Configuration Item Register in Part A. The exact affected files should still be checked when a change is implemented. CR-004 is not mapped to a specific CI because the request was rejected.

## 4. Configuration Item Reference

The following table lists the 13 Configuration Items identified in the project.

| CI ID | Configuration Item | Description |
|---|---|---|
| SCAS-SRS-001 | Software Requirements Specification (SRS) | Contains the functional and non-functional requirements of the system. |
| SCAS-SDD-001 | Software Design Document (SDD) | Contains the design information and technical details of the system. |
| SCAS-ERD-001 | Entity Relationship Diagram (ERD) | Describes the database structure and relationships. |
| SCAS-UCD-001 | UML Use Case Diagram | Shows the interactions between users and the system. |
| SCAS-ARC-001 | System Architecture Diagram | Shows the overall structure and components of the system. |
| SCAS-SRC-001 | Authentication Module | Contains the source code related to user authentication. |
| SCAS-SRC-002 | Student Appointment Module | Contains the source code for student appointment functions. |
| SCAS-SRC-003 | Admin Management Module | Contains the source code for administrative appointment management. |
| SCAS-DB-001 | Database | Contains the SQL scripts used to initialise and populate the database. |
| SCAS-TST-001 | Test Cases and QA Results | Contains test cases and records the results of system testing. |
| SCAS-DOC-001 | Release Notes | Records information about the system release and its changes. |
| SCAS-CFG-001 | GitHub Actions Workflow | Contains the workflow configuration used for repository checks. |
| SCAS-CFG-002 | PostgreSQL Service Configuration | Contains the Docker Compose configuration for the PostgreSQL service. |

## 5. Traceability Matrix Maintenance

The Traceability Matrix should be updated whenever a new Change Request is submitted or an existing request affects a Configuration Item.

The team should ensure that:

1. Each Change Request is linked to the related Configuration Item.
2. The approval decision is recorded correctly.
3. The implementation status is updated after verification.
4. Any changes to Configuration Items are recorded.
5. The matrix is reviewed regularly to maintain accurate information.

When an approved Change Request is implemented, the team should review the affected Configuration Items and update their version or status if necessary.

Rejected Change Requests should remain in the matrix as records, even though no implementation is carried out.

## 6. Conclusion

The Traceability Matrix helps the team identify the relationship between Change Requests and Configuration Items in the Student Counselling Appointment System.

It provides a reference for tracking affected system components and monitoring requested changes. By maintaining this document, the team can keep configuration records organised and ensure that changes are properly tracked throughout the project.

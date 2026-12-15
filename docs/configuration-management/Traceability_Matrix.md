# Traceability Matrix

## 1. Introduction

This document presents the Traceability Matrix for the Student Counselling Appointment System. It shows the relationship between the Change Requests (CRs) and Configuration Items (CIs) involved in the project.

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
| CR-001 | Fix the login authentication issue. | CI-006, CI-007, CI-009 | Approved | Backlog | To be verified |
| CR-002 | Add the function to update and delete pending appointments. | CI-006, CI-007, CI-008 | Approved | Backlog | To be verified |
| CR-003 | Improve the student profile and admin record sorting. | CI-006, CI-007, CI-008 | Approved | Backlog | To be verified |
| CR-004 | Implement automatic counselling appointment scheduling. | To be confirmed | Rejected | Backlog | Not implemented |

**Note:** The CI references are preliminary mappings based on the proposed Configuration Item list in `CSA_Database.md`. They should be verified against the actual project files before being treated as confirmed relationships.


## 4. Configuration Item Reference

The following table refers to the Configuration Items listed in `CI_Status_Summary.md`.

| CI ID | Configuration Item | Description |
|---|---|---|
| CI-001 | Software Requirements Specification (SRS) | Contains the functional and non-functional requirements of the system. |
| CI-002 | User Stories | Describes the system requirements from the users' point of view. |
| CI-003 | Use Case Diagram | Shows the interaction between users and the system. |
| CI-004 | Entity Relationship Diagram (ERD) | Describes the database structure and relationships. |
| CI-005 | Software Design Document (SDD) | Contains the design information of the system. |
| CI-006 | Frontend Source Code | Contains the user interface implementation. |
| CI-007 | Backend Source Code | Contains the server-side implementation and system logic. |
| CI-008 | Database SQL Script | Contains the database structure and related SQL statements. |
| CI-009 | Backend Configuration Files | Contains configuration files required by the backend. |
| CI-010 | Test Case Document | Contains the test cases prepared for system testing. |
| CI-011 | Test Results | Records the results obtained from software testing. |
| CI-012 | GitHub Actions Workflow | Contains the workflow configuration used for CI/CD activities. |


## 5. Traceability Matrix Maintenance

The Traceability Matrix should be updated whenever a new Change Request is submitted or an existing request affects a Configuration Item.

The team should ensure that:

1. Each Change Request is linked to the related Configuration Item.
2. The approval decision is recorded correctly.
3. The implementation status is updated after verification.
4. Any changes to Configuration Items are recorded.
5. The matrix is reviewed regularly to maintain accurate information.

## 6. Conclusion

The Traceability Matrix helps the team identify the relationship between Change Requests and Configuration Items in the Student Counselling Appointment System.

It provides a reference for tracking the affected system components and monitoring requested changes. By maintaining this document, the team can keep configuration records organised and ensure that changes are properly tracked throughout the project.

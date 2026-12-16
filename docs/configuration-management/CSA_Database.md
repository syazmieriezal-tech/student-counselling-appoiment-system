# Configuration Status Accounting (CSA) Database

## 1. Introduction

The Configuration Status Accounting (CSA) Database is prepared to record and monitor the Configuration Items (CIs) in the Student Counselling Appointment System (SCAS).

This database helps the project team keep track of important project documents, system components, their versions, and changes made during development. It also provides information about the status of Change Requests (CRs) submitted by the team.

By maintaining this database, the team can refer to the available configuration information and check whether changes have been properly recorded. This helps ensure that project members are referring to the correct project documents and system components.

## 2. Purpose of the CSA Database

The main purpose of this database is to organise configuration information for the Student Counselling Appointment System.

The database is used to:

- Identify and record the configuration items involved in the project.
- Keep track of changes made to project documents and system components.
- Record the current version and status of each configuration item.
- Monitor the progress and decisions of submitted Change Requests.
- Maintain records that can be used when reviewing the project configuration.

## 3. Configuration Item Identification

Configuration Items (CIs) are important documents and system components that need to be controlled during system development.

Each CI is assigned a unique identification number using the `SCAS-TYPE-NNN` format. This makes it easier for the team to identify and track each item.

The following table shows the 13 Configuration Items identified for the Student Counselling Appointment System.

| CI ID | Configuration Item | Description | File Location |
|---|---|---|---|
| SCAS-SRS-001 | Software Requirements Specification (SRS) | Contains the functional and non-functional requirements of the system. | `docs/requirements/SRS_v1.0.0.md` |
| SCAS-SDD-001 | Software Design Document (SDD) | Contains the design information and technical details of the system. | `docs/design/SDD_v1.0.0.md` |
| SCAS-ERD-001 | Entity Relationship Diagram (ERD) | Describes the database structure and relationships. | `docs/design/ERD_v1.0.0.md` |
| SCAS-UCD-001 | UML Use Case Diagram | Shows the interactions between users and the system. | `docs/design/UseCase_v1.0.0.md` |
| SCAS-ARC-001 | System Architecture Diagram | Shows the overall structure and components of the system. | `docs/design/Architecture_v1.0.0.md` |
| SCAS-SRC-001 | Authentication Module | Contains the source code for user authentication. | `backend/supabase/src/controllers/authController.js` and `frontend/src/pages/Login.jsx` |
| SCAS-SRC-002 | Student Appointment Module | Contains the source code for student appointment functions. | `backend/supabase/src/controllers/appointmentController.js` and `frontend/src/pages/AppointmentForm.jsx` |
| SCAS-SRC-003 | Admin Management Module | Contains the source code for administrative appointment management. | `backend/supabase/src/routes/adminAppointmentRoutes.js` and `frontend/src/pages/AdminDashboard.jsx` |
| SCAS-DB-001 | Database | Contains the SQL scripts used to initialise and populate the database. | `backend/supabase/init.sql` and `backend/supabase/seed.sql` |
| SCAS-TST-001 | Test Cases and QA Results | Contains the test cases and records the results obtained from system testing. | `docs/testing/TestCases_v1.0.0.md` |
| SCAS-DOC-001 | Release Notes | Records information about the system release and its changes. | `docs/Release_Notes_v1.0.0.md` |
| SCAS-CFG-001 | GitHub Actions Workflow | Contains the workflow configuration used for repository checks. | `.github/workflows/ci.yml` |
| SCAS-CFG-002 | PostgreSQL Service Configuration | Contains the configuration required to run the PostgreSQL service using Docker Compose. | `backend/docker-compose.yml` |

## 4. Configuration Item Details

Each Configuration Item is recorded with its identification number, name, version, and current status.

This information helps the team identify which items are available and which items may require further updates or verification.

| CI ID | CI Name | Version | Current Status |
|---|---|---|---|
| SCAS-SRS-001 | Software Requirements Specification (SRS) | To be recorded | To be verified |
| SCAS-SDD-001 | Software Design Document (SDD) | To be recorded | To be verified |
| SCAS-ERD-001 | Entity Relationship Diagram (ERD) | To be recorded | To be verified |
| SCAS-UCD-001 | UML Use Case Diagram | To be recorded | To be verified |
| SCAS-ARC-001 | System Architecture Diagram | To be recorded | To be verified |
| SCAS-SRC-001 | Authentication Module | To be recorded | To be verified |
| SCAS-SRC-002 | Student Appointment Module | To be recorded | To be verified |
| SCAS-SRC-003 | Admin Management Module | To be recorded | To be verified |
| SCAS-DB-001 | Database | To be recorded | To be verified |
| SCAS-TST-001 | Test Cases and QA Results | v1.0.0 | QA Verified |
| SCAS-DOC-001 | Release Notes | To be recorded | To be verified |
| SCAS-CFG-001 | GitHub Actions Workflow | To be recorded | To be verified |
| SCAS-CFG-002 | PostgreSQL Service Configuration | To be recorded | To be verified |

**Note:** The test case document records seven passed test cases and zero failed test cases. Other CI versions and statuses should be confirmed by checking the latest files and records in the GitHub repository before updating this table.

## 5. Baseline Information

A baseline is used as a reference point when managing changes to the project. It helps the team identify which version of a document or system component was established for a particular development stage.

The project uses the following baselines:

| Baseline ID | Baseline Name | Description |
|---|---|---|
| BL-001 | Requirements Baseline | Contains the system requirements and related requirement documents. |
| BL-002 | Design Baseline | Contains the system design documents and diagrams. |
| BL-003 | Product Baseline | Contains the approved system components and related project documents. |

The baseline versions recorded for the project are:

- Requirements Baseline: `v1.0.0-req`
- Revised Requirements Baseline: `v1.0.1-req`
- Design Baseline: `v1.0.0-des`
- Product Baseline: `v1.0.0-prod`

These baselines provide references for checking changes throughout the project. Any updates to an established baseline should be recorded so that the team can identify what has changed.

## 6. Change Request Tracking

Change Requests (CRs) are used to record proposed changes or improvements to the system. Each request is reviewed before a decision is made.

For this project, four existing Change Requests are recorded.

| CR ID | Change Request | Approval Decision | GitHub Status | Implementation Status |
|---|---|---|---|---|
| CR-001 | Login authentication issue | Approved | Backlog | To be verified |
| CR-002 | Update and delete pending appointments | Approved | Backlog | To be verified |
| CR-003 | Student profile and admin record sorting | Approved | Backlog | To be verified |
| CR-004 | Automatic counselling appointment scheduling | Rejected | Backlog | Not implemented |

The Change Requests are handled based on their recorded decisions. Approved requests can proceed to the next stage of change management, while rejected requests are kept in the record for reference.

An approved Change Request does not automatically mean that the change has been implemented. The implementation and verification status must also be recorded separately.

## 7. Configuration Status Monitoring

The configuration status is monitored to make sure that changes to the project are properly recorded.

The team can use the following information when updating the CSA Database:

- CI identification number and name.
- Current version of the configuration item.
- Related Change Request.
- Approval decision.
- Implementation status.
- Verification status.

For example, when a Change Request is approved, the team should identify the affected Configuration Item and check whether an update is required.

If a change is implemented, the team should update the CI version and record the related information. If a request is rejected, the decision should remain in the Change Request record.

The CI Status Summary and Change Request Status Summary can also be used together with this database to monitor the current project configuration.

## 8. Database Maintenance

The CSA Database needs to be maintained throughout the project to keep the information accurate and up to date.

The team is responsible for updating the database whenever there are changes to configuration items or Change Request records.

The following activities are carried out as part of database maintenance:

1. Update the CI information when project documents or system components are changed.
2. Record new versions after approved changes are implemented.
3. Update the Change Request status based on the actual decision and progress.
4. Keep records of rejected requests for future reference.
5. Check the information against the GitHub repository to avoid inconsistent records.

GitHub is used as the main platform for storing project documents and tracking changes. This allows team members to review available files and refer to the project history when necessary.

## 9. Conclusion

The CSA Database provides a structured way for the team to manage and monitor the 13 Configuration Items in the Student Counselling Appointment System.

Through this database, the team can identify project components, track their versions, record Change Requests, and monitor configuration changes.

Maintaining accurate configuration information helps reduce confusion when several team members are working on the same project. Therefore, the CSA Database supports better coordination and makes the configuration management process easier to monitor.

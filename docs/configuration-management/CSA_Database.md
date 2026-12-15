
# Configuration Status Accounting (CSA) Database

## 1. Introduction

The Configuration Status Accounting (CSA) Database is prepared to record and monitor the configuration items (CIs) in the Student Counselling Appointment System.

This database helps the project team keep track of important project documents, system components, their versions, and any changes made during development. It also provides information about the status of Change Requests (CRs) submitted by the team.

By maintaining this database, the team can refer to the latest configuration information and check whether the changes have been properly recorded. This is important to make sure that all project members are using the correct and updated information.

## 2. Purpose of the CSA Database

The main purpose of this database is to organise configuration information for the Student Counselling Appointment System.

The database is used to:

- Identify and record the configuration items used in the project.
- Keep track of changes made to project documents and system components.
- Record the current version and status of each configuration item.
- Monitor the progress and decisions of submitted Change Requests.
- Maintain a record that can be used when reviewing the project configuration.

## 3. Configuration Item Identification

Configuration Items (CIs) are the important documents and components that need to be controlled during the development of the system.

Each CI is assigned a unique identification number to make it easier for the team to identify and track it.

The following table shows the proposed configuration items for the Student Counselling Appointment System.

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

## 4. Configuration Item Details

Each configuration item is recorded with its identification number, name, description, version and current status.

This information helps the team identify which items are available and which items may need further updates.

| CI ID | CI Name | Version | Current Status |
|---|---|---|---|
| CI-001 | SRS | To be recorded | To be verified |
| CI-002 | User Stories | To be recorded | To be verified |
| CI-003 | Use Case Diagram | To be recorded | To be verified |
| CI-004 | ERD | To be recorded | To be verified |
| CI-005 | SDD | To be recorded | To be verified |
| CI-006 | Frontend Source Code | To be recorded | To be verified |
| CI-007 | Backend Source Code | To be recorded | To be verified |
| CI-008 | Database SQL Script | To be recorded | To be verified |
| CI-009 | Backend Configuration Files | To be recorded | To be verified |
| CI-010 | Test Case Document | To be recorded | To be verified |
| CI-011 | Test Results | To be recorded | To be verified |
| CI-012 | GitHub Actions Workflow | To be recorded | To be verified |

Note: The actual versions and statuses should be updated based on the files and records available in the GitHub repository.

## 5. Baseline Information

A baseline is used as a reference point when managing changes to the project. It helps the team identify which version of a document or system component was approved for a particular development stage.

The project uses the following proposed baseline structure:

| Baseline ID | Baseline Name | Description |
|---|---|---|
| BL-001 | Requirements Baseline | Contains the approved system requirements and related requirement documents. |
| BL-002 | Design Baseline | Contains the system design documents, diagrams and database design. |
| BL-003 | Product Baseline | Contains the system source code, database scripts and testing documents. |

The proposed baseline versions are:

- Requirements Baseline: `v1.0.0-req`
- Design Baseline: `v1.0.0-des`
- Product Baseline: `v1.0.0-prod`

These baselines provide a reference for checking changes throughout the project. Any updates to the baseline should be recorded so that the team can identify what has changed.

**Note:** The baseline names and versions are proposed for documentation purposes. The actual baseline versions should be confirmed based on the approved project documents and repository records.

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

For example, when a Change Request is approved, the related configuration item should be reviewed to identify whether an update is required.

If a change is implemented, the team should update the CI version and record the related information. If a request is rejected, the decision should remain in the Change Request record.

## 8. Database Maintenance

The CSA Database needs to be maintained throughout the project to keep the information accurate and up to date.

The team is responsible for updating the database whenever there are changes to configuration items or Change Request records.

The following activities are carried out as part of database maintenance:

1. Update the CI information when project documents or system components are changed.
2. Record new versions after approved changes are implemented.
3. Update the Change Request status based on the actual decision and progress.
4. Keep records of rejected requests for future reference.
5. Check the information against the GitHub repository to avoid inconsistent records.

GitHub is used as the main platform for storing project documents and tracking changes. This allows team members to review the available files and refer to the recorded project history.

## 9. Conclusion

The CSA Database provides a structured way for the team to manage and monitor configuration items in the Student Counselling Appointment System.

Through this database, the team can identify project components, track their versions, record Change Requests and monitor configuration changes.

Maintaining accurate configuration information also helps reduce confusion when several team members are working on the same project. Therefore, the CSA Database supports better coordination and makes the configuration management process easier to monitor.

CONFIGURATION STATUS ACCOUNTING (CSA) REPORT
Student Counselling Appointment System
Version 1.1.0
Prepared for Configuration Management Documentation
Configuration Status Accounting (CSA) Report | Version 1.1.0
STUDENT COUNSELLING APPOINTMENT SYSTEM
DOCUMENT INFORMATION


Item
Description
Document Title
Configuration Status Accounting (CSA) Report
Project
Student Counselling Appointment System
Document Version
1.1.0
Reporting Scope
Configuration Items, Change Requests, Traceability, CR Statistics and CI/CD Verification
Document Status
Draft for Review





TABLE OF CONTENTS
1.0 Introduction
2.0 Configuration Status Accounting (CSA) Database
2.1 Configuration Item Identification
2.2 Configuration Item Maintenance
3.0 Change Log
3.1 CR-001: Login Authentication Defect
3.2 CR-002: Update and Delete Pending Appointments
3.3 CR-003: Student Profile and Admin Record Sorting
3.4 CR-004: Automatic Counselling Appointment Scheduling
4.0 Configuration Item (CI) Status Summary
5.0 Change Request (CR) Status Summary
6.0 Complete Traceability Matrix
7.0 CR Summary Statistics
8.0 CI/CD Pipeline Verification
8.1 Verification Record
8.2 Workflow Verification Results
8.3 Verification Evidence
9.0 Conclusion
1.0 INTRODUCTION
Configuration Status Accounting (CSA) is an important activity in Software Configuration Management (SCM). It helps the team record and monitor the status of configuration items, changes, and project documents throughout the project.
This report presents the Configuration Status Accounting for the Student Counselling Appointment System (SCAS), version 1.1.0. It provides information about the configuration items, change requests, traceability records, change request statistics, and CI/CD pipeline verification.
The main objectives of this report are:
To maintain a record of all identified configuration items.
To monitor the version and current status of each configuration item.
To record the decisions and progress of submitted change requests.
To maintain traceability between requirements, design documents, source code and test cases.
To summarise the change request statistics.
To record the verification results of the GitHub Actions workflow.
This report is prepared based on the available project records in the GitHub repository. Any item that has not been fully verified is identified accordingly to avoid reporting unconfirmed implementation or testing results.
2.0 CONFIGURATION STATUS ACCOUNTING (CSA) DATABASE
The CSA Database provides a central record of the configuration items identified for the Student Counselling Appointment System. Each Configuration Item (CI) is assigned a unique identification number to make it easier for the team to identify and track the project documents, source code, and configuration files.
2.1 Configuration Item Identification
The project has identified 13 Configuration Items covering requirements, design documents, source code, database files, testing documents, release documentation, and configuration files.

CI ID
Name of Item
File Location
SCAS-SRS-001
Software Requirements Specification (SRS)
docs/requirements/SRS_v1.0.0.md
SCAS-SDD-001
Software Design Document (SDD)
docs/design/SDD_v1.0.0.md
SCAS-ERD-001
Entity Relationship Diagram (ERD)
docs/design/ERD_v1.0.0.md
SCAS-UCD-001
UML Use Case Diagram
docs/design/UseCase_v1.0.0.md
SCAS-ARC-001
System Architecture Diagram
docs/design/Architecture_v1.0.0.md
SCAS-SRC-001
Authentication Module (Log in, Log out)
backend/supabase/src/controllers/authController.js
frontend/src/pages/Login.jsx
SCAS-SRC-002
Student Appointment Module (Add, Delete, Update)
backend/supabase/src/controllers/appointmentController.js
frontend/src/pages/AppointmentForm.jsx
SCAS-SRC-003
Admin Management Module (Approve, Reject)
backend/supabase/src/routes/adminAppointmentRoutes.js
frontend/src/pages/AdminDashboard.jsx
SCAS-DB-001
Database
backend/supabase/init.sql
backend/supabase/seed.sql
SCAS-TST-001
Test Cases
docs/testing/TestCases_v1.0.0.md
SCAS-DOC-001
Release Notes
docs/Release_Notes_v1.0.0.md
SCAS-CFG-001
GitHub Actions workflow
.github/workflows/ci.yml
SCAS-CFG-002
PostgreSQL service
backend/docker-compose.yml


The 13 configuration items are used to organise and track the main project artefacts. Each CI has a unique ID and file location so that changes can be identified and referred to during configuration management activities.
2.2 Configuration Item Maintenance
Configuration items must be updated whenever changes are made to the related project documents or files. The team should record the relevant version and status to make sure that the latest information can be identified.
The project uses the following status descriptions:
Approved: The configuration item has been reviewed and accepted.
QA Verified: The available testing results have been checked and recorded.
To be Verified: Further review or supporting evidence is required.
Under Verification: Verification is in progress, or the available evidence has not yet been fully reviewed.
The test documentation, SCAS-TST-001, records seven functional test cases with seven passed and zero failed. Other configuration items should only be marked as verified after the required evidence has been reviewed.
3.0 CHANGE LOG
The Change Log records the change requests submitted during the project. It helps the team monitor the decision and current progress of each proposed change.
4 change requests were recorded in the project. Three requests were approved, while one request was rejected.
CR ID
Change Description
Decision
Current Status
CR-001
Fix the login authentication issue that rejects valid user passwords.
Approve
Backlog - Implementation to be verified
CR-002
Allow pending appointments to be updated or deleted.
Approve
Backlog - Implementation to be verified
CR-003
Improve student profile information and admin appointment record sorting.
Approve
Backlog - Implementation to be verified
CR-004
Introduce automatic appointment scheduling.
Rejected
Rejected - Not implemented

The approved decision for a change request does not automatically mean that the change has been implemented or verified. The implementation status must be updated only when supporting evidence is available.
3.1 CR-001: Login Authentication Defect
CR-001 was submitted to address a login authentication issue where valid user passwords could be rejected by the system.
The request was reviewed and approved because the login function is important for students and administrators to access the system. The proposed change is related to the authentication module.
The request is recorded as approved, but its implementation and verification status still require confirmation from the repository evidence.
Related Configuration Items:
SCAS-SRS-001 – Software Requirements Specification
SCAS-SRC-001 – Authentication Module
Current Status: Backlog – Implementation to be verified.
3.2 CR-002: Update and Delete Pending Appointments
CR-002 was submitted to improve the appointment management process by allowing pending appointments to be updated or deleted.
This change is related to the student appointment function. It is intended to provide more flexibility when students need to make changes to their appointment information before the appointment is processed.
The request was approved. However, its implementation and verification must be confirmed before it can be recorded as completed.
Related Configuration Items:
SCAS-SRS-001 – Software Requirements Specification
SCAS-SRC-002 – Student Appointment Module
SCAS-DB-001 – Database
Current Status: Backlog – Implementation to be verified.
3.3 CR-003: Student Profile and Admin Record Sorting
CR-003 was submitted to improve the student profile information and the way appointment records are organised in the admin section.
The proposed change is intended to make it easier for administrators to view and manage appointment records. It may also require updates to the student profile and admin management components.
The request was approved. The related implementation and verification evidence still need to be checked before the request can be marked as completed.
Related Configuration Items:
SCAS-SRS-001 – Software Requirements Specification
SCAS-SRC-003 – Admin Management Module
SCAS-DB-001 – Database
Current Status: Backlog – Implementation to be verified.
3.4 CR-004: Automatic Counselling Appointment Scheduling
CR-004 proposed an automatic counselling appointment scheduling feature. The request was reviewed and rejected because the proposed enhancement would require additional development effort, time, and testing.
The feature may also introduce scheduling conflicts if counsellor availability and appointment information are not managed correctly. Considering the project scope and available resources, the team decided not to proceed with this request.
The rejected request is retained in the Change Log for future reference and accountability.
Related Configuration Items: To be confirmed if the proposal is reconsidered in the future.
Current Status: Rejected – Not implemented.
4.0 CONFIGURATION ITEM (CI) STATUS SUMMARY
The CI Status Summary provides an overview of the thirteen configuration items identified in the project. It shows the current status of each item based on the available project records.

CI ID
Configuration Item
Version
Current Status
SCAS-SRS-001
Software Requirements Specification (SRS)
v1.0.0
To be verified
SCAS-SDD-001
Software Design Document (SDD)
v1.0.0
To be verified
SCAS-ERD-001
Entity Relationship Diagram (ERD)
v1.0.0
To be verified
SCAS-UCD-001
UML Use Case Diagram
v1.0.0
To be verified
SCAS-ARC-001
System Architecture Diagram
v1.0.0
To be verified
SCAS-SRC-001
Authentication Module (Log in, Log out)
v1.0.0
To be verified
SCAS-SRC-002
Student Appointment Module (Add, Delete, Update)
v1.0.0
To be verified
SCAS-SRC-003
Admin Management Module (Approve, Reject)
v1.0.0
To be verified
SCAS-DB-001
Database
v1.0.0
To be verified
SCAS-TST-001
Test Cases
v1.0.0
QA Verified
SCAS-DOC-001
Release Notes
v1.0.0
To be verified
SCAS-CFG-001
GitHub Actions workflow
v1.0.0
Verified - Workflow execution evidence available
SCAS-CFG-002
PostgreSQL service
v1.0.0
To be verified


5.0 CHANGE REQUEST (CR) STATUS SUMMARY
This section summarises the decisions and current status of the 4 change requests.
CR ID
Change Description
Decision
Current Status
CR-001
Fix the login authentication issue that rejects valid user passwords.
Approve
Backlog - To be verified
CR-002
Allow pending appointments to be updated or deleted.
Approve
Backlog - To be verified
CR-003
Improve student profile information and admin appointment record sorting.
Approve
Backlog - To be verified
CR-004
Introduce automatic appointment scheduling.
Rejected
Not implemented

Based on the current records, three change requests have been approved, and one change request has been rejected.
Approval and implementation are treated as separate stages. Therefore, CR-001, CR-002 and CR-003 are not reported as completed because their implementation and verification evidence has not been confirmed in this report.
CR-004 remains in the Change Log even though it was rejected. This is important because rejected requests must be retained as part of the configuration management record.
6.0 COMPLETE TRACEABILITY MATRIX
The Traceability Matrix is used to show the relationship between system requirements, design documents, implementation components, test cases and change requests.
It helps the team identify which project artefacts are related to each requirement and change request.


Requirement / Rule
Requirement Description
Design Artefact
Code / Configuration Item
Test Case
Related CR
FR1
User login authentication
SCAS-SDD-001 / SCAS-UCD-001
SCAS-SRC-001
TC-01, TC-02
CR-001
FR2
Student creates an appointment
SCAS-SDD-001 / SCAS-UCD-001
SCAS-SRC-002
TC-03
-
FR3
Student deletes a pending appointment
SCA-SDD-001
SCAS-SRC-002 / SCAS-DB-001
TC-05
CR-002
FR4
Student updates a pending appointment
SCA-SDD-001
SCAS-SRC-002 / SCAS-DB-001
TC-04
CR-002
FR5
Admin approves an appointment
SCAS-SDD-001 / SCAS-UCD-001
SCAS-SRC-003
TC-06
-
Business Rule 3
Processed appointments cannot be edited or deleted
SCA-SDD-001
SCAS-SRS-002 / SCAS-SRC-003
TC-07
-
CR-003
Student profile and admin record sorting improvement
To be confirmed
SCAS-SRC-003 / SCAS-DB-001
To be confirmed
CR-003
CR-004
Automatic counselling appointment scheduling
Not applicable - Rejected
Not implemented
Not applicable
CR-004


7.0 CR SUMMARY STATISTICS
The CR Summary Statistics provide an overview of the four change requests recorded in the project.
Category
Number
Total Change Requests
4
Approved
3
Rejected 
1
Deferred
0
Pending Decision
0

The statistics show that 75% of the submitted change requests were approved, while 25% were rejected.
The percentages are calculated as follows:
Approved = 3 / 4 × 100 = 75%
Rejected = 1 / 4 × 100 = 25%
These statistics represent the recorded decisions for the four change requests. They do not mean that all approved changes have been implemented or verified.
8.0 CI/CD PIPELINE VERIFICATION
The project uses GitHub Actions to perform automated checks on the repository. The workflow configuration is identified as SCAS-CFG-001 and is stored in the .github/workflows/ci.yml file.
The workflow is used to check the repository structure and the availability of required documentation files. It helps the team identify missing folders or documents during configuration management activities.
The workflow does not perform a full application build, deployment, or functional testing. Its purpose is limited to the checks defined in the workflow file.
8.1 Verification Record

Verification Item
Record
Configuration Item
SCAS-CFG-001 - GitHub Actions Workflow
Version
v1.0.0
Workflow File
.github/workflows/ci.yml
Platform
GitHub Actions
Verification Purpose
Check repository structure and required documentation
Execution Result
Successful workflow execution
Evidence
Workflow configuration successful run and workflow logs


SCAS-CFG-002 refers to the PostgreSQL service configuration stored in backend/docker-compose.yml. It is a separate configuration item and should not be marked as verified based only on the GitHub Actions workflow.
8.2 Workflow Verification Results 
The GitHub Actions workflow performs checks on the project repository, including the required project folders and configuration management documents.
The available workflow log records successful checks for the required repository structure and documentation.
The configuration management documents checked include:
CSA_Database.md
Change_Log.md
CI_Status_Summary.md
CR_Status_Summary.md
Traceability_Matrix.md
CR_Statistics.md
The workflow execution evidence shows six successful documentation verification messages. These results confirm that the required documentation checks defined in the workflow were completed successfully.
However, these checks do not confirm that the application functions correctly or that all approved change requests have been implemented.
8.3 Verification Evidence
The following screenshots should be included as evidence in this section:

Figure 3: CI/CD Workflow Configuration File

Figure 4: Successful Workflow Execution in GitHub Actions


Figure 5: CI/CD Workflow Step Log Output
Insert the screenshot showing the workflow log with the successful documentation verification messages.
Based on the available execution evidence, the GitHub Actions workflow completed its defined repository and documentation checks successfully.
9.0 CONCLUSION
This Configuration Status Accounting Report presents the configuration status of the Student Counselling Appointment System for version 1.1.0. It records 13 configuration items, 4 change requests, traceability relationships, and CI/CD workflow verification results.
The Change Log shows that three change requests were approved and one request was rejected. The rejected request is retained in the record to maintain proper configuration management documentation.
The CI Status Summary provides an overview of the configuration items and their current statuses. Seven functional test cases were recorded under SCAS-TST-001, with seven passed and zero failed. The GitHub Actions workflow also completed its defined repository and documentation checks.
Some implementation and verification details still require confirmation from the repository. These items are identified in the report rather than being recorded as completed without evidence.
Overall, this report provides a reference for tracking configuration items, monitoring change requests, and maintaining project documentation through the use of GitHub and GitHub Actions.


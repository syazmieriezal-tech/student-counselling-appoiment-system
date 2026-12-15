# CI/CD Pipeline Verification

## 1. Introduction

This document explains the verification of the CI/CD workflow for the Student Counselling Appointment System. GitHub Actions is used to automatically check the repository structure and the required configuration management documents.

## 2. Purpose

The purpose of this verification is to make sure that the required folders and documentation files are available in the GitHub repository.

## 3. CI/CD Workflow

The workflow is configured in the following file:

`.github/workflows/ci.yml`

GitHub Actions runs the configured checks when the workflow is triggered.

The workflow checks the following:
- Frontend folder.
- Backend folder.
- Documentation folder.
- Configuration management folder.
- Required configuration management documents.

## 4. Verification Results

The workflow was executed successfully using GitHub Actions. All six configuration management documents were detected in the repository.

The verification results are shown below:

| No. | Document | Result |
|---|---|---|
| 1 | CSA_Database.md | PASS |
| 2 | Change_Log.md | PASS |
| 3 | CI_Status_Summary.md | PASS |
| 4 | CR_Status_Summary.md | PASS |
| 5 | Traceability_Matrix.md | PASS |
| 6 | CR_Statistics.md | PASS |

## 5. Evidence

**Figure 1: GitHub Actions Workflow Configuration**

<img width="1917" height="906" alt="Screenshot 2026-12-15 212356" src="https://github.com/user-attachments/assets/49671c78-e3b8-4ca0-be6c-c52a543eb1bc" />


**Figure 2: Successful GitHub Actions Workflow Run**

<img width="1912" height="957" alt="Screenshot 2026-12-15 212320" src="https://github.com/user-attachments/assets/4ec5a45d-1b7a-4aa5-93ba-98d1bc2217af" />


**Figure 3: Repository Structure Check**

<img width="1917" height="916" alt="Screenshot 2026-12-15 212618" src="https://github.com/user-attachments/assets/0f0223a2-dcc7-4431-9d51-dab688d4bd08" />


**Figure 4: Documentation File Verification Log**

<img width="1917" height="902" alt="Screenshot 2026-12-15 212738" src="https://github.com/user-attachments/assets/7a87dbdf-52b8-46e2-887f-412e5288196e" />


## 6. Limitations

The current workflow focuses on checking the repository structure and the existence of the required documentation files. It does not perform application compilation, deployment, or automated functional testing.

## 7. Conclusion

The GitHub Actions workflow was successfully executed. All six required configuration management documents were found in the repository. This helps ensure that the required documentation is available and organised properly.

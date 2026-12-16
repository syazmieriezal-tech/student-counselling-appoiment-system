# CI/CD Pipeline Verification

## 1. Introduction

This document explains the verification of the CI/CD workflow for the Student Counselling Appointment System (SCAS). GitHub Actions is used to automatically check the repository structure and the availability of the required configuration management documents.

The workflow helps the team ensure that important project documents are available in the GitHub repository.

## 2. Purpose

The purpose of this verification is to:

- Check whether the required project folders are available in the repository.
- Verify the existence of the required configuration management documents.
- Check whether the GitHub Actions workflow runs successfully.
- Provide evidence of the CI/CD verification process.

## 3. CI/CD Workflow

The GitHub Actions workflow is configured in the following file:

`.github/workflows/ci.yml`

**Configuration Item Reference:**

| CI ID | Configuration Item | File Location |
|---|---|---|
| SCAS-CFG-001 | GitHub Actions Workflow | `.github/workflows/ci.yml` |

GitHub Actions runs the configured checks when the workflow is triggered.

The workflow checks the following repository components:

- Frontend folder.
- Backend folder.
- Documentation folder.
- Configuration management folder.
- Required configuration management documents.

## 4. Verification Results

The workflow was executed successfully using GitHub Actions. Based on the workflow execution log, all six required configuration management documents were detected in the repository.

The verification results are shown in the following table:

| No. | Document | Result |
|---|---|---|
| 1 | CSA_Database.md | PASS |
| 2 | Change_Log.md | PASS |
| 3 | CI_Status_Summary.md | PASS |
| 4 | CR_Status_Summary.md | PASS |
| 5 | Traceability_Matrix.md | PASS |
| 6 | CR_Statistics.md | PASS |

**Overall Result:** 6 documents passed and 0 documents failed.

The results show that all six required documents were available when the workflow was executed.

## 5. Evidence

The following screenshots show the GitHub Actions workflow configuration and its execution results.

**Figure 1: GitHub Actions Workflow Configuration**

<img width="1917" height="906" alt="Screenshot 2026-12-15 212356" src="https://github.com/user-attachments/assets/49671c78-e3b8-4ca0-be6c-c52a543eb1bc" />

**Figure 2: Successful GitHub Actions Workflow Run**

<img width="1912" height="957" alt="Screenshot 2026-12-15 212320" src="https://github.com/user-attachments/assets/4ec5a45d-1b7a-4aa5-93ba-98d1bc2217af" />

**Figure 3: Repository Structure Check**

<img width="1917" height="916" alt="Screenshot 2026-12-15 212618" src="https://github.com/user-attachments/assets/0f0223a2-dcc7-4431-9d51-dab688d4bd08" />

**Figure 4: Documentation File Verification Log**

<img width="1917" height="902" alt="Screenshot 2026-12-15 212738" src="https://github.com/user-attachments/assets/7a87dbdf-52b8-46e2-887f-412e5288196e" />

## 6. Limitations

The current workflow focuses on checking the repository structure and the existence of the required configuration management documents.

It does not perform application compilation, deployment, or automated functional testing. Therefore, a successful workflow run only confirms that the configured repository checks have passed. It does not confirm that all application functions are working correctly.

## 7. Conclusion

The GitHub Actions workflow was successfully executed, and all six required configuration management documents were found in the repository.

This verification shows that the configured repository checks are working as expected and helps the team maintain the required project documentation in an organised manner.

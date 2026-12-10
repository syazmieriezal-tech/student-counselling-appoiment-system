# Test Cases & QA Results

| Field | Detail |
|---|---|
| CI ID | SCAS-TST-001 |
| Project | Student Counselling Appointment System (SCAS) |
| Version | v1.0.0 |
| Date | 11 December 2026 |
| Prepared by | QA Lead |
| Approved by | Project Manager |
| Course | DEQ3093 Software Configuration Management |

## 1. Test Execution Summary
*   **Total Test Cases:** 7
*   **Passed:** 7
*   **Failed:** 0
*   **Status:** QA VERIFIED (Ready for Product Baseline)

---

## 2. Detailed Test Cases

### TC-01: Student Login
| Field | Detail |
| :--- | :--- |
| **Test Case ID** | TC-01 |
| **Requirement ID** | FR1 |
| **Test Description** | Verify that a student can log in with valid credentials. |
| **Pre-condition** | Student account exists in the database. |
| **Test Steps** | 1. Navigate to `/login`.<br>2. Enter valid email.<br>3. Enter valid password.<br>4. Click the "Login" button. |
| **Test Data** | Email: `student@test.edu.my`<br>Password: `Password123` |
| **Expected Result** | User is redirected to `/` (StudentDashboard). JWT token is stored. Header shows user name. |
| **Actual Result** | User logged in successfully and redirected to Dashboard. |
| **Status** | **PASS** |

---

### TC-02: Admin Login
| Field | Detail |
| :--- | :--- |
| **Test Case ID** | TC-02 |
| **Requirement ID** | FR1 |
| **Test Description** | Verify that an administrator can log in with valid credentials. |
| **Pre-condition** | Admin account exists in the database. |
| **Test Steps** | 1. Navigate to `/login`.<br>2. Enter valid admin email.<br>3. Enter valid password.<br>4. Click the "Login" button. |
| **Test Data** | Email: `admin@test.edu.my`<br>Password: `Password123` |
| **Expected Result** | User is redirected to `/admin` (AdminDashboard). Admin sees list of Pending appointments. |
| **Actual Result** | Admin logged in successfully and redirected to Admin Dashboard. |
| **Status** | **PASS** |

---

### TC-03: Add Appointment
| Field | Detail |
| :--- | :--- |
| **Test Case ID** | TC-03 |
| **Requirement ID** | FR2 |
| **Test Description** | Verify that a student can add a new appointment request. |
| **Pre-condition** | Student is logged in. |
| **Test Steps** | 1. Navigate to `/appointments/new`.<br>2. Fill in the Date.<br>3. Fill in the Time.<br>4. Select a Purpose Category.<br>5. Click "Submit". |
| **Test Data** | Date: `2026-12-15`<br>Time: `10:00`<br>Category: `Academic` |
| **Expected Result** | Success message displayed. User redirected to Dashboard. New appointment appears with status `Pending`. |
| **Actual Result** | Appointment created successfully with status Pending. |
| **Status** | **PASS** |

---

### TC-04: Update Pending Appointment
| Field | Detail |
| :--- | :--- |
| **Test Case ID** | TC-04 |
| **Requirement ID** | FR4 |
| **Test Description** | Verify that a student can update an appointment while its status is Pending. |
| **Pre-condition** | Student is logged in and has a Pending appointment. |
| **Test Steps** | 1. Navigate to the appointment details page.<br>2. Click "Edit".<br>3. Change the time.<br>4. Click "Submit". |
| **Test Data** | New Time: `14:30` |
| **Expected Result** | Success message displayed. Time is updated. Status remains `Pending`. |
| **Actual Result** | Appointment time updated successfully. |
| **Status** | **PASS** |

---

### TC-05: Delete Pending Appointment
| Field | Detail |
| :--- | :--- |
| **Test Case ID** | TC-05 |
| **Requirement ID** | FR3 |
| **Test Description** | Verify that a student can delete a Pending appointment. |
| **Pre-condition** | Student is logged in and has a Pending appointment. |
| **Test Steps** | 1. Navigate to the appointment details page.<br>2. Click "Delete".<br>3. Confirm the deletion in the browser popup. |
| **Test Data** | N/A |
| **Expected Result** | Success message displayed. User redirected to Dashboard. Appointment removed from list. |
| **Actual Result** | Appointment deleted successfully. |
| **Status** | **PASS** |

---

### TC-06: Admin Approve Appointment
| Field | Detail |
| :--- | :--- |
| **Test Case ID** | TC-06 |
| **Requirement ID** | FR5 |
| **Test Description** | Verify that an administrator can approve a Pending appointment. |
| **Pre-condition** | Admin is logged in. A Pending appointment exists. |
| **Test Steps** | 1. Navigate to `/admin`.<br>2. Locate a Pending appointment.<br>3. Click "Approve".<br>4. Confirm the action. |
| **Test Data** | N/A |
| **Expected Result** | Success message displayed. Appointment status changes to `Approved`. Removed from Pending list. |
| **Actual Result** | Appointment approved successfully. |
| **Status** | **PASS** |

---

### TC-07: Read-Only Processed Appointment (Business Rule)
| Field | Detail |
| :--- | :--- |
| **Test Case ID** | TC-07 |
| **Requirement ID** | Business Rule 3 |
| **Test Description** | Verify that a processed (Approved/Rejected) appointment cannot be updated or deleted. |
| **Pre-condition** | An appointment has been Approved by an admin. |
| **Test Steps** | 1. Log in as the student who owns the Approved appointment.<br>2. Navigate to the appointment details page.<br>3. Observe the "Edit" and "Delete" buttons. |
| **Test Data** | N/A |
| **Expected Result** | The UI hides/disables the Edit and Delete buttons. If attempted via API, the backend returns `400 Bad Request` with message: "Only Pending appointments can be changed". |
| **Actual Result** | UI prevented action. API returned 400 error. |
| **Status** | **PASS** |

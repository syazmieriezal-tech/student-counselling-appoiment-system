# Entity Relationship Diagram (ERD)

| Field | Detail |
|---|---|
| CI ID | SCAS-ERD-001 |
| Project | Student Counselling Appointment System (SCAS) |
| Version | v1.0.0 |
| Date | 11 December 2026 |
| Prepared by | Project Manager |
| Approved by | Configuration Manager (via Pull Request review) |
| Course | DEQ3093 Software Configuration Management |

## Database Entities

```mermaid
erDiagram
    USERS {
        varchar id PK "usr_01"
        varchar name "NOT NULL"
        varchar email "UNIQUE, NOT NULL"
        varchar password_hash "NOT NULL, bcrypt cost 12"
        varchar role "DEFAULT 'student'"
        timestamp created_at
        timestamp updated_at
    }
    
    APPOINTMENTS {
        varchar id PK "apt_uuid"
        varchar student_id FK "REFERENCES users(id)"
        date preferred_date "YYYY-MM-DD"
        time preferred_time "HH:MM"
        varchar purpose_category "Academic, Career, Personal, Other"
        varchar status "DEFAULT 'Pending'"
        varchar processed_by FK "REFERENCES users(id)"
        timestamp processed_at
        timestamp created_at
        timestamp updated_at
    }

    USERS ||--o{ APPOINTMENTS : "creates (student_id)"
    USERS ||--o{ APPOINTMENTS : "processes (processed_by)"

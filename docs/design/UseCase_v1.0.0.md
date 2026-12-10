# UML Use Case Diagram

| Field | Detail |
|---|---|
| CI ID | SCAS-UCD-001 |
| Project | Student Counselling Appointment System (SCAS) |
| Version | v1.0.0 |
| Date | 11 December 2026 |
| Prepared by | Project Manager |
| Approved by | Configuration Manager (via Pull Request review) |
| Course | DEQ3093 Software Configuration Management |

## Use Case Diagram

```mermaid
flowchart LR
    %% Aktor
    S([Student])
    A([Administrator])
    
    %% Sistem Sempadan
    subgraph System[Student Counselling Appointment System]
        direction TB
        L(Log in / Log out)
        C(Add appointment\nFR2)
        U(Update Pending appointment\nFR4)
        D(Delete Pending appointment\nFR3)
        V(View own appointments)
        P(Process Pending appointment\nFR5)
        AV(View all Pending appointments)
        R(Read-only view of\nprocessed appointments)
    end

    %% Hubungan Student
    S --> L
    S --> C
    S --> U
    S --> D
    S --> V
    S --> R

    %% Hubungan Admin
    A --> L
    A --> AV
    A --> P
    A --> R

    %% Business Rules (Include/Extend)
    U -.->|"Only if status = Pending"| C
    D -.->|"Only if status = Pending"| C
    P -.->|"Only if status = Pending"| AV

# System Architecture Diagram

| Field | Detail |
|---|---|
| CI ID | SCAS-ARC-001 |
| Project | Student Counselling Appointment System (SCAS) |
| Version | v1.0.0 |
| Date | 11 December 2026 |
| Prepared by | Project Manager |
| Approved by | Configuration Manager (via Pull Request review) |
| Course | DEQ3093 Software Configuration Management |

## 3-Tier Architecture Diagram

```mermaid
flowchart TD
    %% Client Side
    subgraph Client [Client Tier: Web Browser]
        direction TB
        UI[React 19 + Vite + Tailwind CSS 4]
        Store[Zustand Store\nIn-memory Auth Token]
        Axios[Axios Instance\nwith JWT Interceptor]
    end

    %% Server Side
    subgraph Server [Application Tier: Node.js + Express 5]
        direction TB
        Router[API Routes\n/api/*]
        AuthMid[authMiddleware\nVerifies JWT]
        AdminMid[requireAdmin\nChecks role = 'admin']
        Controller[Controllers\nBusiness Logic & Validation]
    end

    %% Database Side
    subgraph Database [Data Tier: PostgreSQL 16]
        direction TB
        DB[(Database Pool\npg)]
        Users[(users table)]
        Appts[(appointments table)]
    end

    %% Connections
    UI -->|User Action| Store
    UI -->|User Action| Axios
    Store -.->|Provides Token| Axios
    Axios -->|HTTP Request\nREST API| Router
    
    Router -->|Protected Routes| AuthMid
    AuthMid -->|Admin Routes| AdminMid
    AuthMid -->|Student Routes| Controller
    AdminMid -->|Admin Routes| Controller
    
    Controller -->|SQL Query| DB
    DB --- Users
    DB --- Appts
    
    %% Returns
    Appts -.->|Data| DB
    Users -.->|Data| DB
    DB -.->|Rows| Controller
    Controller -.->|JSON Response| Axios

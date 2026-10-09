# SYNEXSPHERE — Societal Problem-to-Solution Collaboration Platform
### *AI-Driven Digital Governance & Academic R&D Innovation Infrastructure for Jharkhand*
**Smart India Hackathon (SIH) | Department of Higher & Technical Education, Government of Jharkhand**

---

## Table of Contents
1. [Executive Summary & Problem Statement](#1-executive-summary--problem-statement)
2. [High-Level System Architecture & Component Interaction](#2-high-level-system-architecture--component-interaction)
3. [End-to-End Operational Lifecycle & Sequence Flows](#3-end-to-end-operational-lifecycle--sequence-flows)
4. [Detailed Role-Wise Functional Modules](#4-detailed-role-wise-functional-modules)
   - [4.1 Citizen & Grassroots PRI Portal](#41-citizen--grassroots-pri-portal)
   - [4.2 Government Directorate & Allocation Engine](#42-government-directorate--allocation-engine)
   - [4.3 University & Academic R&D Portal](#43-university--academic-rd-portal)
   - [4.4 Industry & Corporate CSR Collaboration Module](#44-industry--corporate-csr-collaboration-module)
5. [Microservices Breakdown & API Catalog](#5-microservices-breakdown--api-catalog)
   - [5.1 Authentication & Profile Service](#51-authentication--profile-service)
   - [5.2 Core Business & Decision Engine](#52-core-business--decision-engine)
   - [5.3 Async Dispatch & Event Queue Service](#53-async-dispatch--event-queue-service)
6. [Asynchronous Event-Driven Messaging Architecture](#6-asynchronous-event-driven-messaging-architecture)
7. [Geospatial & Domain Classification Taxonomy](#7-geospatial--domain-classification-taxonomy)
   - [7.1 24 Districts of Jharkhand](#71-24-districts-of-jharkhand)
   - [7.2 Problem Domain Classifications](#72-problem-domain-classifications)
8. [Security Architecture, RBAC & Data Integrity](#8-security-architecture-rbac--data-integrity)
9. [Innovation Matrix: Traditional Governance vs SYNEXSPHERE](#9-innovation-matrix-traditional-governance-vs-synexsphere)
10. [Alignment with UN Sustainable Development Goals (SDGs)](#10-alignment-with-un-sustainable-development-goals-sdgs)
11. [Project Deliverables & Technical Summary](#11-project-deliverables--technical-summary)

---

## 1. Executive Summary & Problem Statement

### 1.1 The Core Problem
In conventional public grievance and governance mechanisms, societal problems reported by citizens—such as fluoride/arsenic groundwater contamination, crop failure diagnostics, off-grid renewable microgrids, and rural maternal telemedicine—remain locked in bureaucratic pipelines for months without sustainable technological solutions.

Concurrently, higher educational institutions (HEIs) like **BIT Mesra**, **NIT Jamshedpur**, **IIT ISM Dhanbad**, and state universities have thousands of engineering faculty, researchers, and student innovators working on academic prototypes. However, their research often lacks alignment with genuine, ground-level societal challenges across Jharkhand.

### 1.2 The SYNEXSPHERE Solution
**SYNEXSPHERE** provides an integrated problem-to-solution pipeline connecting **Citizens**, **State Government Departments**, **Universities**, and **Industry CSR Partners**:
- **Grassroots Ingestion:** Citizens submit ground-level challenges with geotagging and photo evidence.
- **Government Directorate Validation:** Officials review issues and dynamically select between **Direct Departmental Resolution** and **Open University R&D Bidding**.
- **Statewide Academic Open Bidding:** When opened for R&D, challenges are broadcasted across all registered universities in Jharkhand for competitive bidding.
- **Granular Technical Proposals:** Universities submit structured solution blueprints featuring methodology, MVP milestones, technology stack, and itemized budgets.
- **Government Grant Award:** Government officials evaluate bids side-by-side, approve the winning solution, and award development grants.
- **Industry Scaling:** Corporate and startup partners provide CSR co-funding, mentorship, and production-level deployment.

---

## 2. High-Level System Architecture & Component Interaction

The platform follows a decoupled, cloud-native microservices architecture designed for high availability, fault isolation, and horizontal scalability.

```mermaid
flowchart TD
    subgraph ClientLayer["PRESENTATION LAYER (React 19 + TypeScript + Vite + Tailwind CSS v4)"]
        UI_Citizen["Citizen Portal\n• Challenge Ingestion\n• Geotagged Evidence\n• Status Telemetry"]
        UI_Govt["Government Portal\n• Directorate Queue\n• Dual-Pathway Router\n• Grant Award Evaluation"]
        UI_Univ["University Portal\n• Institutional Profile\n• Statewide R&D Bids\n• MVP Roadmap & Budget Builder"]
        UI_Ind["Industry Portal\n• CSR Sponsorship\n• Co-development\n• Statewide Scaling"]
    end

    subgraph APIGateway["API & COMMUNICATION BUS"]
        direction TB
        Auth_Route["/api/v1/auth & /api/v1/user"]
        Core_Route["/api/v1/citizen, /api/v1/government, /api/v1/university"]
    end

    subgraph Microservices["BACKEND MICROSERVICES ECOSYSTEM (Node.js / Express / TypeScript)"]
        SVC_Auth["Auth Service\n• RBAC Engine (4 Roles)\n• JWT & Session Management\n• Institutional Profiles\n• OTP Authentication Engine"]
        SVC_Core["Core Service\n• Citizen Challenges Controller\n• Dual-Pathway Allocation Engine\n• University Proposal Evaluation\n• Grant Award State Machine"]
        SVC_Dispatch["Dispatch Service\n• AMQP Message Consumer\n• Async Email Dispatcher\n• HTML Template Engine"]
    end

    subgraph MiddlewareInfrastructure["DATA & MESSAGE INFRASTRUCTURE"]
        DB_Mongo[("MongoDB Atlas Cluster\nDocument Store for Challenges,\nProposals, and User Schemas")]
        Cache_Redis[("Redis Memory Store\nSession Cache & OTP Rate Limiter")]
        MQ_Rabbit[("RabbitMQ Broker\nAsynchronous Event Message Queue")]
        Storage_Cloudinary["Cloudinary CDN\nEncrypted Evidence Photos & Assets"]
    end

    UI_Citizen -->|REST + JWT| Auth_Route
    UI_Citizen -->|Submit Challenge + Photos| Core_Route
    UI_Govt -->|Actions & Proposals Review| Core_Route
    UI_Univ -->|R&D Bids & MVP Plans| Core_Route
    UI_Ind -->|CSR Funding Queries| Core_Route

    Auth_Route --> SVC_Auth
    Core_Route --> SVC_Core

    SVC_Auth --> DB_Mongo
    SVC_Auth --> Cache_Redis
    SVC_Auth -->|Publish OTP & Auth Events| MQ_Rabbit

    SVC_Core --> DB_Mongo
    SVC_Core --> Storage_Cloudinary
    SVC_Core -->|Publish Notification & Action Events| MQ_Rabbit

    MQ_Rabbit -->|Consume Event Stream| SVC_Dispatch
    SVC_Dispatch --> MailServer["Stakeholder Email (Citizen / Directorate / University)"]
```

---

## 3. End-to-End Operational Lifecycle & Sequence Flows

```mermaid
sequenceDiagram
    autonumber
    actor Citizen as Citizen / PRI
    actor Govt as Government Directorate
    actor Univ as University / R&D Team
    actor System as SYNEXSPHERE Core

    %% Phase 1
    Note over Citizen,System: Phase 1: Problem Ingestion & Telemetry
    Citizen->>System: Submit challenge with photo proofs, GPS district/block, & urgency
    System->>System: Store challenge in MongoDB (Status: 'pending', generate Reference ID)
    System-->>Govt: Push challenge to Government Directorate Queue

    %% Phase 2
    Note over Govt,System: Phase 2: Directorate Review & Pathway Routing
    Govt->>System: Inspect evidence, location, and severity
    alt Pathway 1: Direct Departmental Action
        Govt->>System: Select 'Direct Govt Dept' (DWSD, Health, Agriculture, PWD)
        System->>System: Set status -> 'in-progress', assign to Department
    else Pathway 2: Open Statewide University R&D Call
        Govt->>System: Select 'Open for University R&D' (No single university restriction)
        System->>System: Set status -> 'open_for_bidding', resolutionType -> 'OPEN_FOR_PROPOSALS'
        System->>System: Broadcast open challenge to all registered universities in Jharkhand
    end

    %% Phase 3
    Note over Univ,System: Phase 3: Institutional Profile & Proposal Bidding
    Univ->>System: Complete Institutional Profile (BIT Mesra, NIT Jamshedpur, AISHE Code)
    Univ->>System: Browse open bidding feed (Filtered strictly to Government-opened challenges)
    Univ->>System: Submit Proposal (Executive Summary, Methodology, MVP Milestones, Budget Breakdown)
    System->>System: Increment proposal count on challenge & persist bid

    %% Phase 4
    Note over Govt,Univ: Phase 4: Comparative Proposal Review & Grant Award
    Govt->>System: Open 'Review Proposals' modal for the challenge
    Govt->>System: Side-by-side inspection of Methodology, MVP Roadmap & Itemized Budget
    Govt->>System: Click 'Approve & Award Challenge to University'
    System->>Univ: Update proposal status -> 'accepted' / 'Awarded'
    System->>System: Update challenge status -> 'assigned' to winning institution
    System->>Citizen: Update live tracking pipeline -> 'Assigned to University R&D'
```

---

## 4. Detailed Role-Wise Functional Modules

### 4.1 Citizen & Grassroots PRI Portal
Designed for maximum accessibility, low bandwidth consumption, and high usability:
- **Comprehensive Problem Submission:** Form fields for title, detailed problem description, category selection, and urgency classification (`critical`, `high`, `medium`, `low`).
- **Geographic Granularity:** District-level targeting across all 24 districts of Jharkhand with block, village, and PIN code metadata.
- **Photographic Evidence Integration:** Direct image upload pipeline to Cloudinary CDN with client-side image compression and gallery preview.
- **Real-Time Visual Pipeline:** 4-stage tracking timeline (`Submitted` -> `Under Review` -> `Assigned / Open R&D` -> `Resolved`).
- **Unique Reference Identifier:** Automatic generation of tracking codes (e.g., `JH-892F1A`) for public inquiry.

### 4.2 Government Directorate & Allocation Engine
Administrative control center for state officials to triage, allocate, and monitor challenges:
- **Centralized Validation Queue:** Filterable by status (`Total`, `Pending Review`, `Govt Action`, `Open for University R&D`, `Resolved`), district, and search keywords.
- **Dual-Pathway Routing Modal:**
  - **Pathway 1 (Direct Govt Resolution):** Assigns problem directly to Jharkhand state departments (e.g., Department of Drinking Water & Sanitation, Health & Family Welfare, Agriculture, Road Construction).
  - **Pathway 2 (Open Call for University R&D):** Publishes the problem as an open call to all registered universities across Jharkhand without restricting to a single university upfront.
- **Side-by-Side Proposal Review Modal:**
  - Lists all university bids with total requested funding and estimated duration.
  - Deep-dive panel displaying Executive Summary, Technical Architecture, MVP Roadmap, and Itemized Budgets.
  - One-click **"Approve & Award Challenge"** or **"Reject"** decision engine with official feedback remarks.

### 4.3 University & Academic R&D Portal
Dedicated workspace for faculty investigators, research scholars, and student teams:
- **Institutional Profile Onboarding:** Captures Institution Name (BIT Mesra, NIT Jamshedpur, IIT ISM Dhanbad, Ranchi University, etc.), Academic Department, Lead Investigator, and AISHE Code.
- **Selective Visibility Filter:** Universities strictly see challenges that the Government has explicitly opened for R&D (`isOpenForBidding: true`), safeguarding raw citizen grievances from premature exposure.
- **Comprehensive R&D Proposal Builder:**
  - **Title & Executive Summary:** Technical scope of the proposed intervention.
  - **Detailed Methodology:** Hardware/software architecture, chemical/filtration processes, and algorithmic models.
  - **MVP Prototype Roadmap:** Dynamic milestone builder capturing phase names, durations, and specific deliverables.
  - **Itemized Budget Breakdown:** Dedicated fields for Hardware/Components, Software/Cloud, Fieldwork/Testing, and Manpower/Stipends with automatic total computation.
- **My Proposals Archive:** Real-time tracking of submitted proposals with color-coded status pills (`Under Govt Review`, `Awarded / Approved Grant`, `Not Selected`).

### 4.4 Industry & Corporate CSR Collaboration Module
Bridge for private sector engagement and statewide scaling:
- **Corporate Co-Funding:** Explores government-awarded academic solutions for CSR sponsorship.
- **Mentorship & Co-Development:** Connects industry engineers with university labs to transition lab MVPs into deployable field solutions.

---

## 5. Microservices Breakdown & API Catalog

```mermaid
classDiagram
    class AuthService {
        +signup(UserPayload)
        +login(Credentials)
        +verifyOtp(OTPPayload)
        +getProfile()
        +updateProfile(InstitutionalDetails)
    }

    class CoreService {
        +submitCitizenChallenge(ChallengePayload)
        +getMyChallenges()
        +getGovernmentChallenges(FilterParams)
        +takeGovernmentAction(ActionPayload)
        +getOpenChallengesForUniversity()
        +submitUniversityProposal(ProposalPayload)
        +getProposalsForChallenge(challengeId)
        +reviewProposalDecision(proposalId, DecisionPayload)
    }

    class DispatchService {
        +consumeAuthEvents()
        +consumeNotificationEvents()
        +sendEmail(TemplateData)
    }

    AuthService --> CoreService : JWT Bearer Token
    CoreService --> DispatchService : RabbitMQ AMQP Events
```

### 5.1 Authentication & Profile Service
| HTTP Method | Route                     | Access        | Description                                                                                |
| :---------- | :------------------------ | :------------ | :----------------------------------------------------------------------------------------- |
| `POST`      | `/api/v1/auth/signup`     | Public        | Registers a user under one of 4 roles (`citizen`, `government`, `university`, `industry`). |
| `POST`      | `/api/v1/auth/login`      | Public        | Authenticates credentials and returns secure HTTP-only cookies and JWT.                    |
| `POST`      | `/api/v1/auth/verify-otp` | Public        | Validates 6-digit OTP dispatched via RabbitMQ/Email.                                       |
| `GET`       | `/api/v1/user/profile`    | Authenticated | Retrieves profile, role metadata, and institutional affiliation.                           |
| `PUT`       | `/api/v1/user/profile`    | Authenticated | Updates institutional profile (University name, department, designation, AISHE).           |

### 5.2 Core Business & Decision Engine
| HTTP Method | Route                                         | Access     | Description                                                                |
| :---------- | :-------------------------------------------- | :--------- | :------------------------------------------------------------------------- |
| `POST`      | `/api/v1/citizen/challenges`                  | Citizen    | Creates a new challenge with Cloudinary evidence URLs and GPS data.        |
| `GET`       | `/api/v1/citizen/challenges/mine`             | Citizen    | Retrieves personal submissions and live tracking status.                   |
| `GET`       | `/api/v1/citizen/challenges/:id`              | Citizen    | Fetches full challenge detail with reference ID and resolution history.    |
| `GET`       | `/api/v1/government/challenges`               | Government | Fetches state challenges queue with dynamic status and district filters.   |
| `POST`      | `/api/v1/government/challenges/:id/action`    | Government | Executes Dual-Pathway action (Direct Dept vs Open Call for Universities).  |
| `GET`       | `/api/v1/government/challenges/:id/proposals` | Government | Fetches all competing university bids for a specific challenge.            |
| `POST`      | `/api/v1/government/proposals/:id/review`     | Government | Approves & awards grant or rejects a university proposal.                  |
| `GET`       | `/api/v1/university/challenges/open`          | University | Retrieves all challenges opened by Government for competitive R&D bidding. |
| `POST`      | `/api/v1/university/challenges/:id/proposals` | University | Submits technical proposal with MVP roadmap and itemized budget.           |
| `GET`       | `/api/v1/university/proposals/mine`           | University | Fetches university's proposal archive and real-time grant award status.    |

### 5.3 Async Dispatch & Event Queue Service
| Queue Channel        | Payload                                            | Consumer Action                                                      |
| :------------------- | :------------------------------------------------- | :------------------------------------------------------------------- |
| `AUTH_QUEUE`         | `{ email, otp, name }`                             | Compiles HTML email template and sends OTP verification code.        |
| `NOTIFICATION_QUEUE` | `{ recipient, eventType, challengeTitle, status }` | Sends event-driven email updates on grant awards and status changes. |

---

## 6. Asynchronous Event-Driven Messaging Architecture

The system uses **RabbitMQ** to decouple synchronous REST API responses from resource-intensive background jobs (such as email dispatching, telemetry notifications, and audit logging):

```mermaid
flowchart LR
    subgraph CoreEngine["Core Microservice (Producer)"]
        EventTrigger["Trigger Event\n(Proposal Submitted / Grant Awarded)"]
        AMQP_Publish["amqplib Channel Publisher"]
    end

    subgraph Broker["RabbitMQ Message Broker"]
        Exchange["Direct Exchange\n(synex.events)"]
        Q_Auth["auth_queue"]
        Q_Notify["notification_queue"]
    end

    subgraph DispatchWorker["Dispatch Worker (Consumer)"]
        WorkerListener["AMQP Event Consumer"]
        MailTemplate["Nodemailer HTML Engine"]
        SMTPGateway["SMTP Server"]
    end

    EventTrigger --> AMQP_Publish
    AMQP_Publish -->|Publish JSON Payload| Exchange
    Exchange -->|Routing Key: auth.*| Q_Auth
    Exchange -->|Routing Key: notify.*| Q_Notify
    Q_Auth --> WorkerListener
    Q_Notify --> WorkerListener
    WorkerListener --> MailTemplate
    MailTemplate --> SMTPGateway
    SMTPGateway --> EndUserInbox["User Email Inbox"]
```

---

## 7. Geospatial & Domain Classification Taxonomy

### 7.1 24 Districts of Jharkhand
The platform contains built-in administrative mapping for all districts in Jharkhand:
- **Santhal Pargana Division:** Deoghar, Dumka, Godda, Jamtara, Pakur, Sahebganj
- **North Chotanagpur Division:** Bokaro, Chatra, Dhanbad, Giridih, Hazaribagh, Koderma, Ramgarh
- **South Chotanagpur Division:** Ranchi, Khunti, Gumla, Simdega, Lohardaga
- **Kolhan Division:** East Singhbhum, West Singhbhum, Saraikela Kharsawan
- **Palamu Division:** Palamu, Garhwa, Latehar

### 7.2 Problem Domain Classifications
- **Water & Sanitation:** Groundwater arsenic/fluoride removal, check dam maintenance, rural supply networks.
- **Healthcare & Telemedicine:** Primary Health Center diagnostics, maternal health, tribal medical logistics.
- **Agriculture & Soil Health:** Crop yield prediction, weather telemetry, solar cold-storage.
- **Renewable Energy:** Microgrid management, biomass energy conversion, off-grid solar power.
- **Digital Education & Skill:** Rural digital literacy programs, tribal language preservation software.
- **Environment & Waste Management:** Mine reclamation monitoring, plastic waste upcycling, air quality tracking.
- **Rural Infrastructure:** Road damage detection, bridge structural health monitoring.

---

## 8. Security Architecture, RBAC & Data Integrity

```mermaid
flowchart TD
    subgraph ClientAuth["Client Security Context"]
        JWT_Storage["HTTP-Only Cookie / Bearer Header"]
    end

    subgraph SecurityMiddleware["Express Middleware Layer"]
        IsAuth["isAuth Middleware\n(Verifies JWT Signature & Expiration)"]
        RoleGuard["RoleGuard Middleware\n(Validates Role Permissions)"]
        Sanitizer["Payload Sanitization\n(Prevents NoSQL Injection & XSS)"]
    end

    subgraph ProtectedControllers["Protected Resource Controllers"]
        GovtController["Government Controller\n(Strict role: 'government')"]
        UnivController["University Controller\n(Strict role: 'university')"]
        CitizenController["Citizen Controller\n(Strict role: 'citizen')"]
    end

    JWT_Storage --> IsAuth
    IsAuth --> RoleGuard
    RoleGuard --> Sanitizer
    Sanitizer -->|Role: government| GovtController
    Sanitizer -->|Role: university| UnivController
    Sanitizer -->|Role: citizen| CitizenController
```

1. **Role-Based Access Control (RBAC):** Strict middleware guards on every controller endpoint ensure that universities cannot access government decision actions, citizens cannot view internal bidding budgets, and government officials cannot submit bids on their own behalf.
2. **Password Hashing:** Passwords are encrypted using `bcryptjs` with salt rounds set to 10.
3. **Session Integrity:** JWT tokens contain encoded user IDs, roles, and expiration timestamps.
4. **Data Isolation:** University portal queries are scoped strictly to challenges matching `{ isOpenForBidding: true }`.

---

## 9. Innovation Matrix: Traditional Governance vs SYNEXSPHERE

| Capability                   | Traditional Governance Mechanism                               | SYNEXSPHERE Digital Platform                                                                       |
| :--------------------------- | :------------------------------------------------------------- | :------------------------------------------------------------------------------------------------- |
| **Problem Ingestion**        | Paper petitions, manual grievance registers with high latency. | **Real-time digital submission** with GPS coordinates and photo evidence.                          |
| **Problem Routing**          | Siloed and slow departmental forwarding.                       | **Automated Dual-Pathway:** Direct Department action OR Open Academic R&D call.                    |
| **University R&D Alignment** | Academic projects focused on theoretical lab exercises.        | **Direct Field Impact:** Universities build functional prototypes for real Jharkhand problems.     |
| **Grant Bidding & Award**    | Opaque, manual grant distribution without open competition.    | **Transparent Bidding:** Side-by-side evaluation of MVP milestones and itemized budgets.           |
| **Citizen Transparency**     | Citizens rarely know if or when action was taken.              | **Live Real-Time Telemetry:** Step-by-step progress tracking from submission to field deployment.  |
| **Industry Participation**   | CSR funds spent on disconnected, short-term charity.           | **Sustainable CSR Investment:** Co-funding validated academic prototypes for statewide deployment. |

---

## 10. Alignment with UN Sustainable Development Goals (SDGs)

```mermaid
mindmap
  root((SYNEXSPHERE SDG Impact))
    SDG 3: Good Health
      Rural Telemedicine
      Diagnostic Kits for Tribal Areas
      Maternal Health Telemetry
    SDG 6: Clean Water
      Arsenic & Fluoride Water Filtration
      Groundwater Monitoring
      Check Dam Telemetry
    SDG 9: Industry & Innovation
      Academic R&D Commercialization
      Startup Co-Development
      Field Prototype Deployment
    SDG 11: Sustainable Communities
      Rural Infrastructure Monitoring
      Urban Solid Waste Management
      Disaster Resilience
    SDG 17: Partnerships
      Citizen-Govt-University Collaboration
      CSR Public-Private Partnerships
```

- **SDG 3 (Good Health & Well-being):** Rapid academic response for rural diagnostic facilities and sanitation monitoring.
- **SDG 6 (Clean Water & Sanitation):** Dedicated pipeline for solving arsenic and fluoride contamination across Jharkhand river basins.
- **SDG 9 (Industry, Innovation, and Infrastructure):** Channeling university engineering departments into high-impact regional hardware and software solutions.
- **SDG 11 (Sustainable Cities and Communities):** Direct citizen participation in reporting infrastructure failures.
- **SDG 17 (Partnerships for the Goals):** Creating a shared digital ecosystem uniting Citizens, Government, Academia, and Corporate CSR.

---

## 11. Project Deliverables & Technical Summary

### Summary of Completed Engineering Components:
- **Frontend Application:** React 19 + TypeScript SPA featuring complete Citizen, Government, University, and Industry workspaces.
- **Authentication Microservice:** Node.js / Express microservice with RBAC, JWT, OTP verification, and Institutional Profile store.
- **Core Business Microservice:** Complete REST API supporting challenge lifecycle management, dual-pathway routing, open bidding feeds, and proposal review.
- **Dispatch Microservice:** RabbitMQ-powered asynchronous event consumer with HTML email dispatching.
- **State-Specific Geodata:** Full 24-district geographic taxonomy and higher education institution registry for the State of Jharkhand.

---

*SYNEXSPHERE — Transforming Societal Challenges into Scalable Technological Solutions.*


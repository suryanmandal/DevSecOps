# ChargeOps Architecture

ChargeOps is an operations workspace for small EV charging providers. It helps staff monitor charger status, coordinate maintenance, and review service availability. The architecture separates the operator interface, API business rules, and persistent data so each layer can be built, secured, and deployed independently.

> **Status:** Angular SSR, the ASP.NET Core API scaffold, and a local PostgreSQL service are present. The dashboard currently uses static demo data. Authentication, data persistence, API integration, CI/CD, and AWS resources remain planned.

## System context

```mermaid
flowchart LR
    OPS[Admin / Dispatcher / Technician] -->|HTTPS| APP[ChargeOps web application]
    APP -->|JSON over same origin| API[ChargeOps API]
    API --> DB[(ChargeOps PostgreSQL)]
    SIM[Seeded / simulated status] -. development only .-> API
    DEVICE[Charger hardware] -. future integration .-> API
```

The MVP does not ingest real hardware telemetry. Any simulated availability shown in development must be labeled as demo data.

## Application components

```mermaid
flowchart TB
    subgraph Client[User-facing application]
        B[Browser]
        SSR[Angular SSR<br/>routes, views, and presentation]
        B --> SSR
    end

    subgraph Service[Application services]
        API[ASP.NET Core Web API<br/>validation, authorization, workflows]
        APP[Application and domain logic]
        API --> APP
    end

    subgraph Data[Persistence]
        EF[Entity Framework Core]
        PG[(PostgreSQL)]
        APP --> EF --> PG
    end

    SSR -->|/api/v1| API
```

### Frontend — Angular SSR

Angular serves the operator experience and renders routes server-side where useful. The browser is untrusted: it may display role-aware controls, but it does not decide whether an operation is allowed. SSR may forward the current user's session context only to the configured API origin; secrets and session credentials must never enter browser bundles or transfer state.

### Backend — ASP.NET Core

The API owns input validation, business rules, authentication, authorization, organization scoping, state transitions, and consistent error responses. It exposes versioned JSON endpoints under `/api/v1`. The API contract is [requirements/API.md](../requirements/API.md).

### Data — PostgreSQL

PostgreSQL is the intended source of truth for organizations, memberships, sites, chargers, incidents, and audit events. The local Compose service is available for development; the application does not yet connect to it. Database migrations, backup policy, and production hosting are future work.

## Request and identity flow

The planned web/API route shares one HTTPS origin:

```mermaid
sequenceDiagram
    actor Staff as Operator
    participant UI as Angular SSR / browser
    participant API as ASP.NET Core API
    participant DB as PostgreSQL
    Staff->>UI: Sign in or open an operations page
    UI->>API: Request /api/v1 with session context
    API->>API: Authenticate, authorize role, scope organization
    API->>DB: Read or update permitted records
    DB-->>API: Result
    API-->>UI: JSON or ProblemDetails
    UI-->>Staff: Render permitted data and status
```

For the MVP, the requirements select ASP.NET Core Identity with secure cookie sessions and antiforgery protection on state-changing requests. Every data query must be scoped to the authenticated user's organization. Resource identifiers are never authorization credentials.

## Render deployment for the current demo

The repository's [`render.yaml`](../render.yaml) defines two free web services in the Singapore region:

- `chargeops-web` builds the Angular SSR Dockerfile and serves the three demo routes.
- `chargeops-api` builds the ASP.NET Core Dockerfile and exposes its liveness/readiness endpoints.

Both services are independently public and may sleep after inactivity under Render's free plan. The web UI does not call the API yet, and the API does not read/write PostgreSQL. The local Compose database is only a development service. No database is defined in the Render Blueprint because adding an unused free database would create a 30-day data expiry without adding functionality.

Follow the [Render deployment guide](render-deployment.md) for setup steps and free-tier limitations.

## Optional AWS deployment direction

The following diagram describes a possible future portfolio deployment if AWS becomes useful for demonstrating cloud infrastructure. These AWS resources are not currently provisioned or fully defined in Terraform.

```mermaid
flowchart LR
    DEV[Contributor] --> GH[GitHub Actions]
    GH -. OIDC, after protection is configured .-> AWS[AWS account]
    GH -->|container images| ECR[ECR]
    USER[Operator] -->|HTTPS| ALB[Application Load Balancer]
    ALB --> WEB[ECS Fargate<br/>Angular SSR]
    ALB --> API[ECS Fargate<br/>ASP.NET Core API]
    WEB --> API
    API --> RDS[(Managed PostgreSQL<br/>private network)]
    WEB --> LOG[CloudWatch logs / alarms]
    API --> LOG
```

Cloud hosting decisions still required include subnet placement, TLS/domain, database product and backup settings, image retention, monitoring thresholds, and a budget. Review the infrastructure plan and cost before provisioning. GitHub deployment should use a repository-scoped OIDC role and protected environment, never long-lived AWS access keys.

## Trust boundaries and security

| Boundary | Required control |
| --- | --- |
| Browser → application | HTTPS in hosted environments; validate all input in the API |
| Frontend → API | Same-origin routing; do not forward arbitrary headers from SSR |
| User → organization data | Enforce role and organization authorization on every API request |
| API → database | Least-privilege database identity and parameterized/ORM access |
| CI → AWS | OIDC trust limited to this repository and protected deployment context |
| Application → logs | Redact passwords, cookies, tokens, connection strings, and unnecessary personal data |

Use ASP.NET Core `ProblemDetails` for expected and unexpected API errors. Return safe messages and a trace identifier; keep exception details in access-controlled logs.

## Repository boundaries

```text
frontend/               Angular SSR application
backend/src/             ASP.NET Core API
requirements/            Product and technical requirements
infra/                   Terraform starter inputs/provider configuration
docs/                    Architecture and operational documentation
docker-compose.yml        Local PostgreSQL only
```

The implementation sequence is tracked in [requirements/Phases.md](../requirements/Phases.md), and verified progress is tracked in [requirements/Memory.md](../requirements/Memory.md).


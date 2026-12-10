<div align="center">

# ChargeOps

### Keep charging networks moving.

An operations workspace for small EV charging providers to spot charger issues, coordinate repairs, and understand network availability.

![Angular SSR](https://img.shields.io/badge/Angular-SSR-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![ASP.NET Core](https://img.shields.io/badge/C%23-.NET%2010-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Render](https://img.shields.io/badge/Render-deployment%20ready-46E3B7?style=for-the-badge&logo=render&logoColor=black)

</div>

---

## The problem

Small charging network operators need to know which chargers are working and who is handling repairs. ChargeOps gives dispatchers and technicians a shared place to review site status, report an issue, assign work, and follow it through resolution.

## Project status

This is an active portfolio project. The current code includes an Angular SSR dashboard with **clearly labeled sample data**, an ASP.NET Core API with liveness/readiness endpoints, and a local PostgreSQL service definition. The dashboard is not connected to the API or database yet. Authentication, application data, cloud resources, and CI/CD are planned work.

| Available now | Planned next |
| --- | --- |
| Overview, Stations, and Incidents prototype pages | Sign-in, organizations, and role-based access |
| ASP.NET Core health endpoints | Sites, chargers, incidents, and PostgreSQL persistence |
| Render Blueprint for frontend and API | Automated build, tests, and security checks |
| API and product requirements | AWS deployment, observability, and rollback exercise |

## Product at a glance

- **Administrators** manage their team's sites and charger inventory.
- **Dispatchers** review open incidents and assign technicians.
- **Technicians** track assigned repairs and record resolution details.
- **Operators** see availability and incident activity across their own network.

Development status is simulated and labeled as demo data. Live charger telemetry, driver accounts, payment processing, and external charger integrations are outside the MVP.

## Architecture

```mermaid
flowchart LR
    U[Operator] -->|HTTPS| WEB[Angular SSR]
    WEB -->|/api/v1| API[ASP.NET Core API]
    API --> DB[(PostgreSQL)]
    RENDER[Render Blueprint<br/>configured] -. deploys .-> WEB
    RENDER -. deploys .-> API
```

The current architecture and deployment direction are documented in [docs/architecture.md](docs/architecture.md). Product and implementation requirements live in [requirements/](requirements/).

## Run locally

### Prerequisites

- Node.js 22 and npm
- .NET 10 SDK
- Docker Desktop (for local PostgreSQL)

### Start the database

```bash
docker compose up -d postgres
```

The database is available on `localhost:5432`. Compose uses a local-only development password; do not reuse it outside your machine.

### Start the API

From the repository root:

```bash
dotnet run --project backend/src/ChargeOps.Api
```

The API listens at `http://localhost:5180`.

### Start the Angular app

In another terminal:

```bash
cd frontend
npm ci
npm start
```

Open these Angular SSR routes:

- `http://localhost:4200/overview`
- `http://localhost:4200/stations`
- `http://localhost:4200/incidents`

The development server proxies `/api` to the local API. All page content remains sample data; filters work locally, while create/update actions and API integration are planned.

## Repository map

```text
frontend/                     Angular SSR app
backend/                      ASP.NET Core API and solution
requirements/                 Product, API, architecture, rules, and phase plans
infra/                        Terraform starter configuration
docs/architecture.md          System boundaries and AWS deployment direction
docs/operations.md            Cost and operations notes
docker-compose.yml             Local PostgreSQL service
```

## Deploy the current demo

Render configuration is in [`render.yaml`](render.yaml). Follow the [step-by-step Render deployment guide](docs/render-deployment.md). The Blueprint deploys the current Angular SSR frontend and .NET API as two free web services. It does not create a database: the API has no application data endpoints and is not connected to PostgreSQL yet. The dashboard still displays bundled sample data.

## Delivery roadmap

1. **Identity and tenancy** — administrator-provisioned users, organization membership, secure sessions, roles, and isolation.
2. **Operations data** — PostgreSQL schema and migrations, site and charger inventory, seeded demo status, and dashboard API integration.
3. **Incident workflow** — report, assign, progress, resolve, and audit maintenance work.
4. **Secure delivery** — CI checks, containers, dependency and image scanning, Terraform validation, and secret detection.
5. **Cloud operations** — cost-aware AWS deployment, protected OIDC release, health monitoring, rollback, and teardown.

AWS infrastructure is not provisioned yet. Review the plan and cost impact before creating billable resources.

## Requirements and project decisions

- [Product requirements](requirements/PRD.md)
- [API contract](requirements/API.md)
- [Application architecture](requirements/Architecture.md)
- [Project rules](requirements/Rules.md)
- [Implementation phases](requirements/Phases.md)
- [Visual design direction](requirements/Design.md)
- [Project memory and current status](requirements/Memory.md)


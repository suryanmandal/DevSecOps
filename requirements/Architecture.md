# ChargeOps Architecture Requirements

## 1. App flow and architecture

```text
Operator browser
      │ HTTPS, same origin
      ▼
Angular SSR application ─── calls ─── ASP.NET Core Web API
                                         │
                                         ▼
                                     PostgreSQL
```

- Angular renders the operator interface, including server-rendered routes where useful.
- ASP.NET Core owns business rules, validation, authentication, authorization, organization scoping, and API error responses.
- PostgreSQL stores users/organization associations, sites, chargers, incidents, and audit events.
- Serve the frontend and `/api/v1` under one HTTPS origin in the first hosted design. Route API paths to the .NET service and other paths to Angular SSR.
- The SSR server may forward the current request's session context only to the fixed backend origin. Never forward arbitrary incoming headers or place credentials in browser code.
- Local development uses seeded/sample data. No public telemetry ingestion or third-party integration is part of the MVP.

## 2. Folder and file structure

Target structure as implementation begins:

```text
frontend/
  src/app/                   Angular pages, features, shared UI, and API clients
  src/environments/          non-secret environment configuration
  angular.json
  package.json
backend/
  ChargeOps.sln
  src/ChargeOps.Api/          ASP.NET Core endpoints and composition root
  src/ChargeOps.Application/  use cases and business rules
  src/ChargeOps.Domain/       entities and domain rules
  src/ChargeOps.Infrastructure/ PostgreSQL, migrations, and persistence
  tests/                      unit and integration tests
infra/                        Terraform for AWS resources
.github/workflows/             build, test, scan, and later deployment workflows
requirements/                  project requirements and memory
docs/                          operator runbooks, decisions, and diagrams
```

Keep backend layering proportionate: do not create a project or abstraction unless it separates a real responsibility. The API contract is in [`API.md`](API.md).

## 3. Tech stack

- Frontend: Angular with SSR, TypeScript, accessible HTML/CSS.
- Backend: C# and ASP.NET Core Web API.
- Data: PostgreSQL with Entity Framework Core and versioned migrations.
- Authentication: ASP.NET Core Identity cookie session for the MVP; secure same-origin requests and antiforgery checks for state-changing requests.
- Containers: Docker, with frontend and API built as separate images.
- CI/CD: GitHub Actions; AWS authentication through OIDC for deployment, not long-lived access keys.
- Cloud/IaC: AWS and Terraform. ECS Fargate is the initial container hosting direction; choose database hosting and network layout in the infrastructure phase.

Use currently supported stable releases when implementation begins and record exact versions in lock files/project files. No runtime or cloud resource has been provisioned by this requirements work.

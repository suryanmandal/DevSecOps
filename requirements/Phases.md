# Implementation Phases

Complete each phase with working behavior, reviewable changes, and a short update to `Memory.md` before starting the next one.

## Phase 0 — Product and technical requirements

Agree on product objective, users, MVP scope, stack, API, security boundaries, and visual direction.

**Complete when:** requirements are consistent and remaining decisions are listed. Current status: requirements drafted; see `Memory.md`.

## Phase 1 — Authentication and organization foundation

- Create Angular SSR and ASP.NET Core solution foundations.
- Add PostgreSQL development setup, schema migrations, organization membership, and administrator-provisioned users.
- Implement login/logout/current-user endpoints, role checks, antiforgery protection, and organization-scoping tests.
- Build sign-in and basic authenticated application shell.

**Complete when:** users can sign in and every protected API path rejects unauthenticated and cross-organization access.

## Phase 2 — Sites, chargers, and dashboard

- Implement site and charger management for administrators.
- Add seeded sample data clearly labeled as simulated.
- Build inventory pages and dashboard counts/status summaries.

**Complete when:** an admin can manage inventory and each role sees data only for its organization.

## Phase 3 — Incident workflow

- Implement incident create, list/filter, assignment, status transitions, resolution notes, and audit history.
- Build dispatcher and technician workflows with responsive loading, empty, and error states.
- Add tests for allowed and rejected transitions and role permissions.

**Complete when:** a reported issue can be assigned, worked, resolved, and traced to its actor and timestamps.

## Phase 4 — CI, containers, and security checks

- Build frontend and API containers reproducibly.
- Add GitHub Actions for formatting/linting, tests, dependency/container scans, secret detection, and Terraform validation.
- Keep CI permissions minimal; do not deploy from pull requests.

**Complete when:** a clean checkout can pass required checks and images can be built locally.

## Phase 5 — AWS deployment and operations

- Design cost-aware networking, TLS, ECS deployment, database placement, backups, logs, and alarms.
- Provision with Terraform only after reviewing the plan and cost impact.
- Configure protected GitHub OIDC deployment, approval-gated rollout, rollback, teardown, and a recovery exercise.

**Complete when:** deployment and teardown are repeatable, recovery is demonstrated, and costs/limitations are documented.

## Later options

Only consider real charger/OCPI integrations, notifications, private-network hardening, or advanced deployment strategies after the MVP is complete and the requirement is justified.

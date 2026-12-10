# Project Memory

Update this file when a project task or phase is completed. Record verified changes only; planned work is not complete work.

## Project objective

ChargeOps helps small EV charging operators monitor charger availability and coordinate outage repairs. Development status data is simulated until a real telemetry integration is separately designed.

## Approved stack

- Frontend: Angular SSR.
- Backend: C# / ASP.NET Core Web API (.NET 10).
- Data: PostgreSQL / Entity Framework Core.
- Cloud and delivery direction: AWS, Terraform, Docker, and GitHub Actions.
- Scaffolded frontend dependencies: Angular 22.1.8 with Node.js 22.23.2 and npm 10.9.8.

## Completed

- Drafted the product objective and MVP scope.
- Added `API.md` with endpoint, authentication, authorization, error, privacy, and configuration requirements.
- Added `PRD.md`, `Architecture.md`, `Rules.md`, `Phases.md`, `Design.md`, and this progress record.
- Updated the README and architecture/decision docs to reflect ChargeOps and the selected stack.
- Removed the earlier FastAPI sample so it does not conflict with the selected backend stack.
- Created the Angular SSR workspace and installed its npm dependencies.
- Created the ASP.NET Core .NET 10 API project and solution, with liveness/readiness routes.
- Added local PostgreSQL Docker Compose configuration and a frontend development proxy for `/api`.
- Replaced the Angular placeholder with a responsive ChargeOps dashboard using visibly labeled static demo data.
- Added Angular SSR routes for Overview, Stations, and Incidents, with shared sample data and local search/status filters.
- Added a Render Blueprint with Docker-based frontend and .NET API services in Singapore, plus a step-by-step hosting guide.
- Added multi-stage Dockerfiles for the Angular SSR frontend and ASP.NET Core API.

## Current status

- Current project task: application foundation.
- Most recently updated progress record: `requirements/Memory.md`.
- Current phase: Phase 1 — Authentication and organization foundation (scaffolding started; authentication is not implemented).
- Not yet implemented: authentication, PostgreSQL schema/migrations or API integration, incident create/update actions, CI workflows, AWS resources, or live Render deployment.
- Verification: Angular production build and .NET solution build succeeded. Angular emitted component-style budget warnings. Docker builds could not run because Docker Desktop's engine is not active. No live Render deployment was performed.

## Decisions still open

- Exact Angular and .NET versions when implementation begins.
- Detailed database schema and migration ownership.
- AWS database hosting, subnet strategy, TLS/domain, and cost budget before provisioning.

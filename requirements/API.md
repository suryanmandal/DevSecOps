# ChargeOps API Requirements

## Purpose and scope

ChargeOps helps small EV charging operators monitor charger availability and coordinate outage repairs. This document defines the MVP HTTP API used by the Angular SSR application and the ASP.NET Core backend. It is a requirements document, not a claim that these endpoints are already implemented.

The MVP covers operator accounts, sites, chargers, maintenance incidents, and an operational summary. Charger telemetry is simulated in development; there is no public device-ingestion endpoint or third-party integration in the MVP.

## Application boundary

- **Frontend:** Angular with server-side rendering (SSR).
- **Backend:** ASP.NET Core Web API using C#.
- **Database:** PostgreSQL for persistent application data.
- **Public API prefix:** `/api/v1`.
- **Hosting shape:** serve the frontend and API under one HTTPS origin. Route `/api/v1/**` to the API and other paths to Angular SSR. This avoids broad cross-origin access and supports secure cookie authentication.
- Angular SSR may call the API during rendering. It must forward only the current request's authentication cookie to the configured API origin; it must never expose server configuration or secrets to browser code.

## Core rules

- All API payloads use JSON with UTF-8 (`application/json`).
- Dates and times use ISO 8601 UTC strings. Persist event timestamps in UTC.
- IDs are opaque UUIDs. Clients must not infer authorization from an ID.
- Enforce authentication, role checks, and organization ownership in the API for every protected request. Hiding a button in Angular is not authorization.
- MVP roles: `Admin`, `Dispatcher`, and `Technician`. Admins manage sites and chargers; dispatchers create and assign incidents; technicians view assigned work and update its progress.
- Every site, charger, and incident belongs to an operator organization. A request must never read or modify another organization's records.
- Do not return internal exception messages, stack traces, credentials, or infrastructure details to clients.

## Authentication

Use ASP.NET Core Identity with cookie-based sessions for the MVP. Accounts are provisioned by an administrator; public self-registration is out of scope.

- Session cookie: `HttpOnly`, `Secure` in deployed environments, and `SameSite=Lax` or stricter where compatible with the SSR flow.
- Protect state-changing cookie-authenticated requests with ASP.NET Core antiforgery validation. The Angular client obtains and sends the antiforgery token as required by the backend.
- Login and logout endpoints are rate-limited. Never log passwords, session cookies, or antiforgery tokens.
- Return `401` when a valid session is absent and `403` when the user lacks a role or organization access.
- Do not store session credentials in browser local storage or expose server-side secrets through Angular transfer state.

## Endpoints

### Session

| Method | Path | Purpose | Access |
| --- | --- | --- | --- |
| `POST` | `/api/v1/auth/login` | Validate credentials and start a session | Public, rate-limited |
| `POST` | `/api/v1/auth/logout` | End the current session | Authenticated, antiforgery protected |
| `GET` | `/api/v1/auth/me` | Return current user ID, display name, role, and organization ID | Authenticated |

Login accepts `{ "email": "operator@example.com", "password": "..." }`. On success return `204` and set the session cookie; do not return a bearer token or password data. Invalid credentials return a generic `401` response.

### Sites and chargers

| Method | Path | Purpose | Access |
| --- | --- | --- | --- |
| `GET` | `/api/v1/sites` | List the caller's sites | Authenticated |
| `POST` | `/api/v1/sites` | Create a site | Admin |
| `GET` | `/api/v1/sites/{siteId}` | Read a site | Authenticated, organization scoped |
| `GET` | `/api/v1/chargers` | List chargers, optionally filtered by site or status | Authenticated |
| `POST` | `/api/v1/chargers` | Register a charger at a site | Admin |
| `GET` | `/api/v1/chargers/{chargerId}` | Read charger details and current status | Authenticated, organization scoped |

Site creation accepts a name and address fields. Charger creation accepts `siteId`, a unique organization-scoped `externalId`, display name, and connector type. Validate required fields, maximum lengths, supported status values, and that the referenced site belongs to the caller's organization.

### Incidents and operations

| Method | Path | Purpose | Access |
| --- | --- | --- | --- |
| `GET` | `/api/v1/incidents` | List incidents with status, site, assignee, and date filters | Authenticated |
| `POST` | `/api/v1/incidents` | Report a charger outage or maintenance issue | Admin, Dispatcher, Technician |
| `GET` | `/api/v1/incidents/{incidentId}` | Read incident details and history | Authenticated, organization scoped |
| `PATCH` | `/api/v1/incidents/{incidentId}` | Assign an incident or change its allowed workflow status | Admin, Dispatcher; assigned Technician may update progress |
| `POST` | `/api/v1/incidents/{incidentId}/resolve` | Resolve an incident with a resolution note | Admin, Dispatcher, assigned Technician |
| `GET` | `/api/v1/operations/summary` | Return site/charger counts, current outages, and incident metrics for a time range | Authenticated |
| `GET` | `/api/v1/health/live` | Liveness probe | Public, no sensitive details |
| `GET` | `/api/v1/health/ready` | Readiness probe for required dependencies | Internal/load balancer use; generic response only |

Incident creation accepts `chargerId`, `title`, `description`, and `severity`. The API derives the organization and site from the charger rather than trusting client-supplied ownership fields. Status transitions must follow a defined workflow (`Open` → `InProgress` → `Resolved`); reject invalid transitions with `409 Conflict`. Record who made each transition and when.

The operations summary accepts optional `from` and `to` UTC timestamps, bounded to a maximum 90-day range. Return aggregate data only; do not include personal data that the dashboard does not need.

## Pagination and filtering

- Collection endpoints support `limit` (default 25, maximum 100) and an opaque `cursor` for stable cursor pagination.
- Responses include `items` and `nextCursor` (null when there is no next page).
- Incident filters: `status`, `siteId`, `assigneeId`, `from`, and `to`. Validate enum values and date ranges; reject unsupported or malformed filters with `400`.
- Charger filters: `siteId` and `status`.
- Enforce organization scope before applying filters or pagination.

## Error format

Use ASP.NET Core `ProblemDetails` (`application/problem+json`) consistently. Include `type`, `title`, `status`, a safe `detail` where useful, and a request `traceId`. Validation failures may include an `errors` object keyed by field. Never return exception text or secrets.

| Status | Meaning |
| --- | --- |
| `400` | Invalid request, validation error, or unsupported filter |
| `401` | Missing or expired session / invalid login |
| `403` | Authenticated user lacks role or organization access |
| `404` | Resource does not exist or is not visible to this organization |
| `409` | Duplicate organization-scoped identifier or invalid state transition |
| `429` | Rate limit exceeded; include `Retry-After` |
| `500` | Unexpected server error; return a generic message and trace ID |

## Privacy and audit

- Collect only operator account details needed for access and assignment. Do not collect EV driver or payment data.
- Treat site addresses, user email addresses, incident descriptions, and audit history as operational data; restrict access by organization and role.
- Store passwords only through ASP.NET Core Identity's supported password hashing. Never store plaintext passwords.
- Audit login failures, incident creation/assignment/status changes, and administrative site/charger changes. Keep audit records organization-scoped and exclude secrets.
- Redact cookies, passwords, database connection strings, and tokens from logs and error reports.

## Rate limiting and resilience

- Apply stricter per-IP and per-account limits to login; return `429` with `Retry-After`.
- Apply a general per-user limit to API requests to prevent accidental or abusive load. Tune limits from observed traffic rather than hiding backend failures.
- Set request body size limits and request timeouts. Validate all input server-side.
- The MVP calls no external APIs and emits no webhooks. Do not add an integration or webhook receiver until a product requirement defines its authentication, signature verification, retry policy, and failure behavior.

## Configuration

Backend configuration is supplied through deployment environment or a secret manager, never checked into source control:

| Name | Purpose | Secret? |
| --- | --- | --- |
| `ASPNETCORE_ENVIRONMENT` | ASP.NET Core environment | No |
| `ASPNETCORE_URLS` | API listen address | No |
| `ConnectionStrings__ChargeOps` | PostgreSQL connection string | Yes |
| `AllowedHosts` | Accepted hostnames | No |
| `Antiforgery__CookieName` | Optional antiforgery cookie name | No |
| `Logging__LogLevel__Default` | Default application log level | No |

Do not pass database credentials or authentication keys into Angular browser bundles or SSR transfer state. Production secret storage and rotation are defined by the deployment architecture, not by this API document.

## Out of scope for MVP

- Real charger hardware/OCPI integration and public telemetry ingestion.
- Driver accounts, payments, billing, and mobile apps.
- Email/SMS notifications, outbound webhooks, and third-party APIs.
- Public account registration and multi-factor authentication.
- Uptime/SLA guarantees based on real telemetry. The first version may show simulated or manually recorded operational status and must label it accurately.

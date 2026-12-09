# ChargeOps Product Requirements

## 1. What to build

Build a responsive operations web app for small EV charging network operators. ChargeOps helps their staff see charger availability, report a problem, assign repair work, and review operational activity in one place.

The first release uses simulated charger status data. It must not imply that simulated status represents live hardware telemetry.

## 2. Target users

- **Administrator:** manages the operator's users, sites, and charger inventory.
- **Dispatcher:** monitors incidents and assigns work to technicians.
- **Technician:** views assigned work and records repair progress and resolution.
- **Small network operator:** the customer organization that owns the sites, chargers, and operational records.

All records are organization-scoped. A user must never see or change another operator's data.

## 3. Features

### MVP

- Secure sign-in for administrator-provisioned accounts.
- Role-aware navigation for Admin, Dispatcher, and Technician.
- Site and charger inventory with current status and last status update.
- Dashboard summary of total, available, and unavailable chargers plus open incidents.
- Create, assign, update, and resolve maintenance incidents.
- Incident history showing the actor and timestamp for important changes.
- Search, filters, pagination, loading states, empty states, and useful error messages.
- Development-only sample data for sites, chargers, and incidents.

### Out of scope

- Real charger hardware/OCPI integrations, telemetry guarantees, driver accounts, payments, billing, mobile apps, and customer-facing charging discovery.
- Email/SMS notifications, public registration, multi-factor authentication, and multi-region operation.

## User journeys

1. A staff member signs in and sees only the sites and work allowed for their organization and role.
2. A dispatcher filters open incidents, opens one, and assigns it to a technician.
3. A technician views assigned incidents, marks work in progress, then resolves it with a note.
4. An administrator adds a site and charger and verifies it appears in the inventory.

## MVP acceptance criteria

- Core journeys work on desktop and mobile layouts with keyboard-accessible controls.
- The API enforces authentication, role permissions, validation, and organization isolation.
- Dashboard data is labeled as simulated where it is not based on live charger telemetry.
- Critical backend behavior has unit/integration coverage, and frontend critical journeys have automated coverage.
- CI builds and checks the frontend, backend, containers, and infrastructure before cloud deployment is considered.

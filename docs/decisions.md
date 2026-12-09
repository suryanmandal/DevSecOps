# Architecture decisions

## Terraform, not both Terraform and OpenTofu

Use Terraform for the first implementation so the project can focus on sound infrastructure design, state, modules, and reviewable plans. The configuration is intentionally small and provider-based. Porting it to OpenTofu can be a separate comparison exercise; maintaining two equivalent stacks at once adds little portfolio value.

## ECS Fargate, not Kubernetes

ECS Fargate demonstrates container delivery, IAM, networking, health checks, and rollout behavior without making cluster administration the main project. EKS is a reasonable later extension if a target role specifically needs Kubernetes operations.

## PostgreSQL

ChargeOps needs persistent sites, chargers, users, incidents, and audit events. Use PostgreSQL locally for development and add a managed database only when the cloud deployment milestone is ready. Document migrations, backups, and restore verification before calling the hosted database production-ready.

## GitHub Actions with OIDC for AWS access

CI should not store long-lived AWS access keys. A future deployment role should trust only this repository and a protected GitHub environment, and should have narrowly scoped permissions. Do not enable cloud deployment until those trust conditions and an approval path are documented.

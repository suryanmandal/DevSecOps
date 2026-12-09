# Operations and cost controls

## Before provisioning

1. Use a dedicated learning AWS account or a tightly scoped sandbox account.
2. Configure a budget alert and review current regional pricing.
3. Confirm Terraform state storage and access controls before collaborating or running CI plans.
4. Review every Terraform plan; this repository does not apply infrastructure automatically.
5. Keep credentials out of shell history, files, and GitHub workflow logs.

The load balancer and running Fargate tasks incur ongoing charges. Stop the service or destroy the lab when it is not being demonstrated. Images left in ECR and log data can also incur storage charges.

## Deployment outline (future milestone)

1. Build and test the image locally.
2. Run CI and address all high/critical image findings and leaked-secret alerts.
3. Review `terraform plan` with the intended account and region.
4. Apply from a controlled environment after approval.
5. Publish an immutable image tag and roll out the ECS service.
6. Verify `/health`, `/ready`, service events, and target-group health.

## Teardown

When Terraform deployment is implemented, use its documented destroy workflow and inspect the plan before confirming. Verify that the load balancer, ECS service and cluster, ECR repository, log groups, and networking resources are removed. Preserve Terraform state until teardown is complete; state is required to track managed resources.

## Incident exercise to add

Practice deploying a deliberately unhealthy image, observe the target group and ECS events, roll back to the previous immutable image tag, and write down detection time, recovery time, and the evidence used to confirm recovery.

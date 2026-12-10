# Deploy the current ChargeOps demo to Render

This guide deploys the current Angular SSR frontend and ASP.NET Core API from the GitHub repository using a Render Blueprint. It does not create a database: the dashboard currently uses sample data, and the API only exposes health endpoints. PostgreSQL is not connected to the application yet.

This is a no-cost demo deployment, not a production service. Render's free web instances have limited CPU/RAM, sleep after idle time, and may restart. Review [Render's free instance limits](https://render.com/docs/free) before relying on the demo.

## What the Blueprint creates

| Render service | Purpose | Region | Plan |
| --- | --- | --- | --- |
| `chargeops-web` | Angular SSR application | Singapore | Free |
| `chargeops-api` | ASP.NET Core API health endpoints | Singapore | Free |

The services build from Dockerfiles in the repository. The API listens on port `10000`; Render checks `/api/v1/health/ready`. The frontend listens on the Render-provided `PORT`; Render checks `/overview`.

## Before you start

- Push the latest code to the repository's `main` branch.
- Sign in to Render with GitHub and grant it access to `suryanmandal/DevSecOps-Blueprint-`.
- Keep the workspace on the Hobby plan and select the Free plans defined in `render.yaml`.

## Deploy from the Render Dashboard

1. Open the [Render Dashboard](https://dashboard.render.com/).
2. Select **New** → **Blueprint**.
3. Connect the `suryanmandal/DevSecOps-Blueprint-` repository and select branch `main`.
4. Render detects `render.yaml` and shows the two services: `chargeops-web` and `chargeops-api`. Review that both use the Free plan in Singapore.
5. Apply the Blueprint. Render builds the Docker images and deploys each web service.
6. Open each service's **Events** and **Logs** tab. Wait for the deploy to report **Live** and for the API health check to pass.
7. Open the `chargeops-web` public URL and visit `/overview`, `/stations`, and `/incidents`.
8. Open the `chargeops-api` public URL and confirm `/api/v1/health/live` and `/api/v1/health/ready` return `{"status":"healthy"}` and `{"status":"ready"}`.

Each service gets its own `onrender.com` URL. The frontend currently does not call the API, so both can be checked independently.

## Updates after the first deploy

Render watches the configured `main` branch and redeploys the services after new commits. The two services may build separately. Check both deploy logs after a change, especially when editing either Dockerfile or the Angular SSR server.

## Free-tier behavior and data

- Free web services spin down after 15 minutes without inbound traffic and may take about a minute to wake on the next visit.
- Free web services use 0.1 CPU and 512 MB RAM; the platform can restart them. See [Render compute plans](https://render.com/docs/compute-plans).
- The workspace receives 750 Free instance hours per calendar month shared across Free services. If both services are kept active continuously, they can exceed the shared allowance; Render then suspends Free web services until the next month.
- The dashboard's sample data is bundled in the frontend. The API currently has no application data endpoints.
- Do not add Render Free Postgres for data you need to keep: Free Postgres expires after 30 days and has no backups. Once the API is wired to PostgreSQL, choose a persistent database plan or provider before creating it.
- No AWS resources or Render database are created by this Blueprint.

## Troubleshooting

- **Blueprint not detected:** confirm `render.yaml` is at the repository root and the branch is `main`.
- **Docker build fails:** open the service's deploy log. The frontend build runs `npm ci` and `npm run build`; the API build restores and publishes the .NET project.
- **API health check fails:** verify the API container is listening on port `10000` and the service has a successful Docker deploy.
- **First page load is slow:** a Free web service may be waking from idle. Wait for the start-up response, then reload once.

## Official Render references

- [Blueprint file reference](https://render.com/docs/blueprint-spec)
- [Docker deployment](https://render.com/docs/docker)
- [Health checks](https://render.com/docs/health-checks)
- [Free instance limits](https://render.com/docs/free)


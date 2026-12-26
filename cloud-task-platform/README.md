# Cloud Task Platform

A learning/portfolio project: React + FastAPI + PostgreSQL, containerized with Docker Compose and prepared for AWS deployment using Terraform, ECR, ECS Fargate, ALB and RDS.

## Architecture (planned AWS deployment)

- Public subnets: Application Load Balancer.
- Private application subnets: ECS Fargate tasks.
- Isolated private database subnets: RDS PostgreSQL.
- ECR: container image registry.
- CloudWatch: application logs.
- IAM: ECS task execution permissions.
(cloud-task-platform\photo\Screenshot 2026-12-26 185458.png)

## Run locally

Requirements: Docker Desktop with Docker Compose.

1. Copy `.env.example` to `.env`.
2. Change `POSTGRES_PASSWORD` and `SECRET_KEY` in `.env`.
3. From this directory run:

   ```bash
   docker compose up --build -d
   docker compose ps
   ```

4. Open http://localhost:8080
5. API docs: http://localhost:8080/docs
6. Health check: http://localhost:8080/health

Stop:

```bash
docker compose down
```

Remove local database data too (destructive):

```bash
docker compose down -v
```

## API endpoints

- `POST /api/auth/register` JSON: `{"email":"person@example.com","password":"at-least-8-chars"}`
- `POST /api/auth/login` JSON: same shape
- `GET /api/tasks` Bearer token required
- `POST /api/tasks` JSON: `{"title":"Learn AWS","description":"Build the infrastructure"}`
- `PATCH /api/tasks/{id}` JSON: `{"completed":true}`
- `DELETE /api/tasks/{id}`

## Important deployment notes

-  `terraform init`
-  `terraform plan`
-  `terraform apply`
- `terraform destroy` can delete resources and data. Back up anything important first.

## author

mahmoudabolkhair

# CloudOps Dashboard — API Documentation

Base URL: `/api`

All protected endpoints require a JWT access token:

`Authorization: Bearer <token>`

## Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/register` | Register a user | Public |
| POST | `/auth/login` | Login | Public |
| GET | `/auth/me` | Get current user | Protected |

## Projects

| Method | Endpoint | Description |
|---|---|---|
| GET | `/projects` | List user projects |
| POST | `/projects` | Create a project |

## AWS Infrastructure

| Method | Endpoint | Description |
|---|---|---|
| GET | `/aws/ec2/instances` | Retrieve EC2 instances |
| GET | `/aws/ec2/metrics` | Retrieve CloudWatch metrics |

## Deployment Tracking

| Method | Endpoint | Description |
|---|---|---|
| GET | `/deployments` | Get deployment records |
| POST | `/deployments` | Create a deployment record |
| PATCH | `/deployments/:id/status` | Update deployment status |

## Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend API health |

## Authentication and Errors

Protected endpoints require a valid JWT token.

Common HTTP status codes:

- `200` — Request successful
- `201` — Resource created
- `400` — Invalid request
- `401` — Authentication required or invalid
- `403` — Access forbidden
- `404` — Resource not found
- `500` — Internal server error

## Important Note

Deployment APIs manage tracking records only. They do not
execute CI/CD pipelines or deploy applications to AWS.

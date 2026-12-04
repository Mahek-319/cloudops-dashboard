# CloudOps Dashboard — Deployment Tracking

## Overview

The Deployment module maintains project-wise deployment records.

It supports tracking across three environments:

- Development
- Staging
- Production

## Deployment Status

| Status | Meaning |
|---|---|
| pending | Waiting to start |
| running | In progress |
| success | Completed successfully |
| failed | Deployment failed |
| cancelled | Deployment cancelled |

## Stored Information

Each deployment record can contain:

- Project ID
- Environment
- Deployment status
- Git commit SHA
- Start timestamp
- Finish timestamp
- Error message
- Record creation timestamp

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/deployments` | Retrieve deployment history |
| POST | `/api/deployments` | Create a tracking record |
| PATCH | `/api/deployments/:id/status` | Update status |

## Database

Deployment records are stored in the PostgreSQL `deployments` table.

Migration file:

`backend/migrations/001_create_deployments.sql`

## Current Scope

The module tracks deployment information only.

It does not currently execute:

- GitHub Actions workflows
- Automated CI/CD pipelines
- AWS application deployments

These capabilities may be considered for future development.

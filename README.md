# CloudOps Dashboard

A cloud infrastructure monitoring and management dashboard built using React, Node.js, Express, PostgreSQL, and AWS.

CloudOps Dashboard provides a centralized interface to manage project information, inspect AWS EC2 infrastructure, track deployment records, and monitor instance performance using Amazon CloudWatch.

## Features

### Authentication
- User registration and login
- JWT-based authentication
- Protected backend API routes

### Infrastructure
- AWS EC2 instance overview
- Instance status and region information
- AWS infrastructure data retrieval through the backend

### Deployment Tracking
- Project-wise deployment history
- Development, staging, and production environments
- Deployment status tracking
- Commit SHA and deployment timestamps
- Status tracking only; does not trigger an actual deployment pipeline

### Observability
- Amazon CloudWatch integration
- CPU utilization monitoring
- Network In and Network Out metrics
- Configurable time ranges
- Metric charts and summary cards

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite |
| Backend | Node.js, Express |
| Database | PostgreSQL |
| Authentication | JWT |
| Cloud Platform | AWS |
| Infrastructure Monitoring | Amazon CloudWatch |
| Compute | Amazon EC2 |
| AWS SDK | AWS SDK for JavaScript |
| Styling | CSS |

## Architecture Overview

The frontend communicates with the Express backend through REST APIs. The backend handles authentication, database operations, and AWS service requests.

AWS EC2 information and CloudWatch metrics are retrieved through the backend using AWS SDK and IAM permissions.

## Project Modules

1. Overview – Cloud workspace dashboard
2. Infrastructure – EC2 instance information
3. Deployment – Deployment record tracking
4. Observability – CloudWatch performance metrics

## AWS Configuration

- Default AWS Region: `ap-south-1`
- Compute Service: Amazon EC2
- Monitoring Service: Amazon CloudWatch
- IAM Role: `DevOpsProject-EC2-ReadOnlyRole`

## Project Structure

```text
cloudops-dashboard/
├── backend/
│   ├── migrations/
│   ├── routes/
│   ├── db.js
│   └── server.js
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Running Locally

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Configure the required environment variables before starting the application. Do not commit credentials, JWT secrets, database passwords, or AWS access keys.

## Project Objectives

- Understand AWS service integration with a Node.js backend.
- Build REST APIs using Express.
- Implement JWT-based authentication.
- Integrate PostgreSQL with a backend application.
- Retrieve EC2 information using AWS SDK.
- Monitor infrastructure metrics using CloudWatch.
- Build a modular React dashboard.

## Project Scope

CloudOps Dashboard is a learning and portfolio project demonstrating cloud integration, backend development, monitoring, and deployment tracking concepts.

The deployment module currently tracks deployment records; it does not execute automated deployments.

## Author

**Mahek Gupta**

Cloud and DevOps Engineering

## Security
- AWS IAM roles and least-privilege permissions
- Environment variables for application secrets
- Secure authentication and authorization 

## Architecture

```mermaid
flowchart TD
    U["User / Browser"]
    FE["React + Vite Frontend"]
    API["Node.js + Express Backend"]
    AUTH["JWT Authentication"]
    DB[("PostgreSQL Database")]
    SDK["AWS SDK"]
    IAM["IAM Role"]
    EC2["Amazon EC2"]
    CW["Amazon CloudWatch"]

    U --> FE
    FE --> API
    API --> AUTH
    API --> DB
    API --> SDK
    IAM --> SDK
    SDK <--> EC2
    SDK <--> CW
```
---

## Documentation

Detailed project documentation is available in the [`docs/`](docs/) directory.

| Documentation | Description |
|---|---|
| [Architecture](docs/ARCHITECTURE.md) | Application architecture and components |
| [Setup Guide](docs/SETUP.md) | Installation and local setup instructions |
| [API Reference](docs/API.md) | Backend REST API endpoints |
| [Database](docs/DATABASE.md) | PostgreSQL schema and relationships |
| [AWS Configuration](docs/AWS_CONFIGURATION.md) | AWS services, IAM and permissions |
| [Deployment Tracking](docs/DEPLOYMENTS.md) | Deployment records and status workflow |
| [Troubleshooting](docs/TROUBLESHOOTING.md) | Common issues and solutions |

For installation instructions, start with the [Setup Guide](docs/SETUP.md).

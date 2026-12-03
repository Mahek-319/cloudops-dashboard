# CloudOps Dashboard

An AWS-based 3-Tier Cloud Operations Dashboard with DevOps automation, GitOps, and Observability.

## Project Overview

CloudOps Dashboard provides a centralized interface to monitor AWS infrastructure, application deployments, service health, logs, alerts, and cloud costs.

## Technology Stack

- Frontend: React.js
- Backend: Node.js and Express.js
- Database: PostgreSQL
- Infrastructure as Code: Terraform
- Containerization: Docker
- Cloud: AWS
- CI/CD: GitHub Actions
- Orchestration: Kubernetes
- GitOps: Argo CD
- Monitoring: Prometheus, Grafana, CloudWatch

## AWS Region

ap-south-1 (Mumbai)

## Project Status

Currently under development.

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

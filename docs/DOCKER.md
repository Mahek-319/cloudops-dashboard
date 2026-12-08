# 🐳 Docker Documentation

<div align="center">

![CloudOps Dashboard Banner](../docker/cloudops-banner.gif.gif)

**CloudOps Dashboard — Docker Resources**

</div>

## Overview

CloudOps Dashboard uses Docker to containerize its backend and frontend applications.

Docker Compose manages both containers and their network communication.

## Implementation Status

| Component | Status |
|---|---|
| Backend Dockerfile | Completed |
| Frontend Dockerfile | Completed |
| Docker Compose | Completed |
| Container networking | Completed |
| Environment configuration | Configured |
| Nginx reverse proxy | Configured |
| Health check | Verified |
| Docker Hub images | Published |
| EC2 container deployment | Verified |

## Architecture

- Backend: Node.js and Express container
- Frontend: React application served through Nginx
- Reverse proxy: Nginx forwards `/api/` requests to the backend
- Database: Existing PostgreSQL database hosted on EC2
- Networking: Separate frontend and backend Docker networks
- Image registry: Docker Hub

## Docker Images

Docker Hub repository:

https://hub.docker.com/r/mahek19/cloudops-dashboard

| Service | Image |
|---|---|
| Backend | `mahek19/cloudops-dashboard:backend` |
| Frontend | `mahek19/cloudops-dashboard:frontend` |

## Directory Structure

```text
cloudops-dashboard/
├── backend/
│   ├── Dockerfile
│   └── .dockerignore
├── frontend/
│   ├── Dockerfile
│   ├── .dockerignore
│   └── nginx.conf
├── docker/
│   ├── README.md
│   └── cloudops-banner.gif.gif
├── docs/
│   └── DOCKER.md
└── compose.yaml

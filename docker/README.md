
![CloudOps Dashboard Banner](https://raw.githubusercontent.com/Mahek-319/cloudops-dashboard/main/docker/cloudops-banner.gif.gif)

# CloudOps Dashboard — Docker Resources

Docker containerization and deployment resources for the CloudOps Dashboard project.

## Docker Architecture

The application uses two Docker containers:

- **Frontend:** React application served through Nginx.
- **Backend:** Node.js and Express API.
- **Reverse Proxy:** Nginx forwards `/api/` requests to the backend.
- **Database:** PostgreSQL running on the host machine.

## Docker Implementation Status

| Component | Status |
|---|---|
| Backend Dockerfile | Completed |
| Frontend Dockerfile | Completed |
| Docker Compose | Completed |
| Container networking | Configured |
| Environment configuration | Configured |
| Nginx reverse proxy | Configured |
| Docker Hub images | Published |
| EC2 container deployment | Verified |
| API health check | Verified |

## Docker Hub Images

Repository: https://hub.docker.com/r/mahek19/cloudops-dashboard

| Service | Image |
|---|---|
| Backend | `mahek19/cloudops-dashboard:backend` |
| Frontend | `mahek19/cloudops-dashboard:frontend` |

## Prerequisites

- Docker Engine
- Docker Compose plugin
- PostgreSQL database
- Valid backend environment configuration

## Quick Start

Run the following commands from the project root directory.

### 1. Configure environment

```bash
cp -n backend/.env.example backend/.env
```

Configure the required database credentials and JWT secret in `backend/.env`.

Do not commit `.env` or publish its secret values.

### 2. Pull Docker images

```bash
sudo docker compose pull
```

### 3. Start containers

```bash
sudo docker compose up -d
```

### 4. Verify containers

```bash
sudo docker compose ps
```

### 5. Check application health

```bash
curl http://localhost/api/health
```

### 6. View logs

```bash
sudo docker compose logs -f
```

### 7. Stop containers

```bash
sudo docker compose down
```

## Environment Variables

The backend environment configuration uses:

| Variable | Description |
|---|---|
| `PORT` | Backend application port |
| `FRONTEND_URL` | Frontend origin |
| `DB_HOST` | PostgreSQL host |
| `DB_PORT` | PostgreSQL port |
| `DB_NAME` | Database name |
| `DB_USER` | Database username |
| `DB_PASSWORD` | Database password |
| `JWT_SECRET` | JWT signing secret |

Docker Compose configures the backend to connect to the host PostgreSQL service through `host.docker.internal`.

## Documentation

Detailed project documentation:

- [Docker Documentation](../docs/DOCKER.md)
- [Architecture](../docs/ARCHITECTURE.md)
- [API Documentation](../docs/API.md)
- [AWS Configuration](../docs/AWS_CONFIGURATION.md)
- [Database Documentation](../docs/DATABASE.md)
- [Project Setup](../docs/SETUP.md)

## Source Code

GitHub Repository: https://github.com/Mahek-319/cloudops-dashboard

---
**CloudOps Dashboard** — Build. Observe. Improve.
:wq

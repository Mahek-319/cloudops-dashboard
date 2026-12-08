<div align="center">

![CloudOps Dashboard Banner](cloudops-banner.gif.gif)

# CloudOps Dashboard — Docker Resources

Containerization resources and Docker implementation details.

</div>

## 📁 Contents

| File | Description |
|---|---|
| `cloudops-banner.gif.gif` | CloudOps Dashboard project banner |
| `../docs/DOCKER.md` | Docker architecture, configuration and usage documentation |

## 🐳 Docker Implementation Status

<badge>Implemented</badge>

| Component | Status |
|---|---|
| Backend Dockerfile | Completed |
| Frontend Dockerfile | Completed |
| Docker Compose | Completed |
| Container networking | Configured |
| Environment configuration | Configured |
| Nginx reverse proxy | Configured |
| Docker Hub images | Published |
| EC2 deployment | Verified |
| API health check | Verified |

## 🐳 Docker Hub Images

Repository: https://hub.docker.com/r/mahek19/cloudops-dashboard

- Backend: `mahek19/cloudops-dashboard:backend`
- Frontend: `mahek19/cloudops-dashboard:frontend`

## 🚀 Quick Start

Configure the backend environment:

```bash
cp backend/.env.example backend/.env


```

Edit `backend/.env` with valid database credentials and a secure JWT secret before starting the application.

Pull images and start containers:

```bash
sudo docker compose pull
sudo docker compose up -d
```

Check running containers:

```bash
sudo docker compose ps
```

View application logs:

```bash
sudo docker compose logs -f
```

Stop containers:

```bash
sudo docker compose down
```

## 📚 Documentation

See [Docker Documentation](../docs/DOCKER.md) for architecture, networking, environment configuration, health checks and additional commands.

---

**CloudOps Dashboard** — Build. Observe. Improve.

<!--
  CloudOps Dashboard
  Documentation reflects the code currently present on the main branch.
-->

<h1 align="center">☁️ CloudOps Dashboard</h1>

<h3 align="center">Your AWS infrastructure. One clear view.</h3>

<p align="center">
  Manage project settings and view AWS EC2 infrastructure<br>
  through one authenticated cloud workspace.
</p>

<table align="center">
  <tr>
    <td align="center"><img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19"></td>
    <td align="center"><img src="https://img.shields.io/badge/Node.js-22-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js 22"></td>
  </tr>
  <tr>
    <td align="center"><img src="https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white" alt="Express 5"></td>
    <td align="center"><img src="https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL"></td>
  </tr>
  <tr>
    <td align="center" colspan="2"><img src="https://img.shields.io/badge/AWS-EC2%20Integration-FF9900?style=flat-square&logo=amazonaws&logoColor=white" alt="AWS EC2 integration"></td>
  </tr>
</table>

<p align="center">
  <a href="#-features">✨ Features</a> ·
  <a href="#-architecture">🏗️ Architecture</a> ·
  <a href="#-getting-started">🚀 Setup</a> ·
  <a href="#-security">🔐 Security</a> ·
  <a href="#️-roadmap">🗺️ Roadmap</a>
</p>

---

## 📌 Overview

**CloudOps Dashboard** is a learning and portfolio project that brings project configuration and AWS EC2 visibility into one web interface.

Users can create an account, configure a cloud workspace, save project details, and retrieve EC2 instance information from supported AWS regions. The React frontend communicates with a Node.js/Express API, which handles authentication, PostgreSQL operations, and AWS requests.

> 🎯 **Project focus:** Full-stack development, AWS SDK integration, secure API design, and cloud infrastructure visibility.

## ✨ Features

| Module | What it does | Current state |
|---|---|---|
| 🔑 Authentication | Register, sign in, JWT-based sessions, protected API routes | Implemented |
| 🗂️ Project Workspace | Create and view one project per account, including AWS region and GitHub repository URL | Implemented |
| ☁️ AWS Infrastructure | Retrieve EC2 instances and display instance ID, type, state, IP addresses, and Availability Zone | Implemented |
| 🧭 Overview | Display workspace details and available dashboard modules | Implemented |
| 🚀 Deployment | Navigation and placeholder screen for future deployment functionality | Planned |
| 📈 Observability | Navigation and placeholder screen; live metrics are not connected yet | Planned |

### ☁️ EC2 regions supported

- Asia Pacific (Mumbai) — `ap-south-1`
- Asia Pacific (Hyderabad) — `ap-south-2`
- US East (N. Virginia) — `us-east-1`
- US West (Oregon) — `us-west-2`
- Europe (Ireland) — `eu-west-1`

## 🖥️ Interface Preview

A real dashboard GIF and screenshots will be added after capturing the current running application. This keeps the repository preview authentic and avoids using mock product visuals.

## 🏗️ Architecture

The browser sends requests to the Express API. The API validates requests, authenticates users, reads and writes workspace data in PostgreSQL, and uses the AWS SDK to retrieve EC2 information.

```mermaid
flowchart TD
    U["👤 User / Browser"] --> FE["⚛️ React + Vite Frontend"]
    FE -->|"REST API /api"| API["🟢 Node.js + Express"]
    API --> AUTH["🔐 JWT Authentication"]
    API --> DB[("🐘 PostgreSQL")]
    API --> SDK["☁️ AWS SDK for JavaScript"]
    IAM["🛡️ AWS IAM Permissions"] --> SDK
    SDK --> EC2["🖥️ Amazon EC2"]
    EC2 --> SDK
    SDK --> API
    API --> FE
```

## 🧰 Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite |
| UI / Icons | CSS, Lucide React |
| Backend | Node.js, Express 5 |
| Database | PostgreSQL, node-postgres (`pg`) |
| Authentication | JSON Web Token (`jsonwebtoken`), bcryptjs |
| Validation | Zod |
| Security middleware | Helmet, CORS, express-rate-limit |
| Cloud integration | AWS SDK for JavaScript — EC2 client |
| Development | Git, npm, ESLint |

## 📂 Project Structure

```text
cloudops-dashboard/
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── projects.js
│   │   └── aws.js
│   ├── db.js
│   ├── schema.sql
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── CreateProject.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## ⚙️ Getting Started

### 📋 Prerequisites

Install the following before running the project:

- Node.js and npm
- PostgreSQL
- Git
- An AWS account with permission to describe EC2 instances

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Mahek-319/cloudops-dashboard.git
cd cloudops-dashboard
```

### 2️⃣ Configure PostgreSQL

Create a database named `cloudops_db`, then apply the schema:

```sql
CREATE DATABASE cloudops_db;
```

Run the schema from the repository root:

```bash
psql -U postgres -d cloudops_db -f backend/schema.sql
```

If your PostgreSQL username is not `postgres`, replace it with your own database user.

### 3️⃣ Configure backend environment

Create a file named `.env` inside the `backend/` directory:

```env
PORT=5000
FRONTEND_URL=http://localhost:5173

DB_HOST=localhost
DB_PORT=5432
DB_NAME=cloudops_db
DB_USER=postgres
DB_PASSWORD=replace_with_your_database_password

JWT_SECRET=replace_with_a_long_random_secret
```

Use your own database values. Keep this file private and never commit real credentials.

### 4️⃣ Install and start the backend

Open a terminal in the repository root:

```bash
cd backend
npm install
npm run dev
```

The API listens on `http://127.0.0.1:5000`.

Health check:

```bash
curl http://127.0.0.1:5000/api/health
```

### 5️⃣ Install and start the frontend

Open a second terminal in the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. The Vite development server proxies `/api` requests to the backend.

## 🔌 API Overview

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | `/api/health` | API health check | Public |
| POST | `/api/auth/register` | Create an account | Public |
| POST | `/api/auth/login` | Sign in | Public |
| GET | `/api/auth/me` | Get current user profile | JWT required |
| GET | `/api/projects` | Get the signed-in user's project | JWT required |
| POST | `/api/projects` | Create a project | JWT required |
| GET | `/api/aws/ec2/instances?region=ap-south-1` | List EC2 instances in a supported region | JWT required |

For protected endpoints, send the access token in the request header:

```http
Authorization: Bearer <your_jwt_token>
```

## 🛡️ Security

The current codebase includes several application security measures:

- 🔐 JWT authentication for protected API routes
- 🔒 Password hashing with bcryptjs
- 🧱 Helmet security headers
- 🚦 API rate limiting
- 🧪 Request validation with Zod
- 🌐 Configurable frontend CORS origin
- 🔑 Environment-based database credentials and JWT secret
- ☁️ AWS SDK credential resolution through the AWS credential provider chain

**AWS permissions:** Grant only the permissions required by the application, including read access to describe EC2 instances in the regions you intend to use. When running on EC2, prefer an appropriately scoped instance role over storing long-lived AWS keys in the application.

## 🧪 Available Scripts

### Backend

| Command | Description |
|---|---|
| `npm run dev` | Start API with Node watch mode |
| `npm start` | Start API |

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server |
| `npm run build` | Create production frontend build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## 🗺️ Roadmap

The following items are future work, not claims of completed functionality:

- [ ] Complete deployment management and deployment history
- [ ] Integrate live CloudWatch metrics and observability charts
- [ ] Add Dockerfiles and Docker Compose for repeatable local setup
- [ ] Add automated CI checks with GitHub Actions
- [ ] Expand automated tests and API documentation
- [ ] Capture and add real application screenshots and a demo GIF

## ⚠️ Current Scope & Limitations

- This is a **learning and portfolio project**, not a production-certified cloud management platform.
- The current AWS integration retrieves EC2 instance information; it does not modify or control EC2 instances.
- Deployment and Observability are currently placeholder dashboard sections.
- Automated deployment, CI/CD execution, live CloudWatch metrics, Docker orchestration, and Terraform provisioning are not implemented in the current repository version.
- Configure AWS permissions and PostgreSQL connectivity for your own environment before running the application.

## 🤝 Contributing

Suggestions and improvements are welcome. For substantial changes, open an issue first to discuss what you would like to improve.

## 👩‍💻 Author

**Mahek Gupta**  
Cloud & DevOps Engineering

---

<div align="center">

### ☁️ Build. Observe. Improve.

*CloudOps Dashboard — bringing cloud workspace visibility into one place.*

</div>

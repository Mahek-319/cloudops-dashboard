
# CloudOps Dashboard — Setup Guide

## Prerequisites

- Node.js and npm
- PostgreSQL
- AWS account with appropriate IAM permissions
- Git

## 1. Clone Repository

```bash
git clone git@github.com:Mahek-319/cloudops-dashboard.git
cd cloudops-dashboard
```

## 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory.

Required environment variables:

```env
PORT=5000
FRONTEND_URL=http://localhost:5173

DB_HOST=localhost
DB_PORT=5432
DB_NAME=cloudops_db
DB_USER=your_database_user
DB_PASSWORD=your_database_password

JWT_SECRET=your_long_random_secret
```

Replace example values with your actual configuration.

## 3. Database Setup

Create the database:

```sql
CREATE DATABASE cloudops_db;
```

Apply the base schema:

```bash
psql -U your_database_user -d cloudops_db -f schema.sql
```

Apply the deployment migration:

```bash
psql -U your_database_user -d cloudops_db -f migrations/001_create_deployments.sql
```

## 4. Start Backend

From the backend directory:

```bash
npm run dev
```

Health endpoint:

`http://localhost:5000/api/health`

## 5. Frontend Setup

Open another terminal:

```bash
cd cloudops-dashboard/frontend
npm install
npm run dev
```

Vite normally serves the frontend at:

`http://localhost:5173`

## 6. AWS Configuration

Configure an IAM role or AWS credentials with the required EC2 and CloudWatch permissions.

Default AWS region:

`ap-south-1`

## Security Notes

- Never commit `.env` files.
- Never expose database passwords or JWT secrets.
- Prefer IAM roles for EC2 workloads.
- Use least-privilege AWS permissions.

## Important

Deployment tracking currently stores deployment records only. It does not execute an automated CI/CD pipeline.

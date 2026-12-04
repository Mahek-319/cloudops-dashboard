# CloudOps Dashboard — Database Documentation

## Database

CloudOps Dashboard uses PostgreSQL for persistent data storage.

## Tables

### 1. users

Stores registered user information.

| Column | Description |
|---|---|
| id | Unique user ID |
| full_name | User's full name |
| email | Unique email address |
| password_hash | Hashed password |
| role | admin or viewer |
| created_at | Account creation time |
| updated_at | Last update time |

### 2. projects

Stores projects created by users.

| Column | Description |
|---|---|
| id | Unique project ID |
| user_id | Reference to users |
| name | Project name |
| description | Project description |
| aws_region | AWS region |
| github_repo_url | GitHub repository URL |
| created_at | Creation time |
| updated_at | Last update time |

### 3. deployments

Stores deployment tracking records.

| Column | Description |
|---|---|
| id | Unique deployment ID |
| project_id | Reference to projects |
| environment | development, staging, production |
| status | pending, running, success, failed, cancelled |
| commit_sha | Git commit reference |
| started_at | Start timestamp |
| finished_at | Completion timestamp |
| error_message | Error details |
| created_at | Record creation time |

## Relationships

- One user can own multiple projects.
- Each project belongs to one user.
- One project can have multiple deployment records.
- Deleting a user cascades to their projects.
- Deleting a project cascades to its deployment records.

## Schema Files

- `backend/schema.sql` — users and projects tables.
- `backend/migrations/001_create_deployments.sql` — deployments table.

## Security

- Passwords are stored as hashes, not plain text.
- Database credentials are configured through environment variables.
- Foreign keys maintain relationships between records.

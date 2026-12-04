# CloudOps Dashboard — Troubleshooting

## Backend Issues

### Backend server not starting
- Check Node.js and npm installation.
- Run `npm install` inside the backend directory.
- Verify backend environment variables.
- Check whether the configured port is already in use.

### Database connection failed
- Confirm PostgreSQL is running.
- Verify DB_HOST, DB_PORT, DB_NAME, DB_USER, and DB_PASSWORD.
- Confirm the database exists.
- Check database network access and permissions.

## Frontend Issues

### Frontend page not loading
- Run `npm install` inside the frontend directory.
- Check the Vite terminal for errors.
- Verify the frontend API configuration.
- Check browser developer console errors.

### API requests failing
- Confirm the backend is running.
- Check the API URL and CORS configuration.
- Verify that protected requests include a valid JWT token.

## AWS Issues

### EC2 information not loading
- Verify AWS region selection.
- Check the attached IAM role.
- Confirm required EC2 permissions.
- Review backend logs for AWS SDK errors.

### CloudWatch metrics unavailable
- Verify CloudWatch permissions.
- Check the selected instance and time range.
- Confirm that metrics are available for the selected resource.

## Deployment Tracking Issues

- Confirm that the user is authenticated.
- Verify that the selected project exists.
- Check the deployment API response.
- Review backend logs for database errors.

## Security Reminders

- Never commit `.env` files.
- Never expose JWT secrets or database passwords.
- Avoid hardcoding AWS access keys.
- Use least-privilege IAM permissions.

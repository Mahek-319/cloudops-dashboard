# CloudOps Dashboard — AWS Configuration

## AWS Services

The application integrates with:

- Amazon EC2 — instance information
- Amazon CloudWatch — infrastructure performance metrics
- AWS IAM — permission management

## Default Region

`ap-south-1` (Asia Pacific — Mumbai)

The application also supports region selection through its dashboard.

## IAM Configuration

The EC2 instance uses the IAM role:

`DevOpsProject-EC2-ReadOnlyRole`

The role should provide only the permissions required by the application.

## Required Permissions

The backend requires appropriate permissions for:

### Amazon EC2
- DescribeInstances

### Amazon CloudWatch
- GetMetricStatistics
- GetMetricData

Verify the exact permissions against the AWS SDK operations used by the application before attaching a policy.

## Authentication

Prefer an attached IAM role for EC2 workloads.

Avoid hardcoding AWS access keys or secrets in source code.

## Security Recommendations

- Follow the principle of least privilege.
- Keep AWS credentials outside Git.
- Review IAM permissions regularly.
- Monitor AWS usage and costs.

## Important

This documentation describes the AWS integration used by CloudOps Dashboard.
It does not claim that Terraform automatically provisions the infrastructure.

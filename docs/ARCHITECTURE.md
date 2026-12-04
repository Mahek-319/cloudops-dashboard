# CloudOps Dashboard — Architecture

## Overview

CloudOps Dashboard is a learning and portfolio project for managing
project information, viewing AWS EC2 infrastructure, tracking deployment
records, and monitoring CloudWatch metrics.

## High-Level Architecture

```mermaid
flowchart TD
    U[User / Browser]
    FE[React + Vite Frontend]
    API[Node.js + Express API]
    AUTH[JWT Authentication]
    DB[(PostgreSQL)]
    SDK[AWS SDK]
    IAM[IAM Role]
    EC2[Amazon EC2]
    CW[Amazon CloudWatch]

    U --> FE
    FE --> API
    API --> AUTH
    API --> DB
    API --> SDK
    IAM --> SDK
    SDK --> EC2
    SDK --> CW

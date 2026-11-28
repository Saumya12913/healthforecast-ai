# HealthForecast AI – Cloud Deployment & DevOps Guide

This guide covers deployment procedures for Docker Compose, AWS Cloud, and Microsoft Azure.

---

## 1. Local Deployment with Docker Compose

### 1.1 Prerequisites
- Docker Engine v20+
- Docker Compose v2+

### 1.2 Running the Application
From the repository root:
```bash
docker compose up --build -d
```

### 1.3 Verifying Service Health
```bash
docker compose ps
```
Services started:
- `healthforecast_mongodb`: Running on port `27017`
- `healthforecast_backend`: Running on port `5000`
- `healthforecast_frontend`: Running on port `80` (and `5173`)

Access the web UI at `http://localhost:80` or `http://localhost:5173`.

---

## 2. AWS Cloud Deployment (ECS Fargate + DocumentDB)

```mermaid
flowchart LR
    Route53["AWS Route 53 (DNS)"] --> CloudFront["Amazon CloudFront (CDN)"]
    CloudFront --> S3["Amazon S3 (React Static Assets)"]
    CloudFront --> ALB["Application Load Balancer"]
    ALB --> ECS["AWS ECS Fargate (Node.js Backend Container)"]
    ECS --> DocDB["Amazon DocumentDB (MongoDB Compatible)"]
    ECS --> CloudWatch["Amazon CloudWatch (Logs & Metrics)"]
```

### 2.1 Step-by-Step AWS Setup
1. **Database**: Provision an **Amazon DocumentDB (with MongoDB compatibility)** cluster inside a private VPC subnet.
2. **Backend**:
   - Push `backend-node/Dockerfile` to **Amazon Elastic Container Registry (ECR)**:
     ```bash
     aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account_id>.dkr.ecr.us-east-1.amazonaws.com
     docker build -t healthforecast-backend ./backend-node
     docker tag healthforecast-backend:latest <account_id>.dkr.ecr.us-east-1.amazonaws.com/healthforecast-backend:latest
     docker push <account_id>.dkr.ecr.us-east-1.amazonaws.com/healthforecast-backend:latest
     ```
   - Deploy as an **ECS Fargate Task** with environment variable `MONGODB_URI` pointing to the DocumentDB cluster endpoint.
3. **Frontend**:
   - Build frontend assets (`npm run build`).
   - Sync `frontend/dist` to an **Amazon S3** bucket configured for static web hosting.
   - Configure **Amazon CloudFront** distribution with an origin path routing `/api/*` to the ECS Application Load Balancer.

---

## 3. Microsoft Azure Deployment (Container Apps + Cosmos DB)

```mermaid
flowchart LR
    FrontDoor["Azure Front Door"] --> StaticWeb["Azure Static Web Apps (React)"]
    FrontDoor --> ContainerApp["Azure Container Apps (Node.js API)"]
    ContainerApp --> CosmosDB["Azure Cosmos DB for MongoDB"]
    ContainerApp --> LogAnalytics["Azure Log Analytics"]
```

### 3.1 Step-by-Step Azure Setup
1. **Database**: Create an **Azure Cosmos DB** account with the **MongoDB API** option enabled. Copy the primary connection string.
2. **Backend**:
   - Push container image to **Azure Container Registry (ACR)**.
   - Deploy to **Azure Container Apps**:
     ```bash
     az containerapp create \
       --name healthforecast-api \
       --resource-group HealthForecastRG \
       --environment HealthForecastEnv \
       --image <acr_name>.azurecr.io/healthforecast-backend:latest \
       --target-port 5000 \
       --ingress external \
       --env-vars MONGODB_URI="<cosmos_db_connection_string>" JWT_SECRET="<secret>"
     ```
3. **Frontend**:
   - Deploy `frontend` directly to **Azure Static Web Apps** with GitHub Actions continuous integration.

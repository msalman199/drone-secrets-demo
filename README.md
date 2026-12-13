# 🚀 Gitea + Drone CI – Self-Hosted CI/CD Pipeline

![Gitea](https://img.shields.io/badge/Gitea-Source%20Control-609926?style=for-the-badge&logo=gitea&logoColor=white)
![Drone CI](https://img.shields.io/badge/Drone-CI%2FCD-212121?style=for-the-badge&logo=drone&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Containerization-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-Administration-FCC624?style=for-the-badge&logo=linux&logoColor=black)
![CI/CD](https://img.shields.io/badge/CI%2FCD-Automation-FF6F00?style=for-the-badge&logo=githubactions&logoColor=white)
![OAuth](https://img.shields.io/badge/OAuth-Secure%20Authentication-7B42BC?style=for-the-badge)

## 📌 Project Overview

This project demonstrates how to build a complete self-hosted CI/CD environment using **Gitea, Drone CI, and Docker**.

Gitea provides source code management, while Drone CI automates pipeline execution through a Docker runner. Both platforms are integrated using a real OAuth application to establish secure authentication and repository access.

The lab demonstrates how a Git push can trigger a webhook, activate a Drone pipeline, inject repository-scoped secrets securely, and execute automated build validation.

## 🎯 Learning Objectives

By completing this lab, you will learn how to:

- 🗂️ Install and configure Gitea as a self-hosted Git server.
- ⚙️ Deploy Drone CI as a continuous integration orchestrator.
- 🐳 Configure a Docker runner to execute CI/CD pipelines.
- 🔐 Integrate Gitea and Drone using OAuth authentication.
- 📦 Push application source code and pipeline definitions to Gitea.
- 🔑 Create repository-scoped secrets using the Drone CLI.
- 🔄 Configure Git webhooks to trigger automated builds.
- 🧪 Validate secure secret injection without exposing sensitive values.
- 🛠️ Troubleshoot common self-hosted CI/CD integration issues.

## 🏗️ Architecture

```text
              Developer
                  |
                  | Git Push
                  v
          +----------------+
          |     Gitea      |
          | Source Control |
          +----------------+
                  |
                  | Webhook
                  v
          +----------------+
          |    Drone CI    |
          | CI Orchestrator|
          +----------------+
                  |
                  | Pipeline Execution
                  v
          +----------------+
          |  Docker Runner |
          | Build Executor |
          +----------------+
                  |
          +-------+--------+
          |                |
          v                v
    Application       Repository
      Testing           Secrets
          |                |
          +-------+--------+
                  |
                  v
          Successful Build
```

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Gitea | Self-hosted Git repository management |
| Drone CI | Continuous integration and pipeline orchestration |
| Docker | Containerization and pipeline execution |
| Docker Runner | Executes Drone pipeline steps |
| OAuth | Secure authentication between Gitea and Drone |
| Drone CLI | Repository and build management |
| Git | Source code version control |
| Webhooks | Automatic build triggering |
| YAML | CI/CD pipeline configuration |
| Linux | Host operating environment |

## ⚙️ Lab Implementation

### 1. 🐳 Deploy Gitea and Drone CI

- Installed Docker and configured the container environment.
- Deployed Gitea as the source control server.
- Deployed Drone CI as the CI orchestration platform.
- Configured a Docker runner to execute pipeline workloads.
- Connected the services through the appropriate network and configuration settings.

### 2. 🔐 Configure OAuth Integration

- Created a real OAuth application in Gitea.
- Configured the OAuth client credentials in Drone.
- Connected Drone to the Gitea authentication service.
- Verified authentication and repository access.
- Diagnosed OAuth configuration issues during integration.

### 3. 📦 Create and Push the Application Repository

- Created an application project.
- Added the application source code.
- Created the `.drone.yml` pipeline configuration.
- Initialized the Git repository.
- Committed and pushed the project to Gitea.

### 4. 🔄 Activate the Repository in Drone

- Accessed the Drone web interface.
- Authenticated through the configured OAuth integration.
- Located the application repository.
- Activated the repository for CI/CD execution.
- Verified webhook integration between Gitea and Drone.

### 5. 🔑 Configure Repository-Scoped Secrets

Used the Drone CLI to create repository-specific secrets.

Secrets allow pipeline steps to access sensitive configuration without hardcoding credentials into application files or pipeline definitions.

Example commands:

```bash
# Authenticate the Drone CLI
drone login

# Add a repository-scoped secret
drone secret add \
  --repository OWNER/REPOSITORY \
  --name APP_SECRET \
  --data "your-secret-value"

# List repository secrets
drone secret ls OWNER/REPOSITORY
```

**Security Note:** Replace the example repository and secret values with your actual configuration. Never commit credentials or display secret values in build logs.

### 6. 📝 Configure the Drone Pipeline

The `.drone.yml` file defines the automated pipeline executed by Drone.

Example structure:

```yaml
kind: pipeline
type: docker
name: default

steps:
  - name: application-test
    image: node:20
    commands:
      - npm install
      - npm test

  - name: validate-secret
    image: alpine
    environment:
      APP_SECRET:
        from_secret: APP_SECRET
    commands:
      - |
        if [ -z "$APP_SECRET" ]; then
          echo "Secret injection failed"
          exit 1
        fi
        echo "Secret injection successful"
```

This example demonstrates application testing and secure secret validation. Adapt the commands and image versions to match your application.

### 7. 🚀 Trigger and Validate CI/CD Builds

- Pushed the pipeline configuration to Gitea.
- Triggered builds through Git push events and webhooks.
- Verified that Drone received and executed the pipeline.
- Confirmed repository-scoped secrets were injected successfully.
- Checked build status and execution logs.

Useful Drone CLI commands:

```bash
# List repository builds
drone build ls OWNER/REPOSITORY

# Display build logs
drone build logs OWNER/REPOSITORY BUILD_NUMBER

# Display repository information
drone repo info OWNER/REPOSITORY
```

Successful execution confirms that the source control, webhook, CI orchestration, Docker runner, and secret-injection workflow are connected.

## 🔍 Troubleshooting

| Issue | Possible Cause | Troubleshooting |
|---|---|---|
| OAuth authentication failure | Incorrect OAuth credentials or callback URL | Verify OAuth client configuration and redirect URL |
| Drone cannot connect to Gitea | Incorrect service URL or network configuration | Check container networking and service connectivity |
| Runner unavailable | Runner stopped or unable to reach Drone | Check runner status, logs, and connection settings |
| Missing repository secrets | Incorrect secret name or repository scope | Verify secret configuration using Drone CLI |
| Port conflict | Another service is using the required port | Identify the conflicting process and adjust port mappings |
| Permission denied | Incorrect repository or container permissions | Review user permissions and access configuration |
| Pipeline not triggered | Webhook or repository activation issue | Verify webhook delivery and repository activation |

## 🔐 Security Best Practices

- Store sensitive credentials in Drone repository-scoped secrets.
- Never hardcode passwords, API tokens, or cloud credentials.
- Avoid printing environment variables containing sensitive information.
- Use OAuth authentication instead of manually sharing credentials.
- Apply least-privilege access to repositories and CI services.
- Keep Docker images and CI components updated.
- Restrict access to the Drone dashboard and host environment.
- Review build logs to ensure sensitive information is not exposed.

## 📊 End-to-End Validation

The lab successfully demonstrated the following workflow:

```text
Git Push
   |
   v
Gitea Repository
   |
   v
Webhook Trigger
   |
   v
Drone CI
   |
   v
Docker Runner
   |
   v
Application Pipeline
   |
   v
Repository Secret Injection
   |
   v
Build Execution and Validation
   |
   v
Successful CI/CD Workflow
```

A validation script was also used to confirm that the complete workflow operates successfully, from a Git push through webhook delivery to secure pipeline execution.

## 🚀 Future Improvements

The environment can be extended with additional production-oriented capabilities:

- ☁️ Integrate AWS services for automated cloud deployments.
- 🌐 Configure deployment workflows for Kubernetes environments.
- 🔄 Introduce separate development, staging, and production branches.
- 🔐 Integrate centralized secret management.
- 📢 Add Slack notifications for pipeline results.
- ♻️ Implement automated rollback strategies.
- 📈 Integrate monitoring and logging for CI/CD infrastructure.
- 🛡️ Add container vulnerability scanning and security checks.

## 🎓 Skills Gained

Through this practical lab, I strengthened my knowledge of:

- Self-hosted CI/CD infrastructure.
- Gitea repository administration.
- Drone CI configuration and pipeline automation.
- Docker container and runner management.
- OAuth authentication and integration.
- Git webhook configuration.
- Secure repository-scoped secret management.
- YAML-based pipeline development.
- CI/CD troubleshooting and validation.
- Linux-based DevOps infrastructure management.

## 🏆 Conclusion

In this lab, I successfully built a complete, working self-hosted CI/CD environment from scratch using Gitea, Drone CI, and a Docker runner.

I configured a real OAuth application to establish secure authentication between Gitea and Drone, pushed an application and pipeline definition to the Gitea repository, activated the repository in Drone, and created repository-scoped secrets using the Drone CLI.

I also triggered automated builds and verified that sensitive secrets were injected successfully without exposing their values in build logs.

Throughout this practical implementation, I gained hands-on experience troubleshooting common integration challenges, including OAuth misconfiguration, missing secrets, port conflicts, and permission issues.

Most importantly, I established and validated an end-to-end automation workflow in which a Git push triggers a webhook and executes a secure, secret-aware CI/CD pipeline.

**This project strengthened my practical understanding of self-hosted CI/CD architecture, secure automation, Docker-based execution, and DevOps infrastructure management.**

---

⭐ **If you find this project useful, feel free to explore the repository and share your feedback!**

**#DevOps #CICD #DroneCI #Gitea #Docker #Linux #Automation #OAuth #Git #CloudDevOps**

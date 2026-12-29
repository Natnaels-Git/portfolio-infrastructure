# PR-02 | Automated Cloud Portfolio Infrastructure

![AWS](https://img.shields.io/badge/AWS-Cloud-FF9900)
![AWS CDK](https://img.shields.io/badge/AWS-CDK-FF9900)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6)
![GitHub Actions](https://img.shields.io/badge/GitHub-Actions-2088FF)
![Infrastructure as Code](https://img.shields.io/badge/Infrastructure-as%20Code-green)

## Project Overview

This project demonstrates the design, provisioning, and automated
deployment of a professional cloud engineering portfolio website
using AWS Amplify, AWS CDK, TypeScript, and GitHub Actions.

The project implements a dual CI/CD architecture that separates
application development from infrastructure management, allowing
both components to be independently developed, tested, and deployed.

AWS infrastructure is provisioned through Infrastructure as Code
(IaC), while GitHub Actions authenticates with AWS through OpenID
Connect (OIDC), eliminating the need for long-lived AWS access keys
in the CI/CD pipeline.

## Project Links

- [Live Portfolio Website](https://main.dji8qlwf4kuq3.amplifyapp.com)
- [Application Repository](https://github.com/Natnaels-Git/Portfolio-app)
- [Infrastructure Repository](https://github.com/Natnaels-Git/portfolio-infrastructure)

## Project Objectives

- Provision cloud infrastructure using AWS CDK and TypeScript.
- Host a statically generated Next.js website using AWS Amplify.
- Implement independent application and infrastructure CI/CD pipelines.
- Establish secure AWS authentication through GitHub OIDC.
- Manage sensitive credentials using AWS Secrets Manager.
- Implement automated infrastructure testing.
- Enforce controlled deployments through protected branches.
- Demonstrate automated infrastructure lifecycle management.

## Architecture Diagram

```mermaid
flowchart TB
    DEV["Developer - Git and VS Code"]

    subgraph GitHub["GitHub Repositories"]
        APP["Application Repository"]
        INFRA["Infrastructure Repository"]
        APR["Application Pull Request"]
        IPR["Infrastructure Pull Request"]
        AMAIN["Application Main Branch"]
        TEST["Build, Jest Tests and CDK Synth"]
        IMAIN["Protected Infrastructure Main Branch"]
        ACTIONS["GitHub Actions Deployment"]

        APP --> APR --> AMAIN
        INFRA --> IPR --> TEST --> IMAIN --> ACTIONS
    end

    subgraph AWS["AWS Cloud - us-east-1"]
        IAM["IAM Deployment Role"]
        CDK["AWS CDK Deployment"]
        CFN["AWS CloudFormation"]
        SM["AWS Secrets Manager"]

        subgraph AMPLIFY["AWS Amplify"]
            HOST["Amplify Application"]
            BUILD["Application Build Pipeline"]
            PROD["Production Branch - main"]
            WEB["Static Website Hosting"]

            HOST --> BUILD --> PROD --> WEB
        end

        IAM --> CDK --> CFN
        SM -->|"Initial repository authorization"| CFN
        CFN -->|"Provision and manage"| HOST
        CFN -->|"Configure"| PROD
    end

    DEV --> APP
    DEV --> INFRA
    AMAIN -->|"GitHub App Integration"| BUILD
    ACTIONS -->|"OIDC Authentication"| IAM
    WEB -->|"HTTPS"| USERS["Website Visitors"]
```

## Technology Stack

| Technology | Purpose |
|---|---|
| AWS Amplify | Website hosting and application CI/CD |
| AWS CDK | Infrastructure as Code |
| TypeScript | Infrastructure development |
| AWS CloudFormation | Infrastructure provisioning and updates |
| AWS IAM | Identity and access management |
| OpenID Connect | Secure GitHub-to-AWS authentication |
| AWS Secrets Manager | Sensitive credential management |
| GitHub Actions | Infrastructure CI/CD automation |
| Jest | Automated infrastructure testing |
| Next.js | Frontend application framework |
| Tailwind CSS | Frontend styling |
| Git and GitHub | Version control and collaboration |

## Infrastructure Components

### AWS Amplify

The Amplify application provides managed static website hosting
with HTTPS and automated application deployments.

The application is configured with:

- Static website hosting using the WEB platform.
- GitHub repository integration.
- Production deployment from the main branch.
- Automatic builds following application updates.
- A custom build specification defined through AWS CDK.
- Static build artifacts generated in the out directory.

### AWS CDK

AWS CDK defines and manages the infrastructure using TypeScript.

The infrastructure stack provisions:

- An AWS Amplify application.
- An Amplify production branch.
- Application build configuration.
- Automatic deployment settings.
- A CloudFormation output containing the website URL.

### AWS Secrets Manager

The GitHub personal access token used during initial repository
authorization is stored in AWS Secrets Manager.

The CDK stack references the secret through a CloudFormation
dynamic reference instead of embedding its value in source code.

The live Amplify application was subsequently migrated to the
GitHub App integration.

### AWS IAM and OIDC

GitHub Actions authenticates with AWS using OpenID Connect.

The deployment role is configured to trust the specific
infrastructure repository and its main branch.

This approach provides temporary AWS credentials without storing
permanent AWS access keys in GitHub.

The deployment role assumes the required CDK bootstrap roles
to perform infrastructure operations.

## Dual CI/CD Architecture

### Pipeline 1 - Application CI/CD

The application pipeline is managed by AWS Amplify.

```mermaid
flowchart LR
    A["Application Code"] --> B["Feature Branch"]
    B --> C["Pull Request"]
    C --> D["Merge to Main"]
    D --> E["AWS Amplify"]
    E --> F["Install Dependencies"]
    F --> G["Next.js Build"]
    G --> H["Deploy Static Website"]
```

When application changes are merged into the main branch,
AWS Amplify automatically builds and deploys the updated website.

### Pipeline 2 - Infrastructure CI/CD

The infrastructure pipeline is managed by GitHub Actions.

```mermaid
flowchart TD
    A["Infrastructure Code"] --> B["Feature Branch"]
    B --> C["Pull Request"]
    C --> D["Compile TypeScript"]
    D --> E["Run Jest Tests"]
    E --> F["CDK Synth"]
    F --> G["Merge to Protected Main"]
    G --> H["Build and Test"]
    H --> I["Authenticate with AWS via OIDC"]
    I --> J["Verify AWS Identity"]
    J --> K["CDK Diff"]
    K --> L["CDK Deploy"]
    L --> M["AWS CloudFormation"]
    M --> N["Infrastructure Updated"]
```

Pull requests trigger infrastructure validation, while successful
merges into the main branch trigger automated AWS deployments.

Deployment concurrency is configured to prevent simultaneous
production infrastructure deployments.

## Repository Structure

```text
portfolio-infrastructure/
|
|-- .github/
|   |-- workflows/
|       |-- main.yml
|
|-- bin/
|   |-- portfolio-infrastructure.ts
|
|-- lib/
|   |-- portfolio-infrastructure-stack.ts
|
|-- test/
|   |-- portfolio-infrastructure.test.ts
|
|-- .gitignore
|-- cdk.json
|-- jest.config.js
|-- package.json
|-- package-lock.json
|-- tsconfig.json
|-- README.md
```

## Automated Infrastructure Testing

Jest is used to validate the synthesized infrastructure before
deployment.

The test suite verifies:

- Amplify application creation.
- Static website hosting configuration.
- Production branch creation.
- Automatic deployment configuration.
- Secure GitHub token referencing.
- Website URL stack output.

### Test Results

| Test | Result |
|---|---|
| Amplify application creation | Passed |
| Static hosting configuration | Passed |
| Production branch creation | Passed |
| Automatic deployment configuration | Passed |
| Secrets Manager reference | Passed |
| Website URL output | Passed |

**Total: 6 tests passed.**

## Security Implementation

The project incorporates the following security controls:

- Temporary AWS credentials through OIDC.
- Repository-specific IAM trust conditions.
- Main-branch-specific deployment authorization.
- Sensitive credential storage in AWS Secrets Manager.
- Protected infrastructure main branch.
- Pull request-based infrastructure changes.
- Automated infrastructure validation.
- HTTPS-enabled website hosting.
- Deployment concurrency protection.

## Troubleshooting Case Study

### GitHub OIDC Authentication Failure

During CI/CD implementation, GitHub Actions failed to assume
the AWS IAM deployment role.

The error returned was:

```text
Not authorized to perform sts:AssumeRoleWithWebIdentity
```

### Root Cause

The actual GitHub OIDC subject included immutable owner and
repository identifiers that were not present in the original
IAM trust policy.

Because the trust policy used exact string matching,
AWS rejected the authentication request.

### Resolution

- Inspected selected OIDC identity claims without exposing
  the authentication token.
- Compared the actual subject claim against the IAM trust policy.
- Updated the trust policy to match the exact repository identity.
- Preserved repository and branch restrictions.
- Re-ran the failed GitHub Actions workflow.
- Successfully verified AWS authentication and deployment.

### Outcome

Secure, automated AWS authentication was established without
introducing wildcard trust conditions or permanent AWS credentials.

## CI/CD Validation

Both delivery pipelines were validated through actual changes.

### Application Deployment

The application repository was updated to improve the styling
and visibility of a project repository button.

The changes were committed to a feature branch, submitted through
a pull request, merged into main, and automatically deployed
through AWS Amplify.

### Infrastructure Deployment

The Amplify application description was modified in the CDK
TypeScript stack.

The change was validated using CDK diff and deployed automatically
through GitHub Actions following a successful pull request.

AWS CloudFormation successfully updated the existing resource
without requiring resource replacement.

Both deployment pipelines were successfully verified.

## Local Development

### Prerequisites

- Node.js 22
- npm
- Git
- AWS CLI
- AWS CDK CLI
- Configured AWS credentials
- Appropriate AWS IAM permissions

### Clone the Repository

```bash
git clone https://github.com/Natnaels-Git/portfolio-infrastructure.git
cd portfolio-infrastructure
```

### Install Dependencies

```bash
npm ci
```

### Compile TypeScript

```bash
npm run build
```

### Run Infrastructure Tests

```bash
npm test -- --ci
```

### Synthesize CloudFormation Template

```bash
npx cdk synth
```

### Review Infrastructure Changes

```bash
npx cdk diff
```

## Deployment Prerequisites

Deploying this infrastructure into a new AWS environment requires:

- An AWS account with appropriate permissions.
- A bootstrapped CDK environment.
- A GitHub repository containing the frontend application.
- The required Secrets Manager secret.
- A configured GitHub OIDC identity provider.
- An IAM deployment role with appropriate trust and permissions.
- A GitHub Actions workflow configured for the target AWS account.

The existing deployment targets the us-east-1 AWS region.

The repository connection and GitHub App authorization must
also be configured appropriately for the target environment.

## Infrastructure Deployment

Infrastructure changes are normally deployed through GitHub Actions
after merging a validated pull request into the main branch.

Manual deployment is available for authorized administrators:

```bash
npx cdk deploy PortfolioInfrastructureStack
```

Manual deployment should not be used to bypass the established
CI/CD process during normal development.

## Cost Optimization

The architecture uses managed static website hosting rather
than dedicated application servers.

This avoids the need to provision and maintain:

- EC2 instances.
- Application Load Balancers.
- NAT Gateways.
- Relational databases.
- Dedicated web servers.

AWS Amplify, Secrets Manager, and other supporting services may
still incur charges depending on usage and account eligibility.

## Known Limitations and Future Improvements

- Configure a custom domain and DNS.
- Add application monitoring and deployment notifications.
- Further restrict CDK bootstrap execution permissions.
- Address outstanding dependency security advisories.
- Upgrade GitHub Actions versions to address runtime
  deprecation warnings.
- Improve reproducibility of the Amplify GitHub App integration.
- Introduce separate development and production environments.
- Expand infrastructure and application testing.

The current implementation is a functional cloud engineering
portfolio project rather than a fully production-hardened
enterprise environment.

## Skills Demonstrated

- Cloud architecture and infrastructure design.
- Infrastructure as Code.
- AWS CDK and TypeScript.
- CI/CD pipeline engineering.
- Cloud identity and access management.
- OIDC authentication.
- Secrets management.
- Infrastructure unit testing.
- Git branching and pull request workflows.
- CloudFormation lifecycle management.
- Cloud troubleshooting and root cause analysis.
- Cloud cost optimization.
- Technical documentation.

## Author

**Natnael Negash**

Cloud Engineering and DevOps Portfolio

- [Portfolio Website](https://main.dji8qlwf4kuq3.amplifyapp.com)
- [GitHub](https://github.com/Natnaels-Git)
- [LinkedIn](https://www.linkedin.com/in/natnael-negash-879770171)
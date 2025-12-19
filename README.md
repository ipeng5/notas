# Notas – Serverless Notes App

Notas is a serverless note-taking application built with SST v3, React, and AWS. It features user authentication, secure note storage, and a modern frontend. The project is fully deployed and live.

## Live Demo

- **Frontend:** [https://d1dob69eamq7ei.cloudfront.net](https://d1dob69eamq7ei.cloudfront.net)
- **API:** [https://rqpt03hnmj.execute-api.us-east-1.amazonaws.com](https://rqpt03hnmj.execute-api.us-east-1.amazonaws.com)

---

## Getting Started

1. Clone the repository:

   ```bash
   git clone <REPO_URL> notas
   cd notas
   ```

2. Install dependencies and deploy:

   ```bash
   npm install
   npx sst deploy --stage production
   ```

## Monorepo Structure

This project uses [npm Workspaces](https://docs.npmjs.com/cli/v8/using-npm/workspaces) to manage multiple packages:

### core/

Shared code and utilities used by other packages. Includes modules and business logic. Unit tests are run with [Vitest](https://vitest.dev/):

```bash
npm test
```

### functions/

AWS Lambda functions for backend logic. Uses the `core` package as a dependency.

### scripts/

Utility scripts for development and automation, runnable with the `sst shell` CLI and [`tsx`](https://www.npmjs.com/package/tsx):

```bash
npm run shell src/example.ts
```

### Infrastructure

The `infra/` directory contains the infrastructure code for your app, split into logical files (e.g., `api.ts`, `storage.ts`). These are imported in `sst.config.ts`.

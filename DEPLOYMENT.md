# Deployment Guide

This project uses GitHub Actions to automatically deploy both the **Client** (Next.js) and **API** (Nitro) to Vercel as separate projects when code is merged to the `main` branch.

## Prerequisites

1. A Vercel account
2. A GitHub repository with this project
3. Required GitHub secrets configured

## Architecture

This monorepo contains two applications that will be deployed separately:
- **Client** (`/client`) - Next.js frontend application
- **API** (`/api`) - Nitro backend server

Both will be deployed to Vercel as independent projects with their own URLs.

## Setup Instructions

### 1. Link Client Project to Vercel

First, link the client project to Vercel:

```bash
# Navigate to the client directory
cd client

# Install Vercel CLI globally (if not already installed)
npm install -g vercel

# Link your project to Vercel
vercel link
```

Follow the prompts to:
- Log in to your Vercel account
- Select your scope (personal or team)
- Create a new project or link to existing one (name it something like `kyra-client`)

After linking, get the project credentials:

```bash
# Get your Vercel project settings
cat .vercel/project.json
```

Save these values:
- `projectId` - Your Client Project ID
- `orgId` - Your Vercel Organization ID

### 2. Link API Project to Vercel

Now, link the API project as a separate Vercel project:

```bash
# Navigate back to root and then to API directory
cd ../api

# Link API project to Vercel
vercel link
```

Follow the prompts to:
- Use the same Vercel account/scope
- Create a **new project** (name it something like `kyra-api`)

After linking, get the API project credentials:

```bash
# Get your API Vercel project settings
cat .vercel/project.json
```

Save these values:
- `projectId` - Your API Project ID (will be different from client)

### 3. Get Your Vercel Token

Create a Vercel authentication token:

1. Go to https://vercel.com/account/tokens
2. Create a new token with appropriate permissions
3. Copy and save the token securely

### 4. Configure GitHub Secrets

Add the following secrets to your GitHub repository:

**Settings → Secrets and variables → Actions → New repository secret**

| Secret Name | Description | Where to Find |
|------------|-------------|---------------|
| `VERCEL_TOKEN` | Vercel authentication token | https://vercel.com/account/tokens |
| `VERCEL_ORG_ID` | Your Vercel organization ID | `client/.vercel/project.json` (orgId field) |
| `VERCEL_CLIENT_PROJECT_ID` | Client project ID | `client/.vercel/project.json` (projectId field) |
| `VERCEL_API_PROJECT_ID` | API project ID | `api/.vercel/project.json` (projectId field) |

### 5. Verify Configuration

Once all secrets are added:

1. Push a commit to a feature branch
2. Create a Pull Request to `main`
3. The workflow will run lint/format checks for client and build test for API
4. After merging to `main`, both client and API will be deployed automatically

## Workflow Details

### Triggers

- **Push to main**: Runs tests and deploys both client and API to production
- **Pull Request to main**: Runs tests only (no deployment)

### Jobs

1. **lint-and-test-client**
   - Runs ESLint on client code
   - Checks code formatting with Prettier
   - Ensures client code quality before deployment

2. **test-api-build**
   - Tests that the API builds successfully
   - Ensures API is ready for deployment

3. **deploy-client** (only on merge to main)
   - Pulls Vercel environment configuration for client
   - Builds the Next.js application
   - Deploys client to Vercel production

4. **deploy-api** (only on merge to main)
   - Pulls Vercel environment configuration for API
   - Builds the Nitro server with Vercel preset
   - Deploys API to Vercel production

## Manual Deployment

### Deploy Client Manually

```bash
cd client

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

### Deploy API Manually

```bash
cd api

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

## Monorepo Structure

This project uses a monorepo structure with two separate deployments:

```
├── client/              # Next.js frontend
│   ├── vercel.json     # Client Vercel config
│   └── .vercel/        # Client Vercel project info
├── api/                 # Nitro backend
│   ├── vercel.json     # API Vercel config
│   ├── nitro.config.ts # Nitro configuration with Vercel preset
│   └── .vercel/        # API Vercel project info
├── .github/
│   └── workflows/
│       └── deploy.yml  # GitHub Actions workflow
└── vercel.json         # Root Vercel config (optional)
```

### Client Configuration

The `client/vercel.json` configures the Next.js deployment:
- Framework: Next.js
- Output directory: `.next`
- Build command: `npm run build`

### API Configuration

The `api/vercel.json` and `nitro.config.ts` configure the Nitro deployment:
- Preset: Vercel
- Runtime: Node.js 20.x
- Output directory: `.output`
- Build command: `npm run build`

## Connecting Client to API

After deploying both projects, you'll need to configure the client to communicate with the API.

### 1. Get Your API URL

After the API is deployed, Vercel will provide a URL like:
```
https://your-api-project.vercel.app
```

### 2. Configure Client Environment Variable

Add the API URL to your client project:

**Option A: Via Vercel Dashboard**
1. Go to your client project in Vercel dashboard
2. Settings → Environment Variables
3. Add: `NEXT_PUBLIC_API_URL` = `https://your-api-project.vercel.app`
4. Redeploy the client for changes to take effect

**Option B: Via GitHub Secrets (recommended for CI/CD)**
1. Add `VERCEL_ENV_NEXT_PUBLIC_API_URL` to GitHub secrets
2. Update the workflow to pass it during build

### 3. Update Client API Configuration

Ensure your client's API configuration uses the environment variable:

```typescript
// In your API client configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
```

## Troubleshooting

### Client Deployment Fails

1. Check GitHub Actions logs for detailed error messages
2. Verify `VERCEL_CLIENT_PROJECT_ID` secret is correct
3. Test build locally: `cd client && npm run build`
4. Check that all dependencies are in `package.json`

### API Deployment Fails

1. Check GitHub Actions logs for detailed error messages
2. Verify `VERCEL_API_PROJECT_ID` secret is correct
3. Test build locally: `cd api && npm run build`
4. Ensure Nitro config is set to use Vercel preset

### Deployment Succeeds but API Returns 404

1. Check that API routes are properly defined in `api/server/routes/`
2. Verify Nitro build output includes all routes
3. Check Vercel function logs in the dashboard

### Client Can't Connect to API

1. Verify `NEXT_PUBLIC_API_URL` environment variable is set correctly
2. Check CORS settings if API is on different domain
3. Ensure API is deployed and accessible
4. Check browser console for errors

### Lint/Format Errors

Fix locally before pushing:

```bash
cd client

# Fix linting issues
npm run lint

# Fix formatting
npm run format
```

## Environment Variables

### Client Environment Variables

Add to Vercel dashboard for the **client project**:
- `NEXT_PUBLIC_API_URL` - URL of your deployed API

### API Environment Variables

Add to Vercel dashboard for the **API project** (if needed):
- Database connection strings
- API keys
- Other sensitive configuration

**Important:** Environment variables starting with `NEXT_PUBLIC_` are exposed to the browser. Never use this prefix for sensitive data.

## Production Checklist

Before going to production:

- [ ] Both client and API deployed successfully
- [ ] Client configured with correct API URL
- [ ] Environment variables set in Vercel dashboard
- [ ] CORS configured properly on API
- [ ] Error tracking/monitoring set up
- [ ] SSL/HTTPS enabled (automatic with Vercel)
- [ ] Custom domains configured (optional)

## Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
- [Nitro Deployment Guide](https://nitro.unjs.io/deploy/providers/vercel)

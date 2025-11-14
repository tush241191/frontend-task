# Kyra Frontend Task - Client

Next.js application for asset management.

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## API Client

The client uses an auto-generated TypeScript client from the OpenAPI specification located in `../api/openapi.yaml`.

### When to Regenerate the API Client

**Important:** The generated API client files are committed to git and used during deployment.

You should regenerate the API client whenever the API endpoints change:

```bash
# Regenerate API client (run from client directory)
npm run generate:api
```

After regenerating, **commit the updated files** in `src/lib/api/`:
```bash
git add src/lib/api/
git commit -m "Update API client"
```

### Why Generated Files Are Committed

The generated files must be committed because:
- During Vercel deployment, the client and API are separate projects
- The `../api` directory won't be available during client build
- Vercel needs the pre-generated files to build successfully

## Project Structure

```
client/
  src/
    app/              # Next.js App Router pages
    components/       # React components
      assets/         # Asset-related components
      ui/             # Reusable UI components
    lib/
      api/            # Generated API client (COMMITTED TO GIT)
      utils/          # Utility functions
    types/            # TypeScript type definitions
    config/           # Configuration files
```

## Code Quality

```bash
# Run linter
npm run lint

# Format code
npm run format

# Check formatting
npm run format:check
```

## Environment Variables

For local development, create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

For production, set this in the Vercel dashboard under Project Settings → Environment Variables.

## Deployment

This project deploys to Vercel automatically via GitHub Actions when merging to `main`.

See [DEPLOYMENT.md](../DEPLOYMENT.md) for full deployment instructions.

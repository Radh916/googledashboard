# Google Ads Dashboard

A Next.js 14 full-stack application for managing and monitoring Google Ads campaigns.

## Features

- **Next.js 14** with App Router and TypeScript
- **Tailwind CSS** for styling
- **ESLint & Prettier** for code quality
- **Husky** for pre-commit hooks
- **Docker** support for production deployment
- **GitHub Actions** CI/CD pipeline

## Prerequisites

- Node.js 18.x or 20.x
- npm or yarn
- Docker (optional, for containerized deployment)

## Quick Start

### 1. Clone the repository

```bash
git clone <repository-url>
cd google-ads-dashboard
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example environment file and update with your values:

```bash
cp .env.example .env
```

Edit `.env` and add your Google OAuth credentials:

```env
GOOGLE_CLIENT_ID=your-google-client-id-here
GOOGLE_CLIENT_SECRET=your-google-client-secret-here
REDIRECT_URL=http://localhost:3000/api/auth/google-ads/callback
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build production bundle
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## Project Structure

```
.
├── src/
│   └── app/
│       ├── api/
│       │   ├── auth/
│       │   │   └── google-ads/
│       │   │       └── callback/
│       │   │           └── route.ts
│       │   └── health/
│       │       └── route.ts
│       ├── dashboard/
│       │   └── page.tsx
│       ├── layout.tsx
│       ├── page.tsx
│       └── globals.css
├── .github/
│   └── workflows/
│       └── ci.yml
├── Dockerfile
├── docker-compose.yml (optional)
└── README.md
```

## API Routes

### Health Check

- **GET** `/api/health` - Returns service health status

### Authentication

- **GET** `/api/auth/google-ads/callback` - OAuth callback for Google Ads (stub)

## Docker Deployment

### Build the Docker image

```bash
docker build -t google-ads-dashboard .
```

### Run the container

```bash
docker run -p 3000:3000 \
  -e GOOGLE_CLIENT_ID=your-client-id \
  -e GOOGLE_CLIENT_SECRET=your-client-secret \
  -e REDIRECT_URL=http://localhost:3000/api/auth/google-ads/callback \
  google-ads-dashboard
```

## CI/CD

The project includes a GitHub Actions workflow that:

- Runs on push to `main` and `develop` branches
- Tests with Node.js 18.x and 20.x
- Runs linting and formatting checks
- Builds the project

## Development

### Code Quality

The project uses:

- **ESLint** for code linting
- **Prettier** for code formatting
- **Husky** for pre-commit hooks that automatically lint and format staged files

### Pre-commit Hooks

Pre-commit hooks are automatically set up via Husky and will:

1. Run ESLint and auto-fix issues
2. Format code with Prettier

## Environment Variables

| Variable               | Description                | Default                                              |
| ---------------------- | -------------------------- | ---------------------------------------------------- |
| `GOOGLE_CLIENT_ID`     | Google OAuth Client ID     | -                                                    |
| `GOOGLE_CLIENT_SECRET` | Google OAuth Client Secret | -                                                    |
| `REDIRECT_URL`         | OAuth redirect URL         | `http://localhost:3000/api/auth/google-ads/callback` |
| `NODE_ENV`             | Environment mode           | `development`                                        |

## Next Steps

- [ ] Implement Google OAuth flow
- [ ] Integrate Google Ads API
- [ ] Add authentication middleware
- [ ] Create dashboard components
- [ ] Add data visualization
- [ ] Implement campaign management features

## License

MIT

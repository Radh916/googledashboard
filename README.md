# Google Ads Dashboard

A modern, full-stack dashboard application built with Next.js 14 for managing and monitoring Google Ads campaigns.

## Features

- 🚀 **Next.js 14** with App Router and TypeScript
- 🎨 **Tailwind CSS** for styling
- 🔐 **Google Ads OAuth** integration (stub implementation)
- 📊 **Dashboard** with campaign metrics (placeholder)
- 🐳 **Docker** support for production deployment
- ✅ **ESLint** and **Prettier** for code quality
- 🪝 **Husky** pre-commit hooks
- 🔄 **GitHub Actions** CI/CD pipeline

## Prerequisites

- Node.js 18.x or 20.x
- npm or yarn
- Docker (optional, for containerized deployment)

## Quick Start

### 1. Clone and Install

```bash
# Install dependencies
npm install

# Set up git hooks
npm run prepare
```

### 2. Configure Environment Variables

Copy the example environment file and update with your credentials:

```bash
cp .env.example .env
```

Update `.env` with your Google Ads OAuth credentials:

```env
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
REDIRECT_URL=http://localhost:3000/api/auth/google-ads/callback
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## Project Structure

```
.
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   └── google-ads/
│   │   │       └── callback/
│   │   │           └── route.ts      # Google Ads OAuth callback
│   │   └── health/
│   │       └── route.ts              # Health check endpoint
│   ├── dashboard/
│   │   └── page.tsx                  # Dashboard page
│   ├── layout.tsx                    # Root layout
│   ├── page.tsx                      # Landing page
│   └── globals.css                   # Global styles
├── .github/
│   └── workflows/
│       └── ci.yml                    # GitHub Actions CI workflow
├── .husky/
│   └── pre-commit                    # Pre-commit hook
├── Dockerfile                        # Docker production build
├── .env.example                      # Environment variables template
└── next.config.mjs                   # Next.js configuration
```

## API Routes

### Health Check

- **Endpoint**: `GET /api/health`
- **Response**: System health status with timestamp and uptime

### Google Ads OAuth Callback

- **Endpoint**: `GET /api/auth/google-ads/callback`
- **Purpose**: Handle OAuth callback from Google Ads
- **Status**: Stub implementation (TODO: token exchange)

## Docker Deployment

### Build Docker Image

```bash
docker build -t google-ads-dashboard .
```

### Run Container

```bash
docker run -p 3000:3000 \
  -e GOOGLE_CLIENT_ID=your_client_id \
  -e GOOGLE_CLIENT_SECRET=your_client_secret \
  -e REDIRECT_URL=http://localhost:3000/api/auth/google-ads/callback \
  google-ads-dashboard
```

### Using Docker Compose

Create a `docker-compose.yml` file:

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - '3000:3000'
    env_file:
      - .env
    restart: unless-stopped
```

Run with:

```bash
docker-compose up -d
```

## Development Workflow

1. Create a feature branch
2. Make your changes
3. Pre-commit hooks will automatically run linting and formatting
4. Push your changes
5. CI pipeline will run tests, linting, and build checks

## CI/CD

The project includes a GitHub Actions workflow that:

- Runs on push to `main` and `develop` branches
- Tests against Node.js 18.x and 20.x
- Runs linting and format checks
- Builds the application

## Contributing

1. Ensure all tests pass
2. Follow existing code style
3. Update documentation as needed
4. Submit pull requests to the `develop` branch

## License

MIT

## Support

For issues and questions, please open an issue on the GitHub repository.

# Auth Service

> Authentication & OAuth 2.0 microservice for the SystemAudit platform.

## Purpose

This service handles all authentication concerns:

- **Google OAuth 2.0** — Social login via Google
- **JWT Token Management** — Access token issuance and refresh token rotation
- **User Registration** — First-time OAuth users are auto-registered
- **Session Management** — Secure refresh token storage with Redis caching

## Architecture

```
auth-service/
├── src/
│   ├── main.ts                          # Entry point (bootstrap)
│   ├── app.module.ts                    # Root module
│   ├── config/                          # Configuration & env validation
│   ├── constants/                       # Service constants (R-006)
│   ├── common/
│   │   ├── guards/                      # JWT auth guard
│   │   ├── filters/                     # Global exception filter
│   │   ├── interceptors/                # Logging, tenant context
│   │   └── decorators/                  # @CurrentUser(), @Public()
│   ├── modules/
│   │   ├── auth/                        # Auth module (controller, service, strategies)
│   │   └── token/                       # Token module (JWT, refresh tokens)
│   ├── database/                        # Sequelize ORM module & models
│   │   ├── database.module.ts
│   │   └── models/                      # User & RefreshToken models
│   ├── redis/                           # Redis module & service
│   └── health/                          # Health check endpoints
├── test/                                # Tests
├── Dockerfile                           # Multi-stage Docker build
└── .env.example                         # Environment template
```

## SOLID Principles

| Principle | Implementation |
|-----------|---------------|
| **Single Responsibility** | Each module handles one concern (auth, tokens, health) |
| **Open/Closed** | New OAuth providers are added as new strategy files |
| **Liskov Substitution** | All OAuth strategies produce `IOAuthProfile` |
| **Interface Segregation** | `IAuthService`, `ITokenService` define focused contracts |
| **Dependency Inversion** | Services depend on interfaces, not implementations |

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/v1/auth/google` | Public | Initiate Google OAuth |
| `GET` | `/api/v1/auth/google/callback` | Public | Google OAuth callback |
| `POST` | `/api/v1/auth/refresh` | Public | Refresh access token |
| `POST` | `/api/v1/auth/logout` | JWT | Revoke refresh token |
| `GET` | `/api/v1/auth/me` | JWT | Get current user profile |
| `GET` | `/api/v1/health` | Public | Liveness check |
| `GET` | `/api/v1/health/ready` | Public | Readiness check |

## Security

- Google tokens are **never stored** — only profile data (R-002)
- Refresh tokens are **hashed** before database storage
- Refresh token **rotation** on every use (R-002)
- JWT contains **tenant claims** (`org_id`, `role`) for multi-tenant isolation (R-001)
- **Env validation** at startup — fails fast on missing secrets (R-003)
- **Non-root** Docker container (R-023)

## Running Locally

```bash
# Install dependencies
pnpm install

# Start in development mode (Sequelize auto-syncs models in dev mode)
pnpm run dev
```

## Environment Variables

See [.env.example](./.env.example) for all required variables.

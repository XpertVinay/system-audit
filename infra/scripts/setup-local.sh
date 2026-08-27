#!/bin/bash
set -euo pipefail

echo "🛡️  SystemAudit — Local Development Environment Setup"
echo "======================================================="

# 1. Check prerequisites
echo "📋 Checking prerequisites..."
command -v node >/dev/null 2>&1 || { echo "❌ Node.js not found. Please install Node.js v22+"; exit 1; }
command -v pnpm >/dev/null 2>&1 || { echo "❌ pnpm not found. Please install pnpm v9+"; exit 1; }
command -v docker >/dev/null 2>&1 || { echo "❌ Docker not found."; exit 1; }

# 2. Install workspace dependencies
echo "📦 Installing workspace dependencies..."
pnpm install

# 3. Environment configuration
echo "🔐 Checking environment files..."
if [ ! -f .env ]; then
  echo "⚠️ .env not found at root. Creating from example..."
  cp .env.example .env 2>/dev/null || echo "NODE_ENV=development" > .env
fi

# 4. Spin up infrastructure dependencies
echo "🐳 Starting infrastructure stateful containers (Postgres, Redis, RabbitMQ)..."
docker compose -f infra/docker/docker-compose.deps.yml up -d

echo ""
echo "✅ Infrastructure setup complete! Check status with:"
echo "   docker compose -f infra/docker/docker-compose.deps.yml ps"
echo ""
echo "🌐 Launch full microservices stack with:"
echo "   docker compose -f infra/docker/docker-compose.yml up --build"

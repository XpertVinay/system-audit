#!/bin/bash
set -euo pipefail

echo "🔍 SystemAudit — Microservices & Infrastructure Health Check"
echo "=============================================================="

SERVICES=(
  "Nginx Gateway:http://localhost/api/v1/health"
  "Auth Service:http://localhost:3001/api/v1/health"
  "User Service:http://localhost:3002/api/v1/health"
  "Org Service:http://localhost:3003/api/v1/health"
  "Web Frontend:http://localhost:3000/login"
)

for entry in "${SERVICES[@]}"; do
  NAME="${entry%%:*}"
  URL="${entry#*:}"
  
  if curl --silent --fail "$URL" > /dev/null; then
    echo "✅ $NAME ($URL) is healthy"
  else
    echo "❌ $NAME ($URL) UNHEALTHY or unreachable"
  fi
done

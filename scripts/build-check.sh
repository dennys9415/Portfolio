#!/bin/sh
# Clean production build in a throwaway Node 20 container (same as Coolify would build).
docker run --rm -v "$PWD":/src:ro node:20-alpine sh -c 'mkdir /app && cd /src && tar --exclude=./node_modules --exclude=./.next --exclude=./.superpowers --exclude=./qa -cf - . | tar -xf - -C /app && cd /app && npm ci --no-audit --no-fund >/dev/null 2>&1 && npm run build'

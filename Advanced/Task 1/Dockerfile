# Nexlevr HQ — internal tool (Nexlevr Advanced track, Quest 1)
# Build:  docker build -t nexlevr-hq .
# Run:    docker run -p 3000:3000 -v nexlevr-hq-data:/app/data nexlevr-hq
#
# Single-stage image that keeps the Prisma CLI available at container start:
# on first boot it creates the SQLite schema, seeds demo data (idempotent,
# keyed by fixed seed- ids) and then serves the Next.js production build.
FROM node:20-alpine

WORKDIR /app

# Prisma engines need OpenSSL on Alpine
RUN apk add --no-cache openssl libc6-compat

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

RUN npx prisma generate

# Placeholder so `next build` never resolves the datasource against a real file;
# the entrypoint points DATABASE_URL at the persisted volume path.
ENV DATABASE_URL="file:/app/data/custom.db"
RUN npm run build

ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000

# Volume mount target — keeps the SQLite database across restarts
RUN mkdir -p /app/data
VOLUME /app/data

CMD ["sh", "-c", "npx prisma db push --skip-generate && node prisma/seed.mjs && npm run start"]

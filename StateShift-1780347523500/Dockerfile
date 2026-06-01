# ── Stage 1: Build React frontend ────────────────────────────────────────────
FROM node:20-alpine AS frontend-build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY index.html vite.config.js ./
COPY src ./src
RUN npx vite build

# ── Stage 2: Build Rust backend ───────────────────────────────────────────────
FROM rust:1.78-slim AS backend-build
RUN apt-get update && apt-get install -y --no-install-recommends \
    pkg-config libssl-dev && rm -rf /var/lib/apt/lists/*
WORKDIR /app
# Copy manifest first for layer caching
COPY backend/Cargo.toml ./Cargo.toml
# Fake main to pre-compile dependencies
RUN mkdir src && echo 'fn main(){}' > src/main.rs && \
    cargo build --release 2>/dev/null; rm -rf src
# Copy real source
COPY backend/src ./src
RUN touch src/main.rs && cargo build --release

# ── Stage 3: Runtime ─────────────────────────────────────────────────────────
FROM debian:bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates libssl3 && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY --from=backend-build /app/target/release/delivery-backend ./
COPY --from=frontend-build /app/dist ./dist
EXPOSE 3000
CMD ["./delivery-backend"]

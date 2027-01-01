FROM node:22-bookworm-slim AS frontend-builder
WORKDIR /app

COPY package.json package-lock.json vite.config.ts tsconfig.json ./
RUN npm ci

COPY resources ./resources
COPY public ./public
RUN npm run build

FROM rust:bookworm AS rust-builder
WORKDIR /app

COPY Cargo.toml Cargo.lock build.rs ./
COPY src ./src
COPY database ./database
RUN cargo build --release

FROM debian:bookworm-slim
WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates curl \
    && rm -rf /var/lib/apt/lists/*

COPY --from=rust-builder /app/target/release/vexcore /app/vexcore
COPY --from=frontend-builder /app/public /app/public
COPY resources/views /app/resources/views

RUN mkdir -p /app/database /app/storage/app /app/storage/logs
RUN groupadd --gid 1000 vexcore \
    && useradd --uid 1000 --gid 1000 --home-dir /app --no-create-home --shell /usr/sbin/nologin vexcore \
    && chown -R vexcore:vexcore /app

ENV APP_NAME=VexCoreAI \
    APP_ENV=production \
    APP_DEBUG=false \
    APP_BASE_PATH=/app \
    LOG_CHANNEL=stderr \
    LOG_LEVEL=info \
    DB_CONNECTION=sqlite \
    DB_DATABASE=/app/database/database.sqlite \
    SESSION_DRIVER=database \
    CACHE_STORE=database

USER vexcore

EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD curl -fsS http://127.0.0.1:8000/up || exit 1

CMD ["sh", "-c", "touch /app/database/database.sqlite && /app/vexcore migrate --force && exec /app/vexcore serve --host 0.0.0.0 --port 8000"]

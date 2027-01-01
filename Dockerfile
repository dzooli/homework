FROM mcr.microsoft.com/playwright:v1.66.1-noble

COPY package.json package-lock.json playwright.config.ts tsconfig.json ./
COPY tests ./tests
COPY frontend ./frontend

RUN npm ci --prefix=frontend && \
    npm run build --prefix=frontend && \
    npm ci && \
    npx playwright install --with-deps chromium

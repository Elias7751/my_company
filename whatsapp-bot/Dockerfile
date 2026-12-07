FROM node:22-alpine AS dependencies
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

FROM node:22-alpine AS runner
ENV NODE_ENV=production
ENV PORT=8080
WORKDIR /app

RUN addgroup -S bot && adduser -S bot -G bot \
    && mkdir -p /app/data \
    && chown -R bot:bot /app

COPY --from=dependencies --chown=bot:bot /app/node_modules ./node_modules
COPY --chown=bot:bot package.json ./package.json
COPY --chown=bot:bot src ./src
COPY --chown=bot:bot knowledge ./knowledge

USER bot
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:8080/').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]
CMD ["node", "src/server.js"]

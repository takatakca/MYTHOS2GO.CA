# Build a dedicated Mythos service; never point the parent PPP app at this file.
# Bun 1.4.5 is the version that passed CI #26; the runtime uses Node 24.
FROM oven/bun:1.4.5 AS bun-bin
FROM node:24-bookworm-slim AS build
COPY --from=bun-bin /usr/local/bin/bun /usr/local/bin/bun
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
ARG SOURCE_COMMIT
ENV NITRO_PRESET=node-server
# .git is deliberately excluded: fail if the actual source revision was not supplied.
RUN printf '%s' "$SOURCE_COMMIT" | grep -Eq '^[a-f0-9]{40}$' \
    && SOURCE_COMMIT="$SOURCE_COMMIT" bun run build

FROM node:24-bookworm-slim AS runtime
WORKDIR /app
ARG SOURCE_COMMIT
LABEL org.opencontainers.image.source="https://github.com/takatakca/MYTHOS2GO.CA" \
      org.opencontainers.image.revision="$SOURCE_COMMIT"
COPY --from=build --chown=node:node /app/.output ./.output
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3000
USER node
EXPOSE 3000
HEALTHCHECK --interval=10s --timeout=5s --start-period=30s --retries=3 CMD ["node", "-e", "fetch('http://127.0.0.1:'+process.env.PORT+'/healthz').then(async r=>{const x=await r.json();if(!r.ok||x.status!=='ok'||x.service!=='mythos2go'||x.commitSource!=='build'||!/^[a-f0-9]{40}$/.test(x.commit||''))process.exit(1)}).catch(()=>process.exit(1))"]
CMD ["node", ".output/server/index.mjs"]

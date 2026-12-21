FROM node:22-alpine AS build
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@10.28.0 --activate
COPY .npmrc package.json pnpm-lock.yaml ./
COPY patches ./patches
RUN pnpm install --frozen-lockfile
COPY . .
# Supply only public build settings. API requests use the page origin.
ENV VITE_PUBLIC_PATH=/ VITE_PORT=8851 VITE_ROUTER_HISTORY=hash VITE_HIDE_HOME=false VITE_CDN=false VITE_COMPRESSION=none
# Public files copied by Vite can inherit 0600 from a restricted checkout.
RUN pnpm build && chmod -R a+rX /app/dist

FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80 8443

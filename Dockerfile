# ==========================================
# UI-Kit Builder Base (standalone, own npm lockfile)
# ==========================================
FROM node:24-alpine AS base
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts

COPY . .

# ==========================================
# Target: runner (Production - Built Package)
# ==========================================
FROM base AS runner
RUN npm run build
CMD ["node", "-e", "console.log('UI Kit production bundle built successfully.')"]

# ==========================================
# Target: dev (Storybook Development Server)
# ==========================================
FROM base AS dev
EXPOSE 6006
CMD ["npm", "run", "storybook"]

# ==========================================
# Target: storybook (Static Storybook site on nginx)
# ==========================================
FROM base AS storybook-build
RUN npm run storybook:build

FROM nginx:1.27-alpine AS storybook
COPY --from=storybook-build /app/storybook-static /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

# Étape 1 : Build avec Bun
FROM oven/bun:latest AS builder

WORKDIR /app

# Copie les fichiers nécessaires
COPY . .

# Installer les dépendances via bun
RUN bun install

# Build avec rsbuild
RUN bun run build

# Étape 2 : Serve avec nginx
FROM nginx:alpine

# Copier les fichiers buildés
COPY --from=builder /app/dist /usr/share/nginx/html

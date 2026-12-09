# ---------- Étape 1 : compiler la page React ----------
FROM node:22-alpine AS client-build
WORKDIR /app/client

# d'abord les package*.json seuls : Docker garde cette couche en cache
# tant que les dépendances ne changent pas
COPY client/package*.json ./
RUN npm ci

COPY client/ ./
# lit client/.env.production (VITE_API_URL vide)
RUN npm run build


# ---------- Étape 2 : l'image finale, juste le serveur ----------
FROM node:22-alpine
WORKDIR /app/server
ENV APP_NAME="One Button One Question"
ENV APP_MESSAGE="Let's have fun"
ENV NODE_ENV=production

COPY server/package*.json ./
# --omit=dev : pas de vitest, supertest, prisma CLI
# --ignore-scripts : saute le "prisma generate" du postinstall (Prisma n'est pas utilisé)
RUN npm ci --omit=dev --ignore-scripts

COPY server/src ./src
# la page compilée à l'étape 1, au chemin attendu par app.js (../../client/dist)
COPY --from=client-build /app/client/dist /app/client/dist

EXPOSE 3000
CMD ["node", "src/server.js"]

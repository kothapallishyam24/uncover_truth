FROM node:22-alpine AS build

WORKDIR /app

COPY server/package*.json ./server/
COPY client/package*.json ./client/
RUN npm install --prefix server && npm install --prefix client

COPY shared ./shared
COPY client ./client
RUN npm run build --prefix client

FROM node:22-alpine

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY server/package*.json ./server/
RUN npm install --omit=dev --prefix server

COPY server ./server
COPY shared ./shared
COPY --from=build /app/client/dist ./client/dist

EXPOSE 3000
CMD ["node", "server/index.js"]

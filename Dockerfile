# ---------- Estágio 1: gera o build do Vite ----------
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Endereço público da API, embutido no build do Vite.
# No Railway, basta criar a variável VITE_API_URL no serviço do front.
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

# ---------- Estágio 2: Nginx servindo os arquivos estáticos ----------
FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

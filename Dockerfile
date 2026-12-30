FROM node:20-alpine AS fe
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi
COPY frontend/ ./
RUN npm run build

FROM golang:1.22-alpine AS be
WORKDIR /app/backend
COPY backend/ ./
RUN CGO_ENABLED=0 GOOS=linux go build -o /server .

FROM alpine:3.20
WORKDIR /app
COPY --from=be /server /app/server
COPY --from=fe /app/frontend/dist /app/static
EXPOSE 8080
CMD ["/app/server"]

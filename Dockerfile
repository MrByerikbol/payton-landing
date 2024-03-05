FROM node:16.20.0-alpine AS build_stage
WORKDIR '/app'
COPY . .
RUN npm install
RUN npm run build

FROM nexus.kaztoll.kz/nginx-base
MAINTAINER Azamat Ayup <azamat.ayup@qaj.kz>
ENV TZ=Asia/Almaty
COPY --from=build_stage /app/dist /usr/share/nginx/html

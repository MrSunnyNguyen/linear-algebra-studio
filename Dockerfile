# Production build: React/Vite assets, then a Spring Boot executable jar.
FROM node:22-bookworm-slim AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install --no-audit --no-fund
COPY frontend/ ./
RUN npm test && npm run build

FROM maven:3.9-eclipse-temurin-21 AS java-build
WORKDIR /app
COPY pom.xml ./
COPY la-core/ la-core/
COPY la-api/ la-api/
COPY --from=frontend-build /app/frontend/dist/ la-api/src/main/resources/static/
RUN mvn -B clean package && cp la-api/target/la-api-0.1.0-SNAPSHOT.jar /app/studio.jar

FROM eclipse-temurin:21-jre
WORKDIR /app
RUN groupadd --system studio && useradd --system --gid studio studio
COPY --from=java-build /app/studio.jar /app/studio.jar
USER studio
EXPOSE 8080
ENTRYPOINT ["java","-XX:MaxRAMPercentage=65.0","-jar","/app/studio.jar"]

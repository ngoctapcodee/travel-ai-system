# syntax=docker/dockerfile:1
# Build context MUST be repository root (.) so ../shared/*.json is available to Maven.

FROM eclipse-temurin:21-jdk AS build
WORKDIR /workspace

COPY shared ./shared
COPY backend/.mvn ./backend/.mvn
COPY backend/mvnw backend/pom.xml ./backend/

WORKDIR /workspace/backend
RUN chmod +x mvnw && ./mvnw -B -Djava.version=21 dependency:go-offline

COPY backend/src ./src
RUN ./mvnw -B -DskipTests -Djava.version=21 package

FROM eclipse-temurin:21-jre
WORKDIR /app

COPY --from=build /workspace/backend/target/backend-0.0.1-SNAPSHOT.jar /app/app.jar

EXPOSE 8080
ENTRYPOINT ["sh", "-c", "exec java ${JAVA_OPTS:--Xms128m -Xmx256m -XX:MaxMetaspaceSize=120m -XX:+UseSerialGC} -jar /app/app.jar"]

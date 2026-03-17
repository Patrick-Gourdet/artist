# ── Stage 1: Build React frontend ──────────────────────────────────────────
FROM node:20-alpine AS frontend-build

WORKDIR /app/frontend

COPY frontend/package.json frontend/package-lock.json* ./
RUN npm install

COPY frontend/ .
RUN npm run build

# ── Stage 2: Build .NET backend ─────────────────────────────────────────────
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS backend-build

WORKDIR /app/backend

COPY backend/*.csproj ./
RUN dotnet restore

COPY backend/ .
RUN dotnet publish -c Release -o /app/publish

# ── Stage 3: Final runtime image ─────────────────────────────────────────────
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final

WORKDIR /app

# Copy published .NET app
COPY --from=backend-build /app/publish .

# Copy React build into wwwroot (served as static files by ASP.NET)
COPY --from=frontend-build /app/frontend/dist ./wwwroot

# Create data directory for SQLite
RUN mkdir -p /app/data

EXPOSE 8080

ENV ASPNETCORE_URLS=http://+:8080
ENV ConnectionStrings__DefaultConnection="Data Source=/app/data/djperformer.db"

ENTRYPOINT ["dotnet", "DjPerformer.dll"]

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /source

COPY backend/src/ChargeOps.Api/ChargeOps.Api.csproj backend/src/ChargeOps.Api/
RUN dotnet restore backend/src/ChargeOps.Api/ChargeOps.Api.csproj

COPY backend/src/ChargeOps.Api/ backend/src/ChargeOps.Api/
RUN dotnet publish backend/src/ChargeOps.Api/ChargeOps.Api.csproj \
    --configuration Release \
    --output /app/publish \
    --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .

ENV ASPNETCORE_URLS=http://+:10000
EXPOSE 10000
USER $APP_UID

ENTRYPOINT ["dotnet", "ChargeOps.Api.dll"]

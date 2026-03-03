<#
Script: run-postgres-docker.ps1
Descripción: Levanta un contenedor PostgreSQL (imagen oficial) con usuario `postgres` y contraseña `postgres`.
Mapea el puerto anfitrión `5433` al `5432` del contenedor para evitar conflictos con instalaciones locales.

Uso: Ejecutar desde PowerShell con permisos suficientes (si Docker está instalado):
  .\run-postgres-docker.ps1

#>

Write-Host "Iniciando contenedor PostgreSQL (Docker) en puerto 5433..." -ForegroundColor Cyan

# Elimina contenedor previo si existe
docker rm -f ed-postgres 2>$null | Out-Null

# Ejecutar contenedor
docker run --name ed-postgres -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -p 5433:5432 -v ed-postgres-data:/var/lib/postgresql/data -d postgres:15 | Out-Null

Start-Sleep -Seconds 3

Write-Host "Estado del contenedor:" -ForegroundColor Cyan
docker ps --filter "name=ed-postgres" --format "table {{.Names}}	{{.Status}}	{{.Ports}}"

Write-Host "Si el contenedor está en estado 'Up', puedes ejecutar 'npm run init-db' en la carpeta 'backend'" -ForegroundColor Yellow

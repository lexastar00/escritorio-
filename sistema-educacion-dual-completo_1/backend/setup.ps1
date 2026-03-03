# Script para setup completo del backend con PostgreSQL

$ErrorActionPreference = "Continue"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Setup Backend - Educacion Dual" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$PgPath = "C:\Program Files\PostgreSQL\18"
$PgBin = "$PgPath\bin"
$PgData = "$PgPath\data"

# Paso 1: Verificar PostgreSQL
Write-Host "Paso 1: Verificando PostgreSQL..." -ForegroundColor Yellow
if (-not (Test-Path $PgPath)) {
    Write-Host "[ERROR] PostgreSQL no encontrado en: $PgPath" -ForegroundColor Red
    Write-Host "Instala PostgreSQL desde: https://www.postgresql.org/download/windows/" -ForegroundColor Yellow
    exit 1
}
Write-Host "[OK] PostgreSQL encontrado en: $PgPath" -ForegroundColor Green

# Paso 2: Iniciar PostgreSQL
Write-Host ""
Write-Host "Paso 2: Verificando servicio de PostgreSQL..." -ForegroundColor Yellow

$svc = Get-Service -Name "postgresql-x64-18" -ErrorAction SilentlyContinue
if ($svc -and $svc.Status -eq "Running") {
    Write-Host "[OK] PostgreSQL ya esta corriendo" -ForegroundColor Green
} else {
    Write-Host "[INFO] Intentando iniciar PostgreSQL..." -ForegroundColor Yellow
    & "$PgBin\pg_ctl.exe" -D $PgData status 2>$null | Out-Null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "[OK] PostgreSQL esta corriendo" -ForegroundColor Green
    } else {
        Write-Host "[INFO] Iniciando servidor..." -ForegroundColor Yellow
        & "$PgBin\pg_ctl.exe" -D $PgData -l "$env:TEMP\pg.log" start 2>$null | Out-Null
        Start-Sleep -Seconds 2
    }
}

# Paso 3: Verificar conexión
Write-Host ""
Write-Host "Paso 3: Verificando conexion a PostgreSQL..." -ForegroundColor Yellow
$connTest = $false

$result = & "$PgBin\psql.exe" -U postgres -c "SELECT version();" 2>$null
if ($LASTEXITCODE -eq 0) {
    $connTest = $true
    Write-Host "[OK] Conexion exitosa a PostgreSQL" -ForegroundColor Green
}

if (-not $connTest) {
    Write-Host "[ERROR] No se pudo conectar a PostgreSQL" -ForegroundColor Red
    Write-Host ""
    Write-Host "Soluciones:" -ForegroundColor Yellow
    Write-Host "  1. Ejecuta: services.msc y reinicia 'postgresql-x64-18'"
    Write-Host "  2. Verifica la contrasena del usuario 'postgres'"
    Write-Host "  3. Revisa que no haya otro servidor en puerto 5432"
    Write-Host ""
    Write-Host "Presiona Enter despues de resolver..." -ForegroundColor Yellow
    Read-Host
}

# Paso 4: Inicializar BD
Write-Host ""
Write-Host "Paso 4: Inicializando base de datos..." -ForegroundColor Yellow
npm run init-db
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERROR] Fallo al inicializar BD" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "Setup completado exitosamente" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Proximos pasos:" -ForegroundColor Yellow
Write-Host "  1. npm run dev" -ForegroundColor Cyan
Write-Host "  2. http://localhost:3001/api/health" -ForegroundColor Cyan
Write-Host "  3. Conectar frontend a http://localhost:3001/api" -ForegroundColor Cyan
Write-Host ""


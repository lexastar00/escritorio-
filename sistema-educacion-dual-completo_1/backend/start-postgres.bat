@echo off
REM Script para arrancar PostgreSQL sin servicio (portable)

echo.
echo ===================================
echo Iniciando PostgreSQL localmente...
echo ===================================
echo.

set PG_PATH=C:\Program Files\PostgreSQL\18
set PG_DATA=%PG_PATH%\data
set PG_LOGS=%TEMP%\postgresql.log

echo Intentando con pg_ctl...
"%PG_PATH%\bin\pg_ctl.exe" -D "%PG_DATA%" -l "%PG_LOGS%" start

echo.
echo Esperando que el servidor inicie...
timeout /t 3

echo.
echo Verificando conexion...
"%PG_PATH%\bin\psql.exe" -U postgres -c "SELECT version();" 

if errorlevel 1 (
    echo.
    echo ERROR: No se pudo conectar a PostgreSQL
    echo Verifica los logs en: %PG_LOGS%
) else (
    echo.
    echo EXITO: PostgreSQL esta corriendo
)

pause

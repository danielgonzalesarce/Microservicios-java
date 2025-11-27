# Script para detener todos los servicios del sistema de microservicios
# Ejecutar desde la raíz del proyecto: .\stop-services.ps1

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Deteniendo Sistema de Microservicios" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Detener procesos Java relacionados con los microservicios
$processes = Get-Process | Where-Object {
    ($_.ProcessName -eq "java") -and 
    ($_.Path -like "*microservicios-app*" -or 
     $_.CommandLine -like "*EurekaServerApplication*" -or
     $_.CommandLine -like "*CategoriaServiceApplication*" -or
     $_.CommandLine -like "*ProductoServiceApplication*" -or
     $_.CommandLine -like "*ApiGatewayApplication*")
}

if ($processes) {
    Write-Host "`nDeteniendo procesos Java..." -ForegroundColor Yellow
    $processes | ForEach-Object {
        Write-Host "Deteniendo proceso: $($_.Id) - $($_.ProcessName)" -ForegroundColor Yellow
        Stop-Process -Id $_.Id -Force -ErrorAction SilentlyContinue
    }
    Write-Host "`nProcesos detenidos correctamente" -ForegroundColor Green
} else {
    Write-Host "`nNo se encontraron procesos de microservicios ejecutándose" -ForegroundColor Yellow
}

# Detener procesos por puerto
Write-Host "`nVerificando puertos..." -ForegroundColor Yellow

$ports = @(8761, 8080, 8081, 8082)
foreach ($port in $ports) {
    $process = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique
    if ($process) {
        Write-Host "Deteniendo proceso en puerto $port (PID: $process)" -ForegroundColor Yellow
        Stop-Process -Id $process -Force -ErrorAction SilentlyContinue
    }
}

Write-Host "`n========================================" -ForegroundColor Green
Write-Host "Servicios detenidos" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green


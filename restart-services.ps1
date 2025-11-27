# Script para reiniciar todos los servicios del sistema de microservicios
# Ejecutar desde la raíz del proyecto: .\restart-services.ps1

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Reiniciando Sistema de Microservicios" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Ejecutar script de detención
Write-Host "`nDeteniendo servicios..." -ForegroundColor Yellow
& "$PSScriptRoot\stop-services.ps1"

Write-Host "`nEsperando 5 segundos..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Ejecutar script de inicio
Write-Host "`nIniciando servicios..." -ForegroundColor Yellow
& "$PSScriptRoot\start-services.ps1"


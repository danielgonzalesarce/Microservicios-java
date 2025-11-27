# Script para iniciar todos los servicios del sistema de microservicios
# Ejecutar desde la raíz del proyecto: .\start-services.ps1

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Iniciando Sistema de Microservicios" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Cambiar al directorio del proyecto
Set-Location $PSScriptRoot

Write-Host "`n1. Iniciando Eureka Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\eureka-server'; mvn spring-boot:run"
Start-Sleep -Seconds 5

Write-Host "2. Iniciando Categoria Service..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\categoria-service'; mvn spring-boot:run"
Start-Sleep -Seconds 5

Write-Host "3. Iniciando Producto Service..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\producto-service'; mvn spring-boot:run"
Start-Sleep -Seconds 5

Write-Host "4. Iniciando API Gateway..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\api-gateway'; mvn spring-boot:run"
Start-Sleep -Seconds 5

Write-Host "`n========================================" -ForegroundColor Green
Write-Host "Servicios iniciados correctamente" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host "`nEureka Server: http://localhost:8761" -ForegroundColor Cyan
Write-Host "Categoria Service: http://localhost:8081" -ForegroundColor Cyan
Write-Host "Producto Service: http://localhost:8082" -ForegroundColor Cyan
Write-Host "API Gateway: http://localhost:8080" -ForegroundColor Cyan
Write-Host "`nEspera unos segundos para que los servicios se registren en Eureka..." -ForegroundColor Yellow


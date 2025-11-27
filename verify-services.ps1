# Script para verificar que todos los servicios estén ejecutándose
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Verificando Servicios" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

$services = @(
    @{Name="Eureka Server"; Port=8761; Url="http://localhost:8761"},
    @{Name="Categoria Service"; Port=8081; Url="http://localhost:8081/api/categorias"},
    @{Name="Producto Service"; Port=8082; Url="http://localhost:8082/api/productos"},
    @{Name="API Gateway"; Port=8080; Url="http://localhost:8080/api/categorias"}
)

foreach ($service in $services) {
    Write-Host "`nVerificando $($service.Name) en puerto $($service.Port)..." -ForegroundColor Yellow
    try {
        Invoke-WebRequest -Uri $service.Url -Method GET -TimeoutSec 5 -ErrorAction Stop | Out-Null
        Write-Host "✓ $($service.Name) está ejecutándose correctamente" -ForegroundColor Green
    } catch {
        Write-Host "✗ $($service.Name) no está respondiendo: $($_.Exception.Message)" -ForegroundColor Red
    }
}

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "Verificación completada" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan


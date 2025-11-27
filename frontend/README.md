# 🎨 Frontend - Sistema de Gestión de Microservicios

## ✨ Características

- **Diseño Profesional**: Interfaz moderna con gradientes y animaciones suaves
- **Panel de Bienvenida**: Dashboard con estadísticas en tiempo real
- **Datos Mock**: Sistema de fallback automático cuando el backend no está disponible
- **Responsive**: Diseño adaptable a diferentes tamaños de pantalla
- **Validaciones**: Formularios con validación completa

## 🚀 Comandos para Ejecutar

### Instalación (solo primera vez)
```bash
cd frontend
npm install
```

### Ejecutar en modo desarrollo
```bash
npm run dev
```

El frontend se abrirá en: **http://localhost:5173**

### Construir para producción
```bash
npm run build
```

### Previsualizar build de producción
```bash
npm run preview
```

## 📋 Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx      # Panel de bienvenida profesional
│   │   ├── CategoriaList.jsx  # Lista de categorías
│   │   ├── CategoriaForm.jsx  # Formulario de categorías
│   │   ├── ProductoList.jsx   # Lista de productos
│   │   └── ProductoForm.jsx   # Formulario de productos
│   ├── services/
│   │   ├── api.js             # Servicios API con fallback a mock
│   │   └── mockData.js        # Datos de prueba
│   ├── App.jsx                # Componente principal
│   ├── App.css                # Estilos principales
│   └── main.jsx               # Punto de entrada
```

## 🎯 Funcionalidades

### Dashboard
- Estadísticas en tiempo real (categorías, productos, precio promedio)
- Acciones rápidas para navegación
- Información del sistema
- Indicador de modo demo cuando usa datos mock

### Gestión de Categorías
- Listar todas las categorías
- Crear nueva categoría
- Editar categoría existente
- Eliminar categoría

### Gestión de Productos
- Listar todos los productos
- Crear nuevo producto
- Editar producto existente
- Eliminar producto
- Visualizar categoría asociada

## 🔄 Sistema de Fallback

El sistema automáticamente usa datos mock cuando:
- El backend no está disponible
- Hay errores de conexión
- El API Gateway no responde

**Datos Mock Incluidos:**
- 6 categorías de ejemplo
- 8 productos de ejemplo
- Simulación de delay de red

## 🎨 Diseño

- **Colores principales**: Gradientes púrpura/azul (#667eea, #764ba2)
- **Tipografía**: Sistema de fuentes del sistema
- **Animaciones**: Transiciones suaves y efectos hover
- **Tarjetas**: Diseño moderno con sombras y bordes redondeados

## 📱 Responsive

El diseño se adapta automáticamente a:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🔧 Configuración

### Cambiar URL del API Gateway

Edita `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:8080'; // Cambiar aquí
```

### Modificar datos mock

Edita `src/services/mockData.js` para agregar más datos de prueba.

## 🐛 Solución de Problemas

### Puerto 5173 ocupado
```bash
# Encontrar proceso
Get-NetTCPConnection -LocalPort 5173

# Detener proceso
taskkill /PID [PID] /F
```

### Error de módulos
```bash
# Limpiar e reinstalar
Remove-Item -Recurse -Force node_modules
npm install
```

### El frontend no se conecta al backend
- Verifica que el API Gateway esté ejecutándose en el puerto 8080
- El sistema automáticamente usará datos mock si no puede conectar
- Revisa la consola del navegador para más detalles

## 📝 Notas

- El frontend funciona completamente con datos mock si el backend no está disponible
- Las operaciones CRUD funcionan tanto con backend real como con datos mock
- Los datos mock se almacenan en memoria y se reinician al recargar la página

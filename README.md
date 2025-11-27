# Sistema de Microservicios con Spring Cloud

Sistema completo de microservicios desarrollado con Spring Boot, Spring Cloud, Eureka Server y API Gateway. Incluye servicios de Categorías y Productos con comunicación entre microservicios mediante Feign Client. Frontend desarrollado con React y Vite con diseño profesional y sistema de datos mock para desarrollo offline. Integración con PostgreSQL.

## 🏗️ Arquitectura

- **Eureka Server** (Puerto 8761) - Servidor de descubrimiento de servicios
- **Categoria Service** (Puerto 8081) - Gestión de categorías
- **Producto Service** (Puerto 8082) - Gestión de productos con integración a categorías
- **API Gateway** (Puerto 8080) - Punto de entrada único para los microservicios
- **Frontend React** (Puerto 5173) - Interfaz web profesional con datos mock

## 🛠️ Tecnologías

### Backend
- Spring Boot 3.5.8
- Spring Cloud 2025.0.0
- Spring Cloud Netflix Eureka
- Spring Cloud Gateway
- Spring Cloud OpenFeign
- Spring Data JPA
- Hibernate
- PostgreSQL 17
- Lombok
- Maven

### Frontend
- React 19.2.0
- Vite 7.2.5
- React Router DOM 7.9.6
- Axios 1.13.2
- CSS3 con gradientes y animaciones

## 📋 Requisitos

### Backend
- Java 17+
- Maven 3.6+
- PostgreSQL 17

### Frontend
- Node.js 16+
- npm o yarn

## 🚀 Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/danielgonzalesarce/microservicios-spring-cloud-eureka.git
cd microservicios-spring-cloud-eureka
```

2. Crear las bases de datos en PostgreSQL:
```sql
CREATE DATABASE db_categoria;
CREATE DATABASE db_producto;
```

3. Configurar las credenciales de PostgreSQL en `application.properties` de cada servicio.

4. Ejecutar los servicios backend en el siguiente orden:
   - Eureka Server
   - Categoria Service
   - Producto Service
   - API Gateway

5. Ejecutar el frontend:
```bash
cd frontend
npm install
npm run dev
```

El frontend estará disponible en `http://localhost:5173`

## 📡 Endpoints

### Categoria Service
- `GET /api/categorias` - Listar todas las categorías
- `GET /api/categorias/{id}` - Obtener categoría por ID
- `POST /api/categorias` - Crear categoría
- `PUT /api/categorias/{id}` - Actualizar categoría
- `DELETE /api/categorias/{id}` - Eliminar categoría

### Producto Service
- `GET /api/productos` - Listar todos los productos
- `GET /api/productos/{id}` - Obtener producto por ID (incluye categoría)
- `POST /api/productos` - Crear producto
- `PUT /api/productos/{id}` - Actualizar producto
- `DELETE /api/productos/{id}` - Eliminar producto

## 📝 Estructura del Proyecto

```
microservicios-app/
├── eureka-server/          # Servidor de descubrimiento de servicios
├── categoria-service/      # Microservicio de categorías
├── producto-service/       # Microservicio de productos
├── api-gateway/           # Gateway API con CORS y routing
└── frontend/              # Aplicación React con Vite
    ├── src/
    │   ├── components/    # Componentes React
    │   ├── services/      # Servicios API y datos mock
    │   └── App.jsx        # Componente principal
    └── package.json
```

## 🎨 Características del Frontend

- **Dashboard Profesional**: Panel de bienvenida con estadísticas en tiempo real
- **Diseño Moderno**: Interfaz con gradientes, animaciones y efectos hover
- **Datos Mock**: Sistema de fallback automático cuando el backend no está disponible
- **Responsive**: Diseño adaptable a diferentes tamaños de pantalla
- **Validaciones**: Formularios con validación completa
- **CRUD Completo**: Gestión completa de categorías y productos

## 👤 Autor

Daniel Alexander Gonzales Arce

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.


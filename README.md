# Sistema de Microservicios con Spring Cloud

Sistema de microservicios desarrollado con Spring Boot, Spring Cloud, Eureka Server y API Gateway. Incluye servicios de Categorías y Productos con comunicación entre microservicios mediante Feign Client. Integración con PostgreSQL y pruebas con Postman.

## 🏗️ Arquitectura

- **Eureka Server** (Puerto 8761) - Servidor de descubrimiento de servicios
- **Categoria Service** (Puerto 8081) - Gestión de categorías
- **Producto Service** (Puerto 8082) - Gestión de productos con integración a categorías
- **API Gateway** (Puerto 8080) - Punto de entrada único para los microservicios

## 🛠️ Tecnologías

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

## 📋 Requisitos

- Java 17+
- Maven 3.6+
- PostgreSQL 17
- Git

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

4. Ejecutar los servicios en el siguiente orden:
   - Eureka Server
   - Categoria Service
   - Producto Service
   - API Gateway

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
├── eureka-server/
├── categoria-service/
├── producto-service/
└── api-gateway/
```

## 👤 Autor

Daniel Alexander Gonzales Arce

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.


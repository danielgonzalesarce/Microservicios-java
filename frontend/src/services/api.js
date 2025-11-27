import axios from 'axios';
import { mockCategoriaService, mockProductoService } from './mockData';

// Configuración base del API Gateway
const API_BASE_URL = 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000, // Timeout de 5 segundos
});

// Función helper para manejar errores y usar datos mock
const handleError = async (realCall, mockCall) => {
  try {
    return await realCall();
  } catch (error) {
    console.warn('Error al conectar con el backend, usando datos mock:', error.message);
    return await mockCall();
  }
};

// Servicio de Categorías
export const categoriaService = {
  // Listar todas las categorías
  listar: async () => {
    return handleError(
      async () => {
        const response = await api.get('/api/categorias');
        return response.data;
      },
      () => mockCategoriaService.listar()
    );
  },

  // Obtener categoría por ID
  obtenerPorId: async (id) => {
    return handleError(
      async () => {
        const response = await api.get(`/api/categorias/${id}`);
        return response.data;
      },
      () => mockCategoriaService.obtenerPorId(id)
    );
  },

  // Crear categoría
  crear: async (categoria) => {
    return handleError(
      async () => {
        const response = await api.post('/api/categorias', categoria);
        return response.data;
      },
      () => mockCategoriaService.crear(categoria)
    );
  },

  // Actualizar categoría
  actualizar: async (id, categoria) => {
    return handleError(
      async () => {
        const response = await api.put(`/api/categorias/${id}`, categoria);
        return response.data;
      },
      () => mockCategoriaService.actualizar(id, categoria)
    );
  },

  // Eliminar categoría
  eliminar: async (id) => {
    return handleError(
      async () => {
        await api.delete(`/api/categorias/${id}`);
      },
      () => mockCategoriaService.eliminar(id)
    );
  },
};

// Servicio de Productos
export const productoService = {
  // Listar todos los productos
  listar: async () => {
    return handleError(
      async () => {
        const response = await api.get('/api/productos');
        return response.data;
      },
      () => mockProductoService.listar()
    );
  },

  // Obtener producto por ID (incluye categoría)
  obtenerPorId: async (id) => {
    return handleError(
      async () => {
        const response = await api.get(`/api/productos/${id}`);
        return response.data;
      },
      () => mockProductoService.obtenerPorId(id)
    );
  },

  // Crear producto
  crear: async (producto) => {
    return handleError(
      async () => {
        const response = await api.post('/api/productos', producto);
        return response.data;
      },
      () => mockProductoService.crear(producto)
    );
  },

  // Actualizar producto
  actualizar: async (id, producto) => {
    return handleError(
      async () => {
        const response = await api.put(`/api/productos/${id}`, producto);
        return response.data;
      },
      () => mockProductoService.actualizar(id, producto)
    );
  },

  // Eliminar producto
  eliminar: async (id) => {
    return handleError(
      async () => {
        await api.delete(`/api/productos/${id}`);
      },
      () => mockProductoService.eliminar(id)
    );
  },
};

export default api;


// Datos de prueba para usar cuando el backend no está disponible
export const mockCategorias = [
  { id: 1, nombre: 'Electrónica' },
  { id: 2, nombre: 'Ropa y Accesorios' },
  { id: 3, nombre: 'Hogar y Jardín' },
  { id: 4, nombre: 'Deportes y Fitness' },
  { id: 5, nombre: 'Libros y Música' },
  { id: 6, nombre: 'Juguetes y Juegos' },
];

export const mockProductos = [
  { id: 1, nombre: 'Laptop Dell XPS 15', precio: 1299.99, categoriaId: 1 },
  { id: 2, nombre: 'iPhone 15 Pro', precio: 999.00, categoriaId: 1 },
  { id: 3, nombre: 'Camiseta Nike Dri-FIT', precio: 29.99, categoriaId: 2 },
  { id: 4, nombre: 'Sofá Moderno 3 Plazas', precio: 599.99, categoriaId: 3 },
  { id: 5, nombre: 'Bicicleta de Montaña', precio: 449.99, categoriaId: 4 },
  { id: 6, nombre: 'Libro "Clean Code"', precio: 39.99, categoriaId: 5 },
  { id: 7, nombre: 'PlayStation 5', precio: 499.99, categoriaId: 6 },
  { id: 8, nombre: 'Auriculares Sony WH-1000XM5', precio: 399.99, categoriaId: 1 },
];

// Función para simular delay de red
export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Servicio mock que simula llamadas API
export const mockCategoriaService = {
  listar: async () => {
    await delay(500);
    return [...mockCategorias];
  },
  obtenerPorId: async (id) => {
    await delay(300);
    return mockCategorias.find(c => c.id === id) || null;
  },
  crear: async (categoria) => {
    await delay(500);
    const nuevaCategoria = {
      id: mockCategorias.length + 1,
      nombre: categoria.nombre,
    };
    mockCategorias.push(nuevaCategoria);
    return nuevaCategoria;
  },
  actualizar: async (id, categoria) => {
    await delay(500);
    const index = mockCategorias.findIndex(c => c.id === id);
    if (index !== -1) {
      mockCategorias[index] = { ...mockCategorias[index], ...categoria };
      return mockCategorias[index];
    }
    throw new Error('Categoría no encontrada');
  },
  eliminar: async (id) => {
    await delay(500);
    const index = mockCategorias.findIndex(c => c.id === id);
    if (index !== -1) {
      mockCategorias.splice(index, 1);
      return;
    }
    throw new Error('Categoría no encontrada');
  },
};

export const mockProductoService = {
  listar: async () => {
    await delay(500);
    return [...mockProductos];
  },
  obtenerPorId: async (id) => {
    await delay(300);
    const producto = mockProductos.find(p => p.id === id);
    if (!producto) return null;
    const categoria = mockCategorias.find(c => c.id === producto.categoriaId);
    return {
      producto,
      categoria: categoria || null,
    };
  },
  crear: async (producto) => {
    await delay(500);
    const nuevoProducto = {
      id: mockProductos.length + 1,
      nombre: producto.nombre,
      precio: producto.precio,
      categoriaId: producto.categoriaId,
    };
    mockProductos.push(nuevoProducto);
    return nuevoProducto;
  },
  actualizar: async (id, producto) => {
    await delay(500);
    const index = mockProductos.findIndex(p => p.id === id);
    if (index !== -1) {
      mockProductos[index] = { ...mockProductos[index], ...producto };
      return mockProductos[index];
    }
    throw new Error('Producto no encontrado');
  },
  eliminar: async (id) => {
    await delay(500);
    const index = mockProductos.findIndex(p => p.id === id);
    if (index !== -1) {
      mockProductos.splice(index, 1);
      return;
    }
    throw new Error('Producto no encontrado');
  },
};


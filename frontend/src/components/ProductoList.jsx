import { useState, useEffect } from 'react';
import { productoService, categoriaService } from '../services/api';
import ProductoForm from './ProductoForm';

const ProductoList = () => {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingProducto, setEditingProducto] = useState(null);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      setLoading(true);
      setError(null);
      const [productosData, categoriasData] = await Promise.all([
        productoService.listar(),
        categoriaService.listar(),
      ]);
      setProductos(productosData);
      setCategorias(categoriasData);
    } catch (err) {
      setError('Error al cargar los datos: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const getCategoriaNombre = (categoriaId) => {
    const categoria = categorias.find((c) => c.id === categoriaId);
    return categoria ? categoria.nombre : 'Sin categoría';
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Está seguro de eliminar este producto?')) {
      return;
    }

    try {
      await productoService.eliminar(id);
      cargarDatos();
      alert('Producto eliminado exitosamente');
    } catch (err) {
      alert('Error al eliminar el producto: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleEditar = (producto) => {
    setEditingProducto(producto);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingProducto(null);
    cargarDatos();
  };

  if (loading) {
    return <div className="loading">Cargando productos...</div>;
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Gestión de Productos</h1>
        <button onClick={() => setShowForm(true)} className="btn btn-primary">
          Nuevo Producto
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      {showForm && (
        <ProductoForm
          producto={editingProducto}
          categorias={categorias}
          onClose={handleFormClose}
        />
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Categoría</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty">No hay productos registrados</td>
              </tr>
            ) : (
              productos.map((producto) => (
                <tr key={producto.id}>
                  <td>{producto.id}</td>
                  <td>{producto.nombre}</td>
                  <td>${producto.precio?.toFixed(2) || '0.00'}</td>
                  <td>{getCategoriaNombre(producto.categoriaId)}</td>
                  <td>
                    <button
                      onClick={() => handleEditar(producto)}
                      className="btn btn-edit"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleEliminar(producto.id)}
                      className="btn btn-delete"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductoList;


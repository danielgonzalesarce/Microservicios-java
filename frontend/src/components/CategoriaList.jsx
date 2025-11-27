import { useState, useEffect } from 'react';
import { categoriaService } from '../services/api';
import CategoriaForm from './CategoriaForm';

const CategoriaList = () => {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingCategoria, setEditingCategoria] = useState(null);

  useEffect(() => {
    cargarCategorias();
  }, []);

  const cargarCategorias = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await categoriaService.listar();
      setCategorias(data);
    } catch (err) {
      setError('Error al cargar las categorías: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Está seguro de eliminar esta categoría?')) {
      return;
    }

    try {
      await categoriaService.eliminar(id);
      cargarCategorias();
      alert('Categoría eliminada exitosamente');
    } catch (err) {
      alert('Error al eliminar la categoría: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleEditar = (categoria) => {
    setEditingCategoria(categoria);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingCategoria(null);
    cargarCategorias();
  };

  if (loading) {
    return <div className="loading">Cargando categorías...</div>;
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Gestión de Categorías</h1>
        <button onClick={() => setShowForm(true)} className="btn btn-primary">
          Nueva Categoría
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      {showForm && (
        <CategoriaForm
          categoria={editingCategoria}
          onClose={handleFormClose}
        />
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {categorias.length === 0 ? (
              <tr>
                <td colSpan="3" className="empty">No hay categorías registradas</td>
              </tr>
            ) : (
              categorias.map((categoria) => (
                <tr key={categoria.id}>
                  <td>{categoria.id}</td>
                  <td>{categoria.nombre}</td>
                  <td>
                    <button
                      onClick={() => handleEditar(categoria)}
                      className="btn btn-edit"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleEliminar(categoria.id)}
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

export default CategoriaList;


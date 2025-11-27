import { useState, useEffect } from 'react';
import { categoriaService } from '../services/api';

const CategoriaForm = ({ categoria, onClose }) => {
  const [nombre, setNombre] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (categoria) {
      setNombre(categoria.nombre || '');
    }
  }, [categoria]);

  const validate = () => {
    if (!nombre || nombre.trim() === '') {
      setError('El nombre es requerido');
      return false;
    }
    if (nombre.trim().length < 2) {
      setError('El nombre debe tener al menos 2 caracteres');
      return false;
    }
    setError(null);
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    try {
      setLoading(true);
      const categoriaData = { nombre: nombre.trim() };

      if (categoria) {
        await categoriaService.actualizar(categoria.id, categoriaData);
        alert('Categoría actualizada exitosamente');
      } else {
        await categoriaService.crear(categoriaData);
        alert('Categoría creada exitosamente');
      }

      onClose();
    } catch (err) {
      setError('Error al guardar: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>{categoria ? 'Editar Categoría' : 'Nueva Categoría'}</h2>
          <button onClick={onClose} className="btn-close">&times;</button>
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div className="error">{error}</div>}

          <div className="form-group">
            <label htmlFor="nombre">Nombre *</label>
            <input
              type="text"
              id="nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ingrese el nombre de la categoría"
              required
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Guardando...' : categoria ? 'Actualizar' : 'Crear'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CategoriaForm;


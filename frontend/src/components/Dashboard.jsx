import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { categoriaService, productoService } from '../services/api';
import { mockCategoriaService, mockProductoService } from '../services/mockData';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalCategorias: 0,
    totalProductos: 0,
    precioPromedio: 0,
    loading: true,
    usingMock: false,
  });

  useEffect(() => {
    cargarEstadisticas();
  }, []);

  const cargarEstadisticas = async () => {
    try {
      setStats(prev => ({ ...prev, loading: true, usingMock: false }));
      
      // Intentar cargar datos reales
      const [categorias, productos] = await Promise.all([
        categoriaService.listar(),
        productoService.listar(),
      ]);

      const precioPromedio = productos.length > 0
        ? productos.reduce((sum, p) => sum + (p.precio || 0), 0) / productos.length
        : 0;

      setStats({
        totalCategorias: categorias.length,
        totalProductos: productos.length,
        precioPromedio,
        loading: false,
        usingMock: false,
      });
    } catch (error) {
      // Si falla, usar datos mock
      try {
        const [categorias, productos] = await Promise.all([
          mockCategoriaService.listar(),
          mockProductoService.listar(),
        ]);

        const precioPromedio = productos.length > 0
          ? productos.reduce((sum, p) => sum + (p.precio || 0), 0) / productos.length
          : 0;

        setStats({
          totalCategorias: categorias.length,
          totalProductos: productos.length,
          precioPromedio,
          loading: false,
          usingMock: true,
        });
      } catch (mockError) {
        setStats({
          totalCategorias: 0,
          totalProductos: 0,
          precioPromedio: 0,
          loading: false,
          usingMock: false,
        });
      }
    }
  };

  if (stats.loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Cargando estadísticas...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Banner de Bienvenida */}
      <div className="welcome-banner">
        <div className="welcome-content">
          <h1 className="welcome-title">
            <span className="welcome-icon">🚀</span>
            Bienvenido al Sistema de Gestión
          </h1>
          <p className="welcome-subtitle">
            Plataforma profesional para administrar categorías y productos de manera eficiente
          </p>
          {stats.usingMock && (
            <div className="mock-warning">
              <span>⚠️</span> Modo de demostración: Mostrando datos de prueba
            </div>
          )}
        </div>
      </div>

      {/* Tarjetas de Estadísticas */}
      <div className="stats-grid">
        <div className="stat-card stat-card-primary">
          <div className="stat-icon">📁</div>
          <div className="stat-content">
            <h3 className="stat-value">{stats.totalCategorias}</h3>
            <p className="stat-label">Categorías</p>
          </div>
          <Link to="/categorias" className="stat-link">
            Ver todas →
          </Link>
        </div>

        <div className="stat-card stat-card-success">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <h3 className="stat-value">{stats.totalProductos}</h3>
            <p className="stat-label">Productos</p>
          </div>
          <Link to="/productos" className="stat-link">
            Ver todos →
          </Link>
        </div>

        <div className="stat-card stat-card-info">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3 className="stat-value">
              ${stats.precioPromedio.toFixed(2)}
            </h3>
            <p className="stat-label">Precio Promedio</p>
          </div>
        </div>

        <div className="stat-card stat-card-warning">
          <div className="stat-icon">⚡</div>
          <div className="stat-content">
            <h3 className="stat-value">
              {stats.usingMock ? 'Demo' : 'Live'}
            </h3>
            <p className="stat-label">Estado del Sistema</p>
          </div>
        </div>
      </div>

      {/* Acciones Rápidas */}
      <div className="quick-actions">
        <h2 className="section-title">Acciones Rápidas</h2>
        <div className="actions-grid">
          <Link to="/categorias" className="action-card">
            <div className="action-icon">➕</div>
            <h3>Nueva Categoría</h3>
            <p>Crear una nueva categoría de productos</p>
          </Link>

          <Link to="/productos" className="action-card">
            <div className="action-icon">📦</div>
            <h3>Nuevo Producto</h3>
            <p>Agregar un nuevo producto al catálogo</p>
          </Link>

          <Link to="/categorias" className="action-card">
            <div className="action-icon">📋</div>
            <h3>Gestionar Categorías</h3>
            <p>Ver, editar y eliminar categorías</p>
          </Link>

          <Link to="/productos" className="action-card">
            <div className="action-icon">🛍️</div>
            <h3>Gestionar Productos</h3>
            <p>Ver, editar y eliminar productos</p>
          </Link>
        </div>
      </div>

      {/* Información del Sistema */}
      <div className="system-info">
        <h2 className="section-title">Información del Sistema</h2>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Arquitectura:</span>
            <span className="info-value">Microservicios</span>
          </div>
          <div className="info-item">
            <span className="info-label">API Gateway:</span>
            <span className="info-value">Puerto 8080</span>
          </div>
          <div className="info-item">
            <span className="info-label">Service Discovery:</span>
            <span className="info-value">Eureka</span>
          </div>
          <div className="info-item">
            <span className="info-label">Base de Datos:</span>
            <span className="info-value">PostgreSQL</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;


import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import CategoriaList from './components/CategoriaList';
import ProductoList from './components/ProductoList';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/categorias" element={<CategoriaList />} />
            <Route path="/productos" element={<ProductoList />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">MicroServicios</span>
        </Link>
        <div className="nav-links">
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            <span className="nav-icon">🏠</span>
            Dashboard
          </Link>
          <Link 
            to="/categorias" 
            className={`nav-link ${location.pathname === '/categorias' ? 'active' : ''}`}
          >
            <span className="nav-icon">📁</span>
            Categorías
          </Link>
          <Link 
            to="/productos" 
            className={`nav-link ${location.pathname === '/productos' ? 'active' : ''}`}
          >
            <span className="nav-icon">📦</span>
            Productos
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default App;

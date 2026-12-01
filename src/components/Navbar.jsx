import { Link, NavLink } from 'react-router-dom';
import CartWidget from './CartWidget';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="brand-link">
          <h2>TripWise</h2>
        </Link>
      </div>
      <nav className="navbar-links">
        <ul>
          <li>
            <NavLink to="/category/vuelos" className={({ isActive }) => (isActive ? 'active-link' : '')}>
              Vuelos
            </NavLink>
          </li>
          <li>
            <NavLink to="/category/paquetes" className={({ isActive }) => (isActive ? 'active-link' : '')}>
              Paquetes
            </NavLink>
          </li>
          <li>
            <NavLink to="/category/alojamientos" className={({ isActive }) => (isActive ? 'active-link' : '')}>
              Alojamientos
            </NavLink>
          </li>
          <li>
            <NavLink to="/category/excursiones" className={({ isActive }) => (isActive ? 'active-link' : '')}>
              Excursiones
            </NavLink>
          </li>
        </ul>
      </nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {user ? (
          <>
            <span style={{ color: '#e2e8f0', fontSize: '0.85rem' }}>{user.email}</span>
            <button
              onClick={logout}
              style={{ padding: '0.4rem 0.75rem', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem' }}
            >
              Salir
            </button>
          </>
        ) : (
          <Link to="/login" style={{ color: '#38bdf8', textDecoration: 'none', fontWeight: '600', fontSize: '0.9rem' }}>
            Ingresar
          </Link>
        )}
        <CartWidget />
      </div>
    </header>
  );
}

export default Navbar;
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const titles = {
  '/': 'Dashboard',
  '/users': 'Personnel',
  '/products': 'Ambulances',
  '/orders': 'Emergency Requests',
};

function TopNavbar({ onToggle, onLogout, theme, onThemeChange }) {
  const { pathname } = useLocation();
  const title = titles[pathname] || 'RescueFlow';

  useEffect(() => {
    document.title = `${title} | RescueFlow`;
  }, [title]);

  return (
    <header className="d-flex align-items-center gap-3 p-3 bg-body shadow-sm">
      <button className="btn btn-outline-secondary d-lg-none" onClick={onToggle}>☰</button>
      <h1 className="h5 mb-0 me-auto">{title}</h1>
      <span>🔔 <span className="badge bg-danger">3</span></span>
      <span className="d-none d-md-inline">Admin</span>
      <button className="btn btn-outline-secondary btn-sm" onClick={onThemeChange}>
        {theme === 'light' ? '🌙' : '☀️'}
      </button>
      <button className="btn btn-danger btn-sm" onClick={onLogout}>Logout</button>
    </header>
  );
}

export default TopNavbar;
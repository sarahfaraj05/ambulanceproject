import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/users', label: 'Personnel' },
  { to: '/products', label: 'Ambulances' },
  { to: '/orders', label: 'Emergency Requests' },
];

function Sidebar({ open, onClose, onLogout }) {
  return (
    <aside className={`text-white p-3 flex-shrink-0 ${open ? 'd-block' : 'd-none'} d-lg-block`}
      style={{ minWidth: 240, background: '#142437' }}>
      <h4 className="mb-4">🚑 RescueFlow</h4>
      <nav className="nav nav-pills flex-column">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end className="nav-link text-white" onClick={onClose}>
            {link.label}
          </NavLink>
        ))}
        <button className="nav-link text-white text-start" onClick={onLogout}>
          Logout
        </button>
      </nav>
    </aside>
  );
}

export default Sidebar;
import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopNavbar from './components/TopNavbar';
import Dashboard from './pages/Dashboard';
import Personnel from './pages/Personnel';
import Ambulances from './pages/Ambulances';
import EmergencyRequests from './pages/EmergencyRequests';
import Login from './pages/Login';

function App() {
  const [open, setOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(() => localStorage.getItem('loggedIn') !== 'false');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  useEffect(() => {
    localStorage.setItem('loggedIn', loggedIn);
  }, [loggedIn]);

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;

  return (
    <div className="d-lg-flex">
      <Sidebar open={open} onClose={() => setOpen(false)} onLogout={() => setLoggedIn(false)} />
      <div className="flex-grow-1 bg-body-tertiary min-vh-100">
        <TopNavbar
          onToggle={() => setOpen(!open)}
          onLogout={() => setLoggedIn(false)}
          theme={theme}
          onThemeChange={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        />
        <main className="p-3 p-md-4">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/users" element={<Personnel />} />
            <Route path="/products" element={<Ambulances />} />
            <Route path="/orders" element={<EmergencyRequests />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
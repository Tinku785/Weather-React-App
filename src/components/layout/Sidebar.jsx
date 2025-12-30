import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, CloudRain, Map as MapIcon, Heart, Settings, CloudLightning } from 'lucide-react';
import './Layout.css';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { icon: LayoutDashboard, path: '/', label: 'Dashboard' },
    { icon: CloudRain, path: '/forecast', label: 'Forecast' },
    { icon: MapIcon, path: '/maps', label: 'Radar Maps' },
    { icon: Heart, path: '/saved', label: 'Saved Cities' },
    { icon: CloudLightning, path: '/assistant', label: 'Weather AI' },
  ];

  return (
    <nav className="sidebar glass">
      <div className="sidebar-logo">
        <div className="logo-icon flex-center bg-blue-500 shadow-blue-500/50">
          🌤️
        </div>
      </div>

      <div className="nav-links">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={24} />
              <span className="tooltip">{item.label}</span>
            </Link>
          );
        })}
      </div>

      <div className="sidebar-footer">
        <Link to="/settings" className="nav-item">
          <Settings size={24} />
        </Link>
      </div>
    </nav>
  );
};

export default Sidebar;

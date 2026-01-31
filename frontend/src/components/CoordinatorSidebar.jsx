import { NavLink, useNavigate } from 'react-router-dom';
import {
  HiUserGroup,
  HiCalendar,
  HiClipboardList,
  HiUser,
  HiLogout,
  HiMenu,
  HiX
} from 'react-icons/hi';
import { useAuth } from '../contexts/AuthContext';
import './Sidebar.css';

function CoordinatorSidebar({ isOpen, onToggle }) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const menuItems = [
    { path: '/coordinator/dashboard/clubs', icon: HiUserGroup, label: 'Manage Clubs' },
    { path: '/coordinator/dashboard/events', icon: HiCalendar, label: 'Manage Events' },
    { path: '/coordinator/dashboard/registrations', icon: HiClipboardList, label: 'Event Registrations' },
    { path: '/coordinator/dashboard/profile', icon: HiUser, label: 'Profile' }
  ];

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/login');
    }
  };

  return (
    <>
      <div className={`sidebar ${isOpen ? 'open' : 'collapsed'}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-logo">CampusHub</h2>
          <button className="sidebar-toggle" onClick={onToggle}>
            {isOpen ? <HiX size={20} /> : <HiMenu size={20} />}
          </button>
        </div>
        <div className="sidebar-role-badge" style={{ padding: '0 1rem', marginBottom: '0.5rem', fontSize: '12px', color: 'var(--text-secondary)' }}>
          Coordinator
        </div>
        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon className="nav-icon" />
                {isOpen && <span className="nav-label">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <HiLogout className="nav-icon" />
            {isOpen && <span className="nav-label">Logout</span>}
          </button>
        </div>
      </div>
      {!isOpen && <div className="sidebar-overlay" onClick={onToggle} />}
    </>
  );
}

export default CoordinatorSidebar;

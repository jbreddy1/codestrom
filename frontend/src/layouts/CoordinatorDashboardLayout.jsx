import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import CoordinatorSidebar from '../components/CoordinatorSidebar';
import TopNavbar from '../components/TopNavbar';
import './DashboardLayout.css';

function CoordinatorDashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="dashboard-layout">
      <CoordinatorSidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className={`dashboard-main ${!sidebarOpen ? 'sidebar-collapsed' : ''}`}>
        <TopNavbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <div className="dashboard-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default CoordinatorDashboardLayout;

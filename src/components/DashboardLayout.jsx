import React from 'react';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';
import '../assets/Styles/DashboardLayout.css';

const DashboardLayout = () => {
  return (
    <div className="admin-dashboard flex h-screen w-full overflow-hidden">
      <Sidebar />
      <main className="main-content flex-1 flex flex-col overflow-hidden">
        <header className="dashboard-header bg-white shadow-sm py-4 px-6">
          <div className="header-content flex justify-between items-center">
            <div className="user-info flex items-center gap-4">
              <span className="welcome text-gray-700">Welcome, Admin</span>
              <div className="user-avatar w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center">
                <span>A</span>
              </div>
            </div>
          </div>
        </header>
        <div className="content-wrapper flex-1 overflow-auto bg-gray-50 p-0">
          <Outlet />
        </div>
      </main>
    </div>
    
  
    

  );
};

export default DashboardLayout;
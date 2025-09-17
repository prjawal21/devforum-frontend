import React from 'react';
import './AdminPanel.css';

const AdminPanel = () => {
  return (
    <div className="admin-panel">
      <div className="admin-container">
        <h1>Admin Panel</h1>
        <p>Administrative features coming soon!</p>
        
        <div className="admin-sections">
          <div className="admin-card">
            <h2>User Management</h2>
            <p>Manage users, roles, and permissions</p>
          </div>
          
          <div className="admin-card">
            <h2>Content Moderation</h2>
            <p>Review and moderate posts and comments</p>
          </div>
          
          <div className="admin-card">
            <h2>System Settings</h2>
            <p>Configure application settings</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
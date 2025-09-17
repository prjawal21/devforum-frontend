import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>DevForum</h3>
            <p>A community platform for developers to share knowledge and collaborate.</p>
          </div>
          
          <div className="footer-section">
            <h4>Community</h4>
            <ul>
              <li>Guidelines</li>
              <li>Code of Conduct</li>
              <li>Help Center</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Resources</h4>
            <ul>
              <li>API Documentation</li>
              <li>Developer Tools</li>
              <li>Status</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Connect</h4>
            <ul>
              <li>GitHub</li>
              <li>Twitter</li>
              <li>Discord</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 DevForum. Built with React and Spring Boot.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
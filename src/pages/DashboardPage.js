import React, { useState } from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import './DashboardPage.css';

const DashboardPage = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <Box className="dashboard-container">
      <Container maxWidth="xl" className="dashboard-content">
        <Box className="dashboard-header">
          <Box>
            <Typography variant="h4" className="welcome-title">
              Welcome, {user.name || 'User'}!
            </Typography>
            <Typography variant="body1" className="welcome-subtitle">
              You are logged in as {user.role || 'user'}
            </Typography>
          </Box>
          <Button variant="contained" color="error" onClick={handleLogout}>
            Logout
          </Button>
        </Box>

        <Box className="dashboard-main">
          <Typography variant="h5" className="section-title">
            Dashboard
          </Typography>
          <Typography variant="body1" className="section-description">
            Welcome to SmartClass Pro! Your dashboard is ready to use.
          </Typography>
          
          <Box className="features-grid">
            {[
              { title: 'Attendance', icon: '📊', desc: 'Track attendance' },
              { title: 'Classes', icon: '🎓', desc: 'Manage classes' },
              { title: 'Analytics', icon: '📈', desc: 'View analytics' },
              { title: 'Notifications', icon: '🔔', desc: 'Check notifications' },
            ].map((feature, idx) => (
              <Box key={idx} className="feature-card">
                <Box className="feature-icon">{feature.icon}</Box>
                <Typography variant="h6" className="feature-name">
                  {feature.title}
                </Typography>
                <Typography variant="body2" className="feature-desc">
                  {feature.desc}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default DashboardPage;

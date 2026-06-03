import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Chip,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Badge,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import {
  Dashboard,
  ClassOutlined,
  People,
  MenuBook,
  BarChart,
  Schedule,
  Assessment,
  Settings,
  NotificationsActive,
  Search,
  MoreVertOutlined,
  Edit,
  Delete,
  Add,
  PlayArrow,
  CheckCircle,
  Clock,
  School,
} from '@mui/icons-material';
import { LineChart, Line, BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as ChartTooltip, ResponsiveContainer, Legend } from 'recharts';
import './DashboardPage.css';

const DashboardPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [anchorEl, setAnchorEl] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  // Sample data
  const attendanceData = [
    { date: 'Mon', attendance: 92, target: 95 },
    { date: 'Tue', attendance: 88, target: 95 },
    { date: 'Wed', attendance: 94, target: 95 },
    { date: 'Thu', attendance: 91, target: 95 },
    { date: 'Fri', attendance: 96, target: 95 },
  ];

  const performanceData = [
    { subject: 'Math', score: 85 },
    { subject: 'English', score: 78 },
    { subject: 'Science', score: 92 },
    { subject: 'History', score: 88 },
    { subject: 'Art', score: 81 },
  ];

  const liveClasses = [
    { id: 1, subject: 'Mathematics', teacher: 'Dr. Sarah Johnson', students: 32, room: 'Room 101' },
    { id: 2, subject: 'English Literature', teacher: 'Prof. Michael Brown', students: 28, room: 'Room 102' },
    { id: 3, subject: 'Physics', teacher: 'Dr. Emily Watson', students: 25, room: 'Room 103' },
  ];

  const recentActivities = [
    { id: 1, action: 'Assignment Submitted', user: 'John Doe', time: '2 hours ago', status: 'completed' },
    { id: 2, action: 'Attendance Marked', user: 'Class 10-A', time: '1 hour ago', status: 'completed' },
    { id: 3, action: 'New Class Created', user: 'Dr. Sarah', time: '30 minutes ago', status: 'new' },
    { id: 4, action: 'Grade Released', user: 'Physics Exam', time: '15 minutes ago', status: 'completed' },
  ];

  const stats = [
    { label: 'Total Classes', value: '12', icon: '📚', color: '#0066cc' },
    { label: 'Active Students', value: '245', icon: '👥', color: '#00b4d8' },
    { label: 'Avg Attendance', value: '92.3%', icon: '📊', color: '#00d4ff' },
    { label: 'Pending Tasks', value: '8', icon: '✓', color: '#0099ff' },
  ];

  const menuItems = [
    { label: 'Overview', icon: <Dashboard /> },
    { label: 'Live Classes', icon: <ClassOutlined /> },
    { label: 'Attendance', icon: <People /> },
    { label: 'Assignments', icon: <MenuBook /> },
    { label: 'Timetable', icon: <Schedule /> },
    { label: 'Analytics', icon: <BarChart /> },
    { label: 'Reports', icon: <Assessment /> },
    { label: 'Settings', icon: <Settings /> },
  ];

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box className="dashboard-container">
      {/* SIDEBAR */}
      <Box className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <Box className="sidebar-header">
          <School className="sidebar-logo" />
          {sidebarOpen && <Typography className="sidebar-title">SmartClass Pro</Typography>}
        </Box>

        <Box className="sidebar-menu">
          {menuItems.map((item, idx) => (
            <Tooltip key={idx} title={!sidebarOpen ? item.label : ''} placement="right">
              <Box className="sidebar-item">
                <Box className="sidebar-icon">{item.icon}</Box>
                {sidebarOpen && <Typography className="sidebar-label">{item.label}</Typography>}
              </Box>
            </Tooltip>
          ))}
        </Box>
      </Box>

      {/* MAIN CONTENT */}
      <Box className="main-content">
        {/* TOP NAVBAR */}
        <Box className="top-navbar">
          <Box className="navbar-left">
            <IconButton onClick={() => setSidebarOpen(!sidebarOpen)} className="menu-toggle">
              ☰
            </IconButton>
            <Box className="navbar-search">
              <Search className="search-icon" />
              <input type="text" placeholder="Search classes, students, assignments..." />
            </Box>
          </Box>

          <Box className="navbar-right">
            <Tooltip title="Notifications">
              <IconButton className="navbar-icon">
                <Badge badgeContent={3} color="error">
                  <NotificationsActive />
                </Badge>
              </IconButton>
            </Tooltip>

            <Box className="navbar-divider"></Box>

            <IconButton onClick={handleMenuClick} className="profile-button">
              <Avatar
                sx={{ width: 36, height: 36, background: 'linear-gradient(135deg, #0066cc, #00b4d8)' }}
              >
                AD
              </Avatar>
            </IconButton>

            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
              <MenuItem>Profile Settings</MenuItem>
              <MenuItem>Account Preferences</MenuItem>
              <MenuItem>Logout</MenuItem>
            </Menu>
          </Box>
        </Box>

        {/* CONTENT AREA */}
        <Container maxWidth="xl" className="dashboard-content">
          {/* HERO HEADER */}
          <Box className="hero-header">
            <Box>
              <Typography className="welcome-text">Welcome back, Admin</Typography>
              <Typography className="date-text">Tuesday, June 3, 2024 • 9:45 AM</Typography>
            </Box>
            <Box className="header-buttons">
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => setOpenDialog(true)}
                className="btn-primary"
              >
                Create New Class
              </Button>
              <Button variant="outlined" className="btn-secondary">
                View Reports
              </Button>
            </Box>
          </Box>

          {/* STATS CARDS */}
          <Grid container spacing={2.5} sx={{ mb: 4 }}>
            {stats.map((stat, idx) => (
              <Grid item xs={12} sm={6} md={3} key={idx}>
                <Card className="stat-card" style={{ borderTopColor: stat.color }}>
                  <CardContent>
                    <Box className="stat-icon">{stat.icon}</Box>
                    <Typography className="stat-value">{stat.value}</Typography>
                    <Typography className="stat-label">{stat.label}</Typography>
                    <LinearProgress
                      variant="determinate"
                      value={Math.random() * 100}
                      sx={{ mt: 1.5, height: 4, borderRadius: 2, backgroundColor: '#f0f0f0' }}
                    />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* MAIN GRID */}
          <Grid container spacing={3}>
            {/* LEFT COLUMN */}
            <Grid item xs={12} md={8}>
              {/* LIVE CLASSES SECTION */}
              <Card className="section-card">
                <Box className="section-header">
                  <Typography className="section-title">Live Classes Now</Typography>
                  <Button size="small" variant="text">
                    View All
                  </Button>
                </Box>

                <Grid container spacing={2}>
                  {liveClasses.map((cls, idx) => (
                    <Grid item xs={12} key={idx}>
                      <Box className="live-class-item">
                        <Box className="live-indicator"></Box>
                        <Box className="class-info">
                          <Typography className="class-subject">{cls.subject}</Typography>
                          <Typography className="class-teacher">{cls.teacher}</Typography>
                          <Box className="class-meta">
                            <Chip
                              size="small"
                              label={`${cls.students} Students`}
                              variant="outlined"
                              sx={{ mr: 1 }}
                            />
                            <Chip size="small" label={cls.room} variant="filled" />
                          </Box>
                        </Box>
                        <Button
                          variant="contained"
                          size="small"
                          startIcon={<PlayArrow />}
                          className="btn-join"
                        >
                          Join Now
                        </Button>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Card>

              {/* ATTENDANCE CHART */}
              <Card className="section-card" sx={{ mt: 3 }}>
                <Box className="section-header">
                  <Typography className="section-title">Weekly Attendance Trend</Typography>
                </Box>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" stroke="#999" />
                    <YAxis stroke="#999" />
                    <ChartTooltip
                      contentStyle={{
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        border: '1px solid #ddd',
                        borderRadius: 8,
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="attendance"
                      stroke="#0066cc"
                      strokeWidth={3}
                      dot={{ fill: '#0066cc', r: 5 }}
                      activeDot={{ r: 7 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="target"
                      stroke="#ccc"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              {/* PERFORMANCE CHART */}
              <Card className="section-card" sx={{ mt: 3 }}>
                <Box className="section-header">
                  <Typography className="section-title">Student Performance by Subject</Typography>
                </Box>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsBarChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="subject" stroke="#999" />
                    <YAxis stroke="#999" />
                    <ChartTooltip
                      contentStyle={{
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        border: '1px solid #ddd',
                        borderRadius: 8,
                      }}
                    />
                    <Bar
                      dataKey="score"
                      fill="url(#gradientBar)"
                      radius={[8, 8, 0, 0]}
                    />
                    <defs>
                      <linearGradient id="gradientBar" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0066cc" />
                        <stop offset="100%" stopColor="#00b4d8" />
                      </linearGradient>
                    </defs>
                  </RechartsBarChart>
                </ResponsiveContainer>
              </Card>
            </Grid>

            {/* RIGHT COLUMN */}
            <Grid item xs={12} md={4}>
              {/* QUICK ACTIONS */}
              <Card className="section-card">
                <Typography className="section-title" sx={{ mb: 2 }}>
                  Quick Actions
                </Typography>
                <Box className="quick-actions">
                  <Button fullWidth variant="contained" className="action-btn" startIcon={<CheckCircle />}>
                    Mark Attendance
                  </Button>
                  <Button fullWidth variant="outlined" className="action-btn" startIcon={<MenuBook />}>
                    Assign Homework
                  </Button>
                  <Button fullWidth variant="outlined" className="action-btn" startIcon={<Assessment />}>
                    Generate Report
                  </Button>
                  <Button fullWidth variant="outlined" className="action-btn" startIcon={<People />}>
                    Message Class
                  </Button>
                </Box>
              </Card>

              {/* UPCOMING SCHEDULE */}
              <Card className="section-card" sx={{ mt: 3 }}>
                <Box className="section-header">
                  <Typography className="section-title">Today's Schedule</Typography>
                </Box>
                <Box className="schedule-items">
                  {[
                    { time: '10:00 AM', class: 'Math - Class 10-A', room: 'Room 101' },
                    { time: '11:30 AM', class: 'Physics - Class 10-B', room: 'Room 102' },
                    { time: '1:00 PM', class: 'Chemistry Lab', room: 'Lab 1' },
                    { time: '3:00 PM', class: 'English - Class 9-C', room: 'Room 105' },
                  ].map((item, idx) => (
                    <Box key={idx} className="schedule-item">
                      <Clock className="schedule-icon" />
                      <Box>
                        <Typography className="schedule-time">{item.time}</Typography>
                        <Typography className="schedule-class">{item.class}</Typography>
                        <Typography className="schedule-room">{item.room}</Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Card>

              {/* RECENT ACTIVITY */}
              <Card className="section-card" sx={{ mt: 3 }}>
                <Box className="section-header">
                  <Typography className="section-title">Recent Activity</Typography>
                </Box>
                <Box className="activity-feed">
                  {recentActivities.map((activity, idx) => (
                    <Box key={idx} className="activity-item">
                      <Box
                        className={`activity-status ${activity.status}`}
                        sx={{
                          backgroundColor:
                            activity.status === 'completed' ? '#4caf50' : '#ff9800',
                        }}
                      ></Box>
                      <Box className="activity-details">
                        <Typography className="activity-action">{activity.action}</Typography>
                        <Typography className="activity-user">{activity.user}</Typography>
                      </Box>
                      <Typography className="activity-time">{activity.time}</Typography>
                    </Box>
                  ))}
                </Box>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* CREATE CLASS DIALOG */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, color: '#001a4d' }}>Create New Class</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <TextField fullWidth label="Class Name" variant="outlined" margin="normal" />
          <TextField fullWidth label="Subject" variant="outlined" margin="normal" />
          <TextField fullWidth label="Teacher Name" variant="outlined" margin="normal" />
          <TextField fullWidth label="Room Number" variant="outlined" margin="normal" />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={() => setOpenDialog(false)}
            sx={{ background: 'linear-gradient(90deg, #0066cc, #00b4d8)' }}
          >
            Create Class
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DashboardPage;

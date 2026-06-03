import React, { useState } from 'react';
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
  Card,
  Alert,
  CircularProgress,
  InputAdornment,
  IconButton,
  Tab,
  Tabs,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Divider,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Person,
  School,
  CheckCircle,
} from '@mui/icons-material';
import axios from 'axios';
import './LoginPage.css';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`auth-tabpanel-${index}`}
      aria-labelledby={`auth-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

const LoginPage = () => {
  const [tabValue, setTabValue] = useState(0);

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Signup state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [signupRole, setSignupRole] = useState('student');
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showSignupConfirmPassword, setShowSignupConfirmPassword] = useState(false);

  // Common state
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setError('');
    setSuccess('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (!loginEmail || !loginPassword) {
        setError('Please fill in all fields');
        setLoading(false);
        return;
      }

      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/auth/login`,
        { email: loginEmail, password: loginPassword }
      );

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      setSuccess('Login successful! Redirecting...');
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (!signupName || !signupEmail || !signupPassword || !signupConfirmPassword) {
        setError('Please fill in all fields');
        setLoading(false);
        return;
      }

      if (signupPassword.length < 6) {
        setError('Password must be at least 6 characters');
        setLoading(false);
        return;
      }

      if (signupPassword !== signupConfirmPassword) {
        setError('Passwords do not match');
        setLoading(false);
        return;
      }

      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/auth/register`,
        {
          name: signupName,
          email: signupEmail,
          password: signupPassword,
          role: signupRole,
        }
      );

      setSuccess('Account created successfully! Please login to continue.');
      setSignupName('');
      setSignupEmail('');
      setSignupPassword('');
      setSignupConfirmPassword('');
      setSignupRole('student');

      setTimeout(() => {
        setTabValue(0);
        setSuccess('');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="login-page-container">
      <Box className="background-decoration">
        <Box className="gradient-blob blob-1"></Box>
        <Box className="gradient-blob blob-2"></Box>
        <Box className="gradient-blob blob-3"></Box>
      </Box>

      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center" minHeight="100vh">
          {/* Left Section - Feature Highlights */}
          <Grid item xs={12} md={6} className="left-section">
            <Box className="feature-container">
              <Box className="feature-header">
                <School className="feature-icon" />
                <Typography variant="h3" className="feature-title">
                  SmartClass Pro
                </Typography>
                <Typography variant="body1" className="feature-subtitle">
                  Intelligent Smart Classroom Management System
                </Typography>
              </Box>

              <Divider sx={{ my: 4, opacity: 0.3 }} />

              <Box className="features-list">
                {[
                  { icon: '🎓', title: 'Smart Attendance', desc: 'Automated attendance tracking with facial recognition' },
                  { icon: '📊', title: 'Advanced Analytics', desc: 'Real-time performance insights and trends' },
                  { icon: '🔔', title: 'Instant Notifications', desc: 'Real-time alerts and emergency broadcasts' },
                  { icon: '🤖', title: 'AI Assistant', desc: 'Intelligent chatbot for learning support' },
                ].map((feature, idx) => (
                  <Box key={idx} className="feature-item">
                    <Box className="feature-icon-box">{feature.icon}</Box>
                    <Box>
                      <Typography className="feature-item-title">{feature.title}</Typography>
                      <Typography className="feature-item-desc">{feature.desc}</Typography>
                    </Box>
                  </Box>
                ))}
              </Box>

              <Box className="testimonial-section">
                <Typography variant="body2" className="testimonial-text">
                  "SmartClass Pro has transformed how we manage our classrooms. The analytics and automation features have saved us hours of work every week."
                </Typography>
                <Typography variant="caption" className="testimonial-author">
                  — Dr. Sarah Johnson, Education Director
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Right Section - Auth Card */}
          <Grid item xs={12} md={6}>
            <Container maxWidth="sm">
              <Card className="auth-card" elevation={0}>
                <Box className="auth-header">
                  <Box className="header-decoration">
                    <Box className="gradient-circle circle-1"></Box>
                    <Box className="gradient-circle circle-2"></Box>
                  </Box>
                  <School className="auth-header-icon" />
                  <Typography variant="h4" className="auth-title">
                    Welcome Back
                  </Typography>
                  <Typography variant="body2" className="auth-subtitle">
                    Access your SmartClass Pro account
                  </Typography>
                </Box>

                <Box sx={{ borderBottom: 1, borderColor: '#f0f0f0' }}>
                  <Tabs
                    value={tabValue}
                    onChange={handleTabChange}
                    aria-label="auth-tabs"
                    variant="fullWidth"
                    sx={{
                      '& .MuiTab-root': {
                        fontWeight: 600,
                        fontSize: '0.95rem',
                        textTransform: 'none',
                        color: '#666',
                        transition: 'all 0.3s ease',
                        '&.Mui-selected': {
                          color: '#0066cc',
                        },
                      },
                      '& .MuiTabs-indicator': {
                        background: 'linear-gradient(90deg, #0066cc 0%, #00b4d8 100%)',
                        height: 3,
                        borderRadius: '3px 3px 0 0',
                      },
                    }}
                  >
                    <Tab label="Sign In" id="auth-tab-0" aria-controls="auth-tabpanel-0" />
                    <Tab label="Create Account" id="auth-tab-1" aria-controls="auth-tabpanel-1" />
                  </Tabs>
                </Box>

                {error && (
                  <Alert
                    severity="error"
                    sx={{
                      mx: 2.5,
                      mt: 2.5,
                      borderRadius: 2,
                      border: '1px solid #ffebee',
                      animation: 'slideDown 0.3s ease-out',
                    }}
                  >
                    {error}
                  </Alert>
                )}

                {success && (
                  <Alert
                    severity="success"
                    icon={<CheckCircle />}
                    sx={{
                      mx: 2.5,
                      mt: 2.5,
                      borderRadius: 2,
                      border: '1px solid #e8f5e9',
                      animation: 'slideDown 0.3s ease-out',
                    }}
                  >
                    {success}
                  </Alert>
                )}

                <TabPanel value={tabValue} index={0}>
                  <Box component="form" onSubmit={handleLogin} sx={{ px: 2.5, pb: 2.5 }}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      margin="normal"
                      variant="outlined"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Email sx={{ color: '#0066cc', mr: 1 }} />
                          </InputAdornment>
                        ),
                      }}
                      placeholder="you@example.com"
                      className="auth-input"
                    />
                    <TextField
                      fullWidth
                      label="Password"
                      type={showLoginPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      margin="normal"
                      variant="outlined"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Lock sx={{ color: '#0066cc', mr: 1 }} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowLoginPassword(!showLoginPassword)}
                              edge="end"
                              className="password-toggle"
                            >
                              {showLoginPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      placeholder="Enter your password"
                      className="auth-input"
                    />

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', my: 2 }}>
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#0066cc',
                          cursor: 'pointer',
                          fontWeight: 500,
                          '&:hover': { textDecoration: 'underline' },
                        }}
                      >
                        Forgot password?
                      </Typography>
                    </Box>

                    <Button
                      fullWidth
                      variant="contained"
                      type="submit"
                      sx={{
                        mt: 2,
                        py: 1.6,
                        fontSize: '1rem',
                        fontWeight: 600,
                        background: 'linear-gradient(90deg, #0066cc 0%, #00b4d8 100%)',
                        boxShadow: '0 8px 24px rgba(0, 102, 204, 0.3)',
                        textTransform: 'none',
                        borderRadius: 1.5,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          boxShadow: '0 12px 32px rgba(0, 102, 204, 0.4)',
                          transform: 'translateY(-2px)',
                        },
                        '&:disabled': {
                          opacity: 0.7,
                        },
                      }}
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <CircularProgress size={20} sx={{ mr: 1, color: 'white' }} />
                          Signing in...
                        </>
                      ) : (
                        'Sign In'
                      )}
                    </Button>

                    <Typography variant="body2" align="center" sx={{ mt: 3, color: '#666' }}>
                      Don't have an account?{' '}
                      <Typography
                        component="span"
                        onClick={() => setTabValue(1)}
                        sx={{
                          color: '#0066cc',
                          fontWeight: 600,
                          cursor: 'pointer',
                          '&:hover': { textDecoration: 'underline' },
                        }}
                      >
                        Create one
                      </Typography>
                    </Typography>
                  </Box>
                </TabPanel>

                <TabPanel value={tabValue} index={1}>
                  <Box component="form" onSubmit={handleSignup} sx={{ px: 2.5, pb: 2.5 }}>
                    <TextField
                      fullWidth
                      label="Full Name"
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      margin="normal"
                      variant="outlined"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Person sx={{ color: '#0066cc', mr: 1 }} />
                          </InputAdornment>
                        ),
                      }}
                      placeholder="John Doe"
                      className="auth-input"
                    />
                    <TextField
                      fullWidth
                      label="Email Address"
                      type="email"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      margin="normal"
                      variant="outlined"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Email sx={{ color: '#0066cc', mr: 1 }} />
                          </InputAdornment>
                        ),
                      }}
                      placeholder="you@example.com"
                      className="auth-input"
                    />
                    <FormControl fullWidth margin="normal" variant="outlined">
                      <InputLabel>Role</InputLabel>
                      <Select
                        value={signupRole}
                        onChange={(e) => setSignupRole(e.target.value)}
                        label="Role"
                        sx={{ borderRadius: 1.5 }}
                      >
                        <MenuItem value="student">Student</MenuItem>
                        <MenuItem value="teacher">Teacher</MenuItem>
                        <MenuItem value="admin">Administrator</MenuItem>
                      </Select>
                    </FormControl>
                    <TextField
                      fullWidth
                      label="Password"
                      type={showSignupPassword ? 'text' : 'password'}
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      margin="normal"
                      variant="outlined"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Lock sx={{ color: '#0066cc', mr: 1 }} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowSignupPassword(!showSignupPassword)}
                              edge="end"
                              className="password-toggle"
                            >
                              {showSignupPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      placeholder="At least 6 characters"
                      className="auth-input"
                    />
                    <TextField
                      fullWidth
                      label="Confirm Password"
                      type={showSignupConfirmPassword ? 'text' : 'password'}
                      value={signupConfirmPassword}
                      onChange={(e) => setSignupConfirmPassword(e.target.value)}
                      margin="normal"
                      variant="outlined"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Lock sx={{ color: '#0066cc', mr: 1 }} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowSignupConfirmPassword(!showSignupConfirmPassword)}
                              edge="end"
                              className="password-toggle"
                            >
                              {showSignupConfirmPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      placeholder="Confirm your password"
                      className="auth-input"
                    />
                    <Button
                      fullWidth
                      variant="contained"
                      type="submit"
                      sx={{
                        mt: 3,
                        py: 1.6,
                        fontSize: '1rem',
                        fontWeight: 600,
                        background: 'linear-gradient(90deg, #0066cc 0%, #00b4d8 100%)',
                        boxShadow: '0 8px 24px rgba(0, 102, 204, 0.3)',
                        textTransform: 'none',
                        borderRadius: 1.5,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          boxShadow: '0 12px 32px rgba(0, 102, 204, 0.4)',
                          transform: 'translateY(-2px)',
                        },
                        '&:disabled': {
                          opacity: 0.7,
                        },
                      }}
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <CircularProgress size={20} sx={{ mr: 1, color: 'white' }} />
                          Creating Account...
                        </>
                      ) : (
                        'Create Account'
                      )}
                    </Button>

                    <Typography variant="body2" align="center" sx={{ mt: 3, color: '#666' }}>
                      Already have an account?{' '}
                      <Typography
                        component="span"
                        onClick={() => setTabValue(0)}
                        sx={{
                          color: '#0066cc',
                          fontWeight: 600,
                          cursor: 'pointer',
                          '&:hover': { textDecoration: 'underline' },
                        }}
                      >
                        Sign in
                      </Typography>
                    </Typography>
                  </Box>
                </TabPanel>
              </Card>

              <Typography variant="body2" align="center" sx={{ mt: 3, color: '#999' }}>
                © 2024 SmartClass Pro. All rights reserved.
              </Typography>
            </Container>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default LoginPage;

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

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      setSuccess('Account created successfully! Redirecting...');

      setTimeout(() => {
        navigate('/');
      }, 1500);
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
                  { icon: '🎓', title: 'Smart Attendance', desc: 'Automated attendance tracking' },
                  { icon: '📊', title: 'Advanced Analytics', desc: 'Real-time performance insights' },
                  { icon: '🔔', title: 'Instant Notifications', desc: 'Real-time alerts' },
                  { icon: '🤖', title: 'AI Assistant', desc: 'Intelligent chatbot support' },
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
            </Box>
          </Grid>

          {/* Right Section - Auth Card */}
          <Grid item xs={12} md={6}>
            <Container maxWidth="sm">
              <Card className="auth-card" elevation={0}>
                <Box className="auth-header">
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
                  >
                    <Tab label="Sign In" id="auth-tab-0" aria-controls="auth-tabpanel-0" />
                    <Tab label="Create Account" id="auth-tab-1" aria-controls="auth-tabpanel-1" />
                  </Tabs>
                </Box>

                {error && (
                  <Alert severity="error" sx={{ mx: 2.5, mt: 2.5, borderRadius: 2 }}>
                    {error}
                  </Alert>
                )}

                {success && (
                  <Alert severity="success" icon={<CheckCircle />} sx={{ mx: 2.5, mt: 2.5, borderRadius: 2 }}>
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
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Email sx={{ color: '#0066cc', mr: 1 }} />
                          </InputAdornment>
                        ),
                      }}
                      placeholder="you@example.com"
                    />
                    <TextField
                      fullWidth
                      label="Password"
                      type={showLoginPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      margin="normal"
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
                            >
                              {showLoginPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      placeholder="Enter your password"
                    />

                    <Button
                      fullWidth
                      variant="contained"
                      type="submit"
                      sx={{
                        mt: 2,
                        py: 1.6,
                        background: 'linear-gradient(90deg, #0066cc 0%, #00b4d8 100%)',
                      }}
                      disabled={loading}
                    >
                      {loading ? <CircularProgress size={20} sx={{ mr: 1, color: 'white' }} /> : 'Sign In'}
                    </Button>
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
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Person sx={{ color: '#0066cc', mr: 1 }} />
                          </InputAdornment>
                        ),
                      }}
                      placeholder="John Doe"
                    />
                    <TextField
                      fullWidth
                      label="Email Address"
                      type="email"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      margin="normal"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Email sx={{ color: '#0066cc', mr: 1 }} />
                          </InputAdornment>
                        ),
                      }}
                      placeholder="you@example.com"
                    />
                    <FormControl fullWidth margin="normal">
                      <InputLabel>Role</InputLabel>
                      <Select value={signupRole} onChange={(e) => setSignupRole(e.target.value)} label="Role">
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
                            >
                              {showSignupPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      placeholder="At least 6 characters"
                    />
                    <TextField
                      fullWidth
                      label="Confirm Password"
                      type={showSignupConfirmPassword ? 'text' : 'password'}
                      value={signupConfirmPassword}
                      onChange={(e) => setSignupConfirmPassword(e.target.value)}
                      margin="normal"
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
                            >
                              {showSignupConfirmPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      placeholder="Confirm your password"
                    />
                    <Button
                      fullWidth
                      variant="contained"
                      type="submit"
                      sx={{
                        mt: 3,
                        py: 1.6,
                        background: 'linear-gradient(90deg, #0066cc 0%, #00b4d8 100%)',
                      }}
                      disabled={loading}
                    >
                      {loading ? <CircularProgress size={20} sx={{ mr: 1, color: 'white' }} /> : 'Create Account'}
                    </Button>
                  </Box>
                </TabPanel>
              </Card>
            </Container>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default LoginPage;

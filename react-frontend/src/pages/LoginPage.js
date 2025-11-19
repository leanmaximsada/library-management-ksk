import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getTranslation } from '../translations';

const LoginPage = () => {
  const { login, authLoading } = useAuth();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = (path) => getTranslation(language, path);

  const [form, setForm] = useState({
    identifier: '',
    password: '',
  });
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    const result = await login(form.identifier, form.password);
    if (!result.success) {
      setError(result.message || t('auth.loginError'));
      return;
    }
    navigate('/', { replace: true });
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #1e88e5 0%, #1565c0 100%)',
        padding: 2,
      }}
    >
      <Paper
      elevation={6}
      sx={{
        width: '100%',
        maxWidth: 420,
        padding: 4,
        borderRadius: 3,
        textAlign: 'center',
      }}
      >
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            backgroundColor: 'primary.light',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginX: 'auto',
            marginBottom: 2,
          }}
        >
          <LockOutlinedIcon color="primary" fontSize="large" />
        </Box>

        <Typography variant="h5" fontWeight={600} gutterBottom>
          {t('auth.welcome')}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          {t('auth.subtitle')}
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label={t('auth.usernameOrEmail')}
            name="identifier"
            value={form.identifier}
            onChange={handleChange}
            margin="normal"
            autoComplete="username"
            required
          />
          <TextField
            fullWidth
            label={t('auth.password')}
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            margin="normal"
            autoComplete="current-password"
            required
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={authLoading}
            sx={{ mt: 3 }}
          >
            {authLoading ? <CircularProgress size={24} color="inherit" /> : t('auth.login')}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default LoginPage;



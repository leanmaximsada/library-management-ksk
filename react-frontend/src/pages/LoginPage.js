import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getTranslation } from '../translations';
import api from '../config/api';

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
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [resetForm, setResetForm] = useState({
    identifier: '',
    phoneNumber: '',
    code: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [resetStep, setResetStep] = useState('request');
  const [resetFeedback, setResetFeedback] = useState(null);
  const [resetLoading, setResetLoading] = useState(false);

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

  const openResetDialog = () => {
    setResetDialogOpen(true);
    setResetForm((prev) => ({
      identifier: form.identifier || prev.identifier,
      phoneNumber: '',
      code: '',
      newPassword: '',
      confirmPassword: '',
    }));
    setResetStep('request');
    setResetFeedback(null);
  };

  const closeResetDialog = () => {
    setResetDialogOpen(false);
    setResetLoading(false);
  };

  const handleResetFormChange = (field, value) => {
    setResetForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSendResetCode = async () => {
    if (!resetForm.identifier || !resetForm.phoneNumber) {
      setResetFeedback({ type: 'error', message: t('auth.resetValidationError') });
      return;
    }
    setResetLoading(true);
    setResetFeedback(null);
    try {
      await api.post('/auth/forgot-password/request', {
        identifier: resetForm.identifier,
        phoneNumber: resetForm.phoneNumber,
      });
      setResetStep('verify');
      setResetFeedback({ type: 'success', message: t('auth.resetCodeSent') });
    } catch (apiError) {
      const message = apiError.response?.data?.message || t('auth.resetCodeError');
      setResetFeedback({ type: 'error', message });
    } finally {
      setResetLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!resetForm.code || !resetForm.newPassword) {
      setResetFeedback({ type: 'error', message: t('auth.resetValidationError') });
      return;
    }

    if (resetForm.newPassword !== resetForm.confirmPassword) {
      setResetFeedback({ type: 'error', message: t('auth.passwordMismatch') });
      return;
    }

    setResetLoading(true);
    setResetFeedback(null);

    try {
      await api.post('/auth/forgot-password/reset', {
        identifier: resetForm.identifier,
        code: resetForm.code,
        newPassword: resetForm.newPassword,
      });
      setResetStep('complete');
      setResetFeedback({ type: 'success', message: t('auth.resetSuccess') });
    } catch (apiError) {
      const message = apiError.response?.data?.message || t('auth.resetFailure');
      setResetFeedback({ type: 'error', message });
    } finally {
      setResetLoading(false);
    }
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
          <Box sx={{ textAlign: 'right', mt: 1 }}>
            <Button
              size="small"
              onClick={openResetDialog}
              sx={{ textTransform: 'none' }}
            >
              {t('auth.forgotPassword')}
            </Button>
          </Box>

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

      <Dialog open={resetDialogOpen} onClose={closeResetDialog} maxWidth="xs" fullWidth>
        <DialogTitle>{t('auth.forgotPasswordTitle')}</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {resetStep === 'request' ? t('auth.resetInstructions') : t('auth.resetCodeInstructions')}
          </Typography>
          {resetFeedback && (
            <Alert severity={resetFeedback.type} sx={{ mb: 2 }}>
              {resetFeedback.message}
            </Alert>
          )}
          <Stack spacing={2}>
            <TextField
              label={t('auth.usernameOrEmail')}
              value={resetForm.identifier}
              onChange={(e) => handleResetFormChange('identifier', e.target.value)}
              fullWidth
              disabled={resetStep !== 'request'}
            />
            <TextField
              label={t('auth.phoneNumber')}
              value={resetForm.phoneNumber}
              onChange={(e) => handleResetFormChange('phoneNumber', e.target.value)}
              fullWidth
              disabled={resetStep !== 'request'}
            />
            {resetStep !== 'request' && (
              <>
                <TextField
                  label={t('auth.resetCodeLabel')}
                  value={resetForm.code}
                  onChange={(e) => handleResetFormChange('code', e.target.value)}
                  fullWidth
                  disabled={resetStep === 'complete'}
                />
                <TextField
                  label={t('auth.newPassword')}
                  type="password"
                  value={resetForm.newPassword}
                  onChange={(e) => handleResetFormChange('newPassword', e.target.value)}
                  fullWidth
                  disabled={resetStep === 'complete'}
                />
                <TextField
                  label={t('auth.confirmPassword')}
                  type="password"
                  value={resetForm.confirmPassword}
                  onChange={(e) => handleResetFormChange('confirmPassword', e.target.value)}
                  fullWidth
                  disabled={resetStep === 'complete'}
                />
              </>
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeResetDialog}>
            {resetStep === 'complete' ? t('common.close') : t('common.cancel')}
          </Button>
          {resetStep !== 'complete' && (
            <Button
              variant="contained"
              onClick={resetStep === 'request' ? handleSendResetCode : handleResetPassword}
              disabled={resetLoading}
            >
              {resetLoading ? (
                <CircularProgress size={20} color="inherit" />
              ) : resetStep === 'request' ? (
                t('auth.sendCode')
              ) : (
                t('auth.resetPassword')
              )}
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default LoginPage;



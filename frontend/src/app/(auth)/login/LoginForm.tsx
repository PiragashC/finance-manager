"use client";

import React, { useState } from 'react';
import { Link as MuiLink } from '@mui/material';
import Link from 'next/link';
import { useForm, FieldErrors } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { CommonButton, CommonTextField, CommonBox, CommonTypography, CommonLogo } from '../../../components/common';
import { login } from '../../../services/authService';
import { useAuth } from '../../../contexts/AuthContext';
import { useSnackbar } from '../../../components/common/CommonSnackbar';
import { loginSchema } from '../../../schemas/auth.schema';
import { LoginFormData } from '../../../types/auth';

export default function LoginForm() {
  const t = useTranslations('Auth');
  const tCommon = useTranslations('Common');
  const [loading, setLoading] = useState(false);
  const { loginState } = useAuth();
  const { showSnackbar } = useSnackbar();

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' }
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setLoading(true);
      const user = await login(data);
      loginState(user);
      showSnackbar('Log in successful!', 'success');
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      showSnackbar(error.response?.data?.message || 'Login failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const onError = (errors: FieldErrors<LoginFormData>) => {
    const firstError = Object.values(errors)[0];
    if (firstError?.message && typeof firstError.message === 'string') {
      showSnackbar(firstError.message, 'error');
    } else {
      showSnackbar('Please check the highlighted errors', 'error');
    }
  };

  return (
    <CommonBox sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <CommonBox sx={{ p: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CommonLogo size={60} />
      </CommonBox>
      <CommonTypography component="h2" variant="h6" sx={{ mb: 3 }}>
        {t('loginSubtitle')}
      </CommonTypography>
      
      <CommonBox component="form" noValidate onSubmit={handleSubmit(onSubmit, onError)} sx={{ mt: 1, width: '100%' }}>
        <CommonTextField
          label={tCommon('email')}
          type="email"
          {...register('email')}
          error={!!errors.email}
          helperText={errors.email?.message}
        />
        <CommonTextField
          label={tCommon('password')}
          type="password"
          {...register('password')}
          error={!!errors.password}
          helperText={errors.password?.message}
        />
        <CommonButton
          type="submit"
          fullWidth
          variant="contained"
          sx={{ mt: 3, mb: 2, py: 1.5 }}
          label={t('loginButton')}
          loading={loading}
        />
        <CommonBox textAlign="center">
          <CommonTypography variant="body2">
            {t('noAccount')}
            {" "}
            <MuiLink component={Link} href="/register" variant="body2" sx={{ fontWeight: 'bold' }}>
              {t('registerButton')}
            </MuiLink>
          </CommonTypography>
        </CommonBox>
      </CommonBox>
    </CommonBox>
  );
}

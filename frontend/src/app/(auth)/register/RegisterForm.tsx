"use client";

import React, { useState } from 'react';
import { Link as MuiLink } from '@mui/material';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { CommonButton, CommonTextField, CommonBox, CommonTypography, CommonLogo } from '../../../components/common';
import { register as registerUser } from '../../../services/authService';
import { useAuth } from '../../../contexts/AuthContext';
import { useSnackbar } from '../../../components/common/CommonSnackbar';
import { registerSchema } from '../../../schemas/auth.schema';
import { RegisterFormData } from '../../../types/auth';

export default function RegisterForm() {
  const t = useTranslations('Auth');
  const tCommon = useTranslations('Common');
  const [loading, setLoading] = useState(false);
  
  const { loginState } = useAuth();
  const { showSnackbar } = useSnackbar();

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '' }
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setLoading(true);
      const user = await registerUser(data);
      loginState(user);
      showSnackbar('Registration successful!', 'success');
    } catch (err: any) {
      showSnackbar(err.response?.data?.message || 'Registration failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const onError = (errors: any) => {
    const firstError = Object.values(errors)[0] as any;
    if (firstError?.message) {
      showSnackbar(firstError.message, 'error');
    } else {
      showSnackbar('Please check the highlighted errors', 'error');
    }
  };

  return (
    <CommonBox sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <CommonBox sx={{ mb: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CommonLogo size={80} />
      </CommonBox>
      <CommonTypography component="h1" variant="h4" fontWeight="bold" color="primary" sx={{ mb: 1 }}>
        {tCommon('appName')}
      </CommonTypography>
      <CommonTypography component="h2" variant="h6" sx={{ mb: 3 }}>
        {t('registerTitle')}
      </CommonTypography>
      
      <CommonBox component="form" noValidate onSubmit={handleSubmit(onSubmit, onError)} sx={{ mt: 1, width: '100%' }}>
        <CommonTextField
          label={tCommon('name')}
          {...register('name')}
          error={!!errors.name}
          helperText={errors.name?.message}
        />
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
          label={t('registerButton')}
          loading={loading}
        />
        <CommonBox textAlign="center">
          <CommonTypography variant="body2">
            {t('haveAccount')}
            {" "}
            <MuiLink component={Link} href="/login" variant="body2" sx={{ fontWeight: 'bold' }}>
              {t('loginButton')}
            </MuiLink>
          </CommonTypography>
        </CommonBox>
      </CommonBox>
    </CommonBox>
  );
}

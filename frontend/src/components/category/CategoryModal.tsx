"use client";

import React, { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { useTranslations } from 'next-intl';
import { CommonModal, CommonTextField, CommonSelect, CommonButton } from '../common';
import { Category, CategoryData, CategoryFormData } from '@/types/category';
import { TRANSACTION_TYPES } from '../../utils/constants';
import { useSnackbar } from '../../components/common/CommonSnackbar';
import { categorySchema } from '../../schemas/category.schema';
import type { CategoryModalProps } from '@/types/components';

export const CategoryModal: React.FC<CategoryModalProps> = ({ open, onClose, onSuccess, category }) => {
  const t = useTranslations('Categories');
  const tCommon = useTranslations('Common');
  const [loading, setLoading] = useState(false);
  const { showSnackbar } = useSnackbar();

  const { control, handleSubmit, reset, clearErrors } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: { name: '', type: 'expense' }
  });

  useEffect(() => {
    if (open) {
      if (category) {
        reset({ name: category.name, type: category.type });
      } else {
        reset({ name: '', type: 'expense' });
      }
      clearErrors();
    }
  }, [category, open, reset, clearErrors]);

  const onFormSubmit = async (data: CategoryFormData) => {
    try {
      setLoading(true);
      // In your actual implementation, call the API here
      // For now, just call onSuccess
      onSuccess();
      onClose();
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
    <CommonModal
      open={open}
      onClose={onClose}
      title={category ? t('editTitle') : t('addTitle')}
      actions={
        <CommonButton
          type="submit"
          form="category-form"
          variant="contained"
          color="primary"
          label={category ? tCommon('update') : tCommon('save')}
          loading={loading}
        />
      }
    >
      <form id="category-form" noValidate onSubmit={handleSubmit(onFormSubmit, onError)}>
        <Controller
          name="name"
          control={control}
          render={({ field, fieldState }) => (
            <CommonTextField
              {...field}
              label={t('name')}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
              required
              autoFocus
            />
          )}
        />
        <Controller
          name="type"
          control={control}
          render={({ field, fieldState }) => (
            <CommonSelect
              {...field}
              label={tCommon('type')}
              options={[
                { label: tCommon('expense'), value: TRANSACTION_TYPES.EXPENSE },
                { label: tCommon('income'), value: TRANSACTION_TYPES.INCOME },
              ]}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
              required
            />
          )}
        />
      </form>
    </CommonModal>
  );
};

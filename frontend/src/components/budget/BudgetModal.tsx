"use client";

import React, { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { useTranslations } from 'next-intl';
import { CommonModal, CommonTextField, CommonSelect, CommonButton } from '../common';
import { BudgetProgress, BudgetData, BudgetFormData } from '@/types/budget';
import { Category } from '@/types/category';
import { useSnackbar } from '../../components/common/CommonSnackbar';
import { budgetSchema } from '../../schemas/budget.schema';
import type { BudgetModalProps } from '@/types/components';

export const BudgetModal: React.FC<BudgetModalProps> = ({
  open, onClose, onSuccess, budget, categories = []
}) => {
  const t = useTranslations('Budgets');
  const tCat = useTranslations('Categories');
  const tCommon = useTranslations('Common');
  const [loading, setLoading] = useState(false);
  const { showSnackbar } = useSnackbar();

  const { control, handleSubmit, reset, clearErrors } = useForm<BudgetFormData>({
    resolver: zodResolver(budgetSchema) as any,
    defaultValues: {
      categoryId: '',
      amount: '' as unknown as number,
      month: new Date().getMonth() + 1,
      year: new Date().getFullYear(),
    } as any
  });

  useEffect(() => {
    if (open) {
      if (budget) {
        reset({
          categoryId: budget.category._id,
          amount: budget.amount,
          month: budget.month || new Date().getMonth() + 1,
          year: budget.year || new Date().getFullYear()
        });
      } else {
        reset({
          categoryId: '',
          amount: '' as unknown as number,
          month: new Date().getMonth() + 1,
          year: new Date().getFullYear()
        });
      }
      clearErrors();
    }
  }, [budget, open, reset, clearErrors]);

  const onFormSubmit = async (data: any) => {
    try {
      setLoading(true);
      // In your actual implementation, call the API here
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

  const expenseCategories = categories.filter(c => c.type === 'expense');

  return (
    <CommonModal
      open={open}
      onClose={onClose}
      title={budget ? t('editTitle') : t('setBudget')}
      actions={
        <CommonButton
          type="submit"
          form="budget-form"
          variant="contained"
          color="primary"
          label={budget ? tCommon('update') : tCommon('save')}
          loading={loading}
        />
      }
    >
      <form id="budget-form" noValidate onSubmit={handleSubmit(onFormSubmit, onError)}>
        <Controller
          name="categoryId"
          control={control}
          render={({ field, fieldState }) => (
            <CommonSelect
              {...field}
              label={tCat('title')}
              options={expenseCategories.map(c => ({ label: c.name, value: c._id }))}
              disabled={!!budget} // Cannot change category of existing budget easily, create new one instead conceptually
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="amount"
          control={control}
          render={({ field, fieldState }) => (
            <CommonTextField
              {...field}
              label={t('budgetAmount')}
              type="number"
              required
              inputProps={{ min: 0.01, step: 'any' }}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="month"
          control={control}
          render={({ field, fieldState }) => (
            <CommonSelect
              {...field}
              label={tCommon('month')}
              options={Array.from({ length: 12 }, (_, i) => ({
                label: new Date(0, i).toLocaleString('default', { month: 'long' }),
                value: i + 1
              }))}
              required
              disabled={!!budget}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="year"
          control={control}
          render={({ field, fieldState }) => (
            <CommonTextField
              {...field}
              label={tCommon('year')}
              type="number"
              required
              disabled={!!budget}
              inputProps={{ min: 2000 }}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      </form>
    </CommonModal>
  );
};

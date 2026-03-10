"use client";

import React, { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { useTranslations } from 'next-intl';
import { CommonModal, CommonTextField, CommonSelect, CommonButton } from '../common';
import { Transaction, TransactionData, TransactionFormData } from '@/types/transaction';
import { Category } from '@/types/category';
import { TRANSACTION_TYPES } from '../../utils/constants';
import { useSnackbar } from '../../components/common/CommonSnackbar';
import { transactionSchema } from '../../schemas/transaction.schema';
import type { TransactionModalProps } from '@/types/components';

export const TransactionModal: React.FC<TransactionModalProps> = ({
  open, onClose, onSuccess, transaction, categories
}) => {
  const t = useTranslations('Transactions');
  const tCat = useTranslations('Categories');
  const tCommon = useTranslations('Common');
  const [loading, setLoading] = useState(false);
  const { showSnackbar } = useSnackbar();

  const { control, handleSubmit, reset, clearErrors, watch, setValue } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema) as any,
    defaultValues: {
      title: '',
      amount: undefined as unknown as number,
      type: 'expense',
      categoryId: '',
      date: new Date().toISOString().split('T')[0],
      note: '',
    }
  });

  const watchType = watch('type');

  useEffect(() => {
    if (open) {
      if (transaction) {
        reset({
          title: transaction.title,
          amount: transaction.amount,
          type: transaction.type,
          categoryId: transaction.categoryId._id,
          date: new Date(transaction.date).toISOString().split('T')[0],
          note: transaction.note || '',
        });
      } else {
        reset({
          title: '',
          amount: '' as unknown as number,
          type: 'expense',
          categoryId: '',
          date: new Date().toISOString().split('T')[0],
          note: '',
        });
      }
      clearErrors();
    }
  }, [transaction, open, reset, clearErrors]);

  const onFormSubmit = async (data: TransactionFormData) => {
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

  const filteredCategories = categories.filter(c => c.type === watchType);

  return (
    <CommonModal
      open={open}
      onClose={onClose}
      title={transaction ? t('editTitle') : t('addTitle')}
      actions={
        <CommonButton
          type="submit"
          form="transaction-form"
          variant="contained"
          color="primary"
          label={transaction ? tCommon('update') : tCommon('save')}
          loading={loading}
        />
      }
    >
      <form id="transaction-form" noValidate onSubmit={handleSubmit(onFormSubmit, onError)}>
        <Controller
          name="type"
          control={control}
          render={({ field, fieldState }) => (
            <CommonSelect
              {...field}
              label={tCommon('transactionType')}
              onChange={(e) => {
                field.onChange(e);
                setValue('categoryId', ''); // Reset category when type changes
              }}
              options={[
                { label: tCommon('expense'), value: TRANSACTION_TYPES.EXPENSE },
                { label: tCommon('income'), value: TRANSACTION_TYPES.INCOME },
              ]}
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="title"
          control={control}
          render={({ field, fieldState }) => (
            <CommonTextField
              {...field}
              label={t('transactionTitle')}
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
              label={tCommon('amount')}
              type="number"
              required
              inputProps={{ min: 0.01, step: 'any' }}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="categoryId"
          control={control}
          render={({ field, fieldState }) => (
            <CommonSelect
              {...field}
              label={tCat('title')}
              options={filteredCategories.map(c => ({ label: c.name, value: c._id }))}
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="date"
          control={control}
          render={({ field, fieldState }) => (
            <CommonTextField
              {...field}
              label={tCommon('date')}
              type="date"
              required
              InputLabelProps={{ shrink: true }}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="note"
          control={control}
          render={({ field, fieldState }) => (
            <CommonTextField
              {...field}
              label={`${tCommon('note')} ${tCommon('optional')}`}
              multiline
              rows={3}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      </form>
    </CommonModal>
  );
};

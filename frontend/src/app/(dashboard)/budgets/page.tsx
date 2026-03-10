"use client";

import React, { useState, useEffect } from 'react';
import { Chip } from '@mui/material';
import { useTranslations } from 'next-intl';
import {
  CommonPageHeader, CommonTable, CommonButton, CommonLoader, CommonConfirmDialog, CommonBox, CommonTypography, CommonToolbar, CommonTextField, EditActionButton, DeleteActionButton, CommonLinearProgress
} from '../../../components/common';
import { BudgetModal } from '../../../components/budget/BudgetModal';
import { getBudgetProgress, createBudget, updateBudget, deleteBudget } from '../../../services/budgetService';
import { getCategories } from '../../../services/categoryService';
import { BudgetProgress, BudgetData } from '../../../types/budget';
import { Category } from '../../../types/category';
import { useSnackbar } from '../../../components/common/CommonSnackbar';
import { formatCurrency } from '../../../utils/formatCurrency';

export default function BudgetsPage() {
  const t = useTranslations('Budgets');
  const tCat = useTranslations('Categories');
  const tCommon = useTranslations('Common');
  const [budgets, setBudgets] = useState<BudgetProgress[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState<BudgetProgress | null>(null);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [budgetToDelete, setBudgetToDelete] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Filters
  const [month, setMonth] = useState<number>(new Date().getMonth() + 1);
  const [year, setYear] = useState<number>(new Date().getFullYear());

  const { showSnackbar } = useSnackbar();

  const loadData = async () => {
    try {
      setLoading(true);
      const [budgetsData, catsData] = await Promise.all([
        getBudgetProgress(month, year),
        getCategories('expense')
      ]);
      setBudgets(budgetsData);
      setCategories(catsData);
    } catch (error: any) {
      showSnackbar(error.response?.data?.message || t('failedFetch'), 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [month, year]);

  const handleOpenModal = (budget?: BudgetProgress) => {
    setSelectedBudget(budget || null);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedBudget(null);
  };

  const handleSubmit = async (data: BudgetData) => {
    try {
      if (selectedBudget) {
        await updateBudget(selectedBudget._id, data);
        showSnackbar(t('successUpdate'), 'success');
      } else {
        await createBudget(data);
        showSnackbar(t('successAdd'), 'success');
      }
      loadData();
    } catch (error: any) {
      showSnackbar(error.response?.data?.message || t('failedSave'), 'error');
      throw error;
    }
  };

  const confirmDelete = async () => {
    if (!budgetToDelete) return;
    try {
      setDeleteLoading(true);
      await deleteBudget(budgetToDelete);
      showSnackbar(t('successDelete'), 'success');
      loadData();
    } catch (error: any) {
      showSnackbar(error.response?.data?.message || t('failedDelete'), 'error');
    } finally {
      setDeleteLoading(false);
      setDeleteDialogOpen(false);
      setBudgetToDelete(null);
    }
  };

  const columns = [
    {
      id: 'category',
      label: tCat('title'),
      format: (val: any) => <CommonBox fontWeight="bold">{val?.name}</CommonBox>
    },
    {
      id: 'amount',
      label: t('budgetAmount'),
      format: (val: number) => <CommonTypography fontWeight="bold" color="text.secondary">{formatCurrency(val)}</CommonTypography>
    },
    {
      id: 'spent',
      label: t('spent'),
      format: (val: number) => <CommonTypography fontWeight="bold">{formatCurrency(val)}</CommonTypography>
    },
    {
      id: 'progress',
      label: t('progress'),
      format: (_: any, row: BudgetProgress) => {
        const percent = Math.min(row.percentageUsed, 100);
        const color = percent >= 100 ? 'error' : (percent > 80 ? 'warning' : 'success');
        return (
          <CommonBox sx={{ width: '100%', minWidth: 200, mr: 1 }}>
            <CommonBox sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <CommonTypography variant="body2" color="text.secondary">
                {percent.toFixed(1)}% {t('used')}
              </CommonTypography>
              <CommonTypography variant="body2" color={row.percentageUsed >= 100 ? 'error' : 'text.secondary'} fontWeight="bold">
                {row.percentageUsed >= 100 ? t('overBudget') : `${formatCurrency(row.remaining)} ${t('left')}`}
              </CommonTypography>
            </CommonBox>
            <CommonLinearProgress
              variant="determinate"
              value={percent}
              color={color}
              sx={{ height: 8, borderRadius: 4 }}
            />
          </CommonBox>
        );
      }
    },
    {
      id: 'actions',
      label: tCommon('actions'),
      align: 'right' as const,
      format: (_: any, row: BudgetProgress) => (
        <CommonBox>
          <EditActionButton onClick={() => handleOpenModal(row)} />
          <DeleteActionButton onClick={() => { setBudgetToDelete(row._id); setDeleteDialogOpen(true); }} />
        </CommonBox>
      )
    }
  ];

  const dateStr = new Date(year, month - 1).toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <CommonBox sx={{ width: '100%', overflow: 'hidden' }}>
      <CommonPageHeader
        title={t('title')}
        action={
          <CommonButton
            variant="contained"
            label={t('setBudget')}
            onClick={() => handleOpenModal()}
          />
        }
      />

      <CommonToolbar>
        <CommonTextField
          type="month"
          label={t('filterMonth')}
          value={`${year}-${month.toString().padStart(2, '0')}`}
          onChange={(e) => {
            const date = new Date(e.target.value);
            setMonth(date.getMonth() + 1);
            setYear(date.getFullYear());
          }}
          size="small"
          InputLabelProps={{ shrink: true }}
          sx={{ bgcolor: 'background.paper', width: { xs: '100%', sm: 220 }, m: 0 }}
          margin="none"
        />
      </CommonToolbar>

      {loading && budgets.length === 0 ? (
        <CommonLoader />
      ) : (
        <CommonTable
          columns={columns}
          data={budgets}
          emptyMessage={t('noBudgetsFor', { date: dateStr })}
        />
      )}

      <BudgetModal
        open={modalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        budget={selectedBudget}
        categories={categories}
      />

      <CommonConfirmDialog
        open={deleteDialogOpen}
        title={t('deleteTitle')}
        content={t('deleteConfirm')}
        confirmLabel={tCommon('delete')}
        confirmColor="error"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteDialogOpen(false)}
        loading={deleteLoading}
      />
    </CommonBox>
  );
}

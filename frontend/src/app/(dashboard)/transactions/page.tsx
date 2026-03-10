"use client";

import React, { useState, useEffect } from 'react';
import { MenuItem } from '@mui/material';
import { useTranslations } from 'next-intl';
import { 
  CommonPageHeader, CommonTable, CommonButton, CommonLoader, CommonConfirmDialog, CommonBox, CommonToolbar, CommonTextField, CommonTypeChip, EditActionButton, DeleteActionButton
} from '../../../components/common';
import { TransactionModal } from '../../../components/transaction/TransactionModal';
import { getTransactions, createTransaction, updateTransaction, deleteTransaction } from '../../../services/transactionService';
import { getCategories } from '../../../services/categoryService';
import { Transaction, TransactionData } from '../../../types/transaction';
import { Category } from '../../../types/category';
import { useSnackbar } from '../../../components/common/CommonSnackbar';
import { formatCurrency } from '../../../utils/formatCurrency';
import { formatDate } from '../../../utils/formatDate';

export default function TransactionsPage() {
  const t = useTranslations('Transactions');
  const tCat = useTranslations('Categories');
  const tCommon = useTranslations('Common');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [transactionToDelete, setTransactionToDelete] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Filters
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');

  const { showSnackbar } = useSnackbar();

  const fetchTransactions = React.useCallback(async () => {
    try {
      setLoading(true);
      const data = await getTransactions({
        type: filterType !== 'all' ? filterType : undefined,
        category: filterCategory !== 'all' ? filterCategory : undefined,
      });
      setTransactions(data);
    } catch (error: any) {
      showSnackbar(error.response?.data?.message || t('failedFetch'), 'error');
    } finally {
      setLoading(false);
    }
  }, [filterType, filterCategory, showSnackbar, t]);

  const loadInitialData = React.useCallback(async () => {
    try {
      const cats = await getCategories();
      setCategories(cats);
      await fetchTransactions();
    } catch (e: any) {
      showSnackbar(t('errorLoading'), 'error');
    }
  }, [fetchTransactions, showSnackbar, t]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  const handleOpenModal = (transaction?: Transaction) => {
    setSelectedTransaction(transaction || null);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedTransaction(null);
  };

  const handleSubmit = async (data: TransactionData) => {
    try {
      if (selectedTransaction) {
        await updateTransaction(selectedTransaction._id, data);
        showSnackbar(t('successUpdate'), 'success');
      } else {
        await createTransaction(data);
        showSnackbar(t('successAdd'), 'success');
      }
      fetchTransactions();
    } catch (error: any) {
      showSnackbar(error.response?.data?.message || t('failedSave'), 'error');
      throw error;
    }
  };

  const confirmDelete = async () => {
    if (!transactionToDelete) return;
    try {
      setDeleteLoading(true);
      await deleteTransaction(transactionToDelete);
      showSnackbar(t('successDelete'), 'success');
      fetchTransactions();
    } catch (error: any) {
      showSnackbar(error.response?.data?.message || t('failedDelete'), 'error');
    } finally {
      setDeleteLoading(false);
      setDeleteDialogOpen(false);
      setTransactionToDelete(null);
    }
  };

  const columns = [
    { id: 'date', label: tCommon('date'), format: (val: string) => formatDate(val) },
    { id: 'title', label: t('transactionTitle'), format: (val: string) => <CommonBox fontWeight="bold">{val}</CommonBox> },
    { 
      id: 'category', 
      label: tCat('title'), 
      format: (val: any) => val?.name || t('unknown') 
    },
    { 
      id: 'type', 
      label: tCommon('type'),
      format: (val: string) => (
        <CommonTypeChip 
          type={val}
          label={val === 'income' ? tCommon('income') : tCommon('expense')} 
        />
      )
    },
    { 
      id: 'amount', 
      label: tCommon('amount'), 
      align: 'right' as const,
      format: (val: number, row: Transaction) => (
        <CommonBox color={row.type === 'income' ? 'success.main' : 'error.main'} fontWeight="bold">
          {row.type === 'income' ? '+' : '-'}{formatCurrency(val)}
        </CommonBox>
      )
    },
    {
      id: 'actions',
      label: tCommon('actions'),
      align: 'right' as const,
      format: (_: any, row: Transaction) => (
        <CommonBox>
          <EditActionButton onClick={() => handleOpenModal(row)} />
          <DeleteActionButton onClick={() => { setTransactionToDelete(row._id); setDeleteDialogOpen(true); }} />
        </CommonBox>
      )
    }
  ];

  return (
    <CommonBox sx={{ width: '100%', overflow: 'hidden' }}>
      <CommonPageHeader 
        title={t('title')} 
        action={
          <CommonButton 
            variant="contained" 
            label={t('addTransaction')} 
            onClick={() => handleOpenModal()} 
          />
        }
      />

      <CommonToolbar>
        <CommonTextField
          select
          label={tCommon('type')}
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          size="small"
          sx={{ minWidth: { xs: '100%', sm: 150 }, bgcolor: 'background.paper', m: 0 }}
          margin="none"
        >
          <MenuItem value="all">{t('allTypes')}</MenuItem>
          <MenuItem value="income">{tCommon('income')}</MenuItem>
          <MenuItem value="expense">{tCommon('expense')}</MenuItem>
        </CommonTextField>
        
        <CommonTextField
          select
          label={tCat('title')}
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          size="small"
          sx={{ minWidth: { xs: '100%', sm: 200 }, bgcolor: 'background.paper', m: 0 }}
          margin="none"
        >
          <MenuItem value="all">{t('allCategories')}</MenuItem>
          {categories.filter(c => filterType === 'all' || c.type === filterType).map(c => (
            <MenuItem key={c._id} value={c._id}>{c.name}</MenuItem>
          ))}
        </CommonTextField>
      </CommonToolbar>

      {loading && transactions.length === 0 ? (
        <CommonLoader />
      ) : (
        <CommonTable 
          columns={columns} 
          data={transactions.map(t => ({...t, category: t.categoryId}))} 
          emptyMessage={t('noData')} 
        />
      )}

      <TransactionModal 
        open={modalOpen} 
        onClose={handleCloseModal} 
        onSubmit={handleSubmit} 
        transaction={selectedTransaction} 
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

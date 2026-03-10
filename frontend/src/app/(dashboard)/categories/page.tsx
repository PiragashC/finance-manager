"use client";

import React, { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { 
  CommonPageHeader, CommonTable, CommonButton, CommonLoader, CommonConfirmDialog, CommonBox, CommonTypeChip, EditActionButton, DeleteActionButton
} from '../../../components/common';
import { CategoryModal } from '../../../components/category/CategoryModal';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../../../services/categoryService';
import { Category, CategoryData } from '../../../types/category';
import { useSnackbar } from '../../../components/common/CommonSnackbar';

export default function CategoriesPage() {
  const t = useTranslations('Categories');
  const tCommon = useTranslations('Common');
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const { showSnackbar } = useSnackbar();

  const fetchCategories = React.useCallback(async () => {
    try {
      setLoading(true);
      const data = await getCategories();
      setCategories(data);
    } catch (error: any) {
      showSnackbar(error.response?.data?.message || t('failedFetch'), 'error');
    } finally {
      setLoading(false);
    }
  }, [showSnackbar, t]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleOpenModal = (category?: Category) => {
    setSelectedCategory(category || null);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedCategory(null);
  };

  const handleSubmit = async (data: CategoryData) => {
    try {
      if (selectedCategory) {
        await updateCategory(selectedCategory._id, data);
        showSnackbar(t('successUpdate'), 'success');
      } else {
        await createCategory(data);
        showSnackbar(t('successAdd'), 'success');
      }
      fetchCategories();
    } catch (error: any) {
      showSnackbar(error.response?.data?.message || t('failedSave'), 'error');
      throw error;
    }
  };

  const confirmDelete = async () => {
    if (!categoryToDelete) return;
    try {
      setDeleteLoading(true);
      await deleteCategory(categoryToDelete);
      showSnackbar(t('successDelete'), 'success');
      fetchCategories();
    } catch (error: any) {
      showSnackbar(error.response?.data?.message || t('failedDelete'), 'error');
    } finally {
      setDeleteLoading(false);
      setDeleteDialogOpen(false);
      setCategoryToDelete(null);
    }
  };

  const columns = [
    { id: 'name', label: t('name'), format: (val: string) => <CommonBox fontWeight="bold">{val}</CommonBox> },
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
      id: 'actions',
      label: tCommon('actions'),
      align: 'right' as const,
      format: (_: any, row: Category) => (
        <CommonBox>
          <EditActionButton onClick={() => handleOpenModal(row)} />
          <DeleteActionButton 
            onClick={() => {
              setCategoryToDelete(row._id);
              setDeleteDialogOpen(true);
            }} 
          />
        </CommonBox>
      )
    }
  ];

  if (loading && categories.length === 0) return <CommonLoader />;

  return (
    <CommonBox sx={{ width: '100%', overflow: 'hidden' }}>
      <CommonPageHeader 
        title={t('title')} 
        action={
          <CommonButton 
            variant="contained" 
            label={t('addCategory')} 
            onClick={() => handleOpenModal()} 
          />
        }
      />

      <CommonTable columns={columns} data={categories} emptyMessage={t('noData')} />

      <CategoryModal 
        open={modalOpen} 
        onClose={handleCloseModal} 
        onSubmit={handleSubmit} 
        category={selectedCategory} 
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

"use client";

import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';
import { useTranslations } from 'next-intl';

interface CommonConfirmDialogProps {
  open: boolean;
  title: string;
  content: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
  confirmColor?: 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';
}

export const CommonConfirmDialog: React.FC<CommonConfirmDialogProps> = ({
  open, title, content, confirmLabel, cancelLabel,
  onConfirm, onCancel, loading = false, confirmColor = 'primary'
}) => {
  const t = useTranslations('Common');
  
  return (
    <Dialog open={open} onClose={onCancel}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText>{content}</DialogContentText>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onCancel} disabled={loading} color="inherit">
          {cancelLabel || t('cancel')}
        </Button>
        <Button 
          onClick={onConfirm} 
          disabled={loading} 
          color={confirmColor} 
          variant="contained"
          autoFocus
        >
          {loading ? t('wait') : (confirmLabel || t('confirm'))}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

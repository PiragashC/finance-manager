"use client";

import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Box, IconButton, Button } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

interface CommonModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showCancel?: boolean;
  cancelText?: string;
}

export const CommonModal: React.FC<CommonModalProps> = ({ 
  open, 
  onClose, 
  title, 
  children, 
  actions, 
  maxWidth = 'sm',
  showCancel = true,
  cancelText = 'Cancel'
}) => {
  const handleClose = (event: unknown, reason?: string) => {
    if (reason === 'backdropClick' || reason === 'escapeKeyDown') {
      return;
    }
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth={maxWidth}>
      <DialogTitle sx={{ m: 0, p: 2 }}>
        {title}
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={(theme) => ({
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Box sx={{ pt: 1 }}>
          {children}
        </Box>
      </DialogContent>
      {(showCancel || actions) && (
        <DialogActions sx={{ px: 2, pb: 2, pt: 1 }}>
          {showCancel && (
            <Button onClick={onClose} color="inherit">
              {cancelText}
            </Button>
          )}
          {actions}
        </DialogActions>
      )}
    </Dialog>
  );
};

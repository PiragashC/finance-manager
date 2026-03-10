"use client";

import React, { useState } from 'react';
import {
  CommonAppBar,
  CommonToolbar,
  CommonIconButton,
  CommonTypography,
  CommonBox,
  CommonAvatar,
  CommonMenu,
  CommonMenuItem,
  CommonListItemIcon,
  LogoutIcon,
  PersonIcon as AccountCircleIcon
} from '../common';
import { useTranslations } from 'next-intl';
import { useAuth } from '../../contexts/AuthContext';
import { logout } from '../../services/authService';
import { alpha } from '@mui/material/styles';
import type { HeaderProps } from '@/types/components';

export const Header: React.FC<HeaderProps> = ({ drawerWidth } = { drawerWidth: 0 }) => {
  const t = useTranslations('Common');
  const { user, logoutState } = useAuth();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    handleClose();
    try {
      await logout();
    } catch {
      // Ignore
    }
    logoutState();
  };

  return (
    <CommonAppBar
      position="fixed"
      sx={{
        width: { xs: '100%', md: `calc(100% - ${drawerWidth}px)` },
        ml: { md: `${drawerWidth}px` },
        boxShadow: 'none',
        backdropFilter: 'blur(10px)',
        backgroundColor: (theme) => alpha(theme.palette.background.default, 0.8),
        color: 'text.primary',
        borderBottom: 1,
        borderColor: 'divider'
      }}
    >
      <CommonToolbar sx={{ justifyContent: 'space-between', mb: 0, flexDirection: 'row', alignItems: 'center' }}>
        <CommonBox display="flex" alignItems="center" margin={2}>
          <CommonTypography variant="h6" noWrap component="div" sx={{ fontSize: { xs: '1rem', sm: '1.25rem' }, fontWeight: 600 }}>
            {t('welcomeBack', { name: user?.name?.split(' ')[0] || '' })}
          </CommonTypography>
        </CommonBox>

        <CommonBox>
          <CommonIconButton onClick={handleMenu} color="inherit" sx={{ p: 0.5, backgroundColor: 'background.paper', boxShadow: (theme) => `0 2px 10px ${alpha(theme.palette.text.primary, 0.05)}` }}>
            <CommonAvatar sx={{ bgcolor: 'secondary.main', width: 36, height: 36, fontWeight: 'bold' }}>
              {user?.name?.charAt(0).toUpperCase()}
            </CommonAvatar>
          </CommonIconButton>
          <CommonMenu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            PaperProps={{
              sx: { mt: 1.5, borderRadius: 3, boxShadow: (theme) => `0px 8px 24px ${alpha(theme.palette.text.primary, 0.1)}` }
            }}
          >
            <CommonBox sx={{ px: 2, py: 1.5, borderBottom: 1, borderColor: 'divider' }}>
              <CommonTypography variant="subtitle1" fontWeight="bold">{user?.name}</CommonTypography>
              <CommonTypography variant="body2" color="textSecondary">{user?.email}</CommonTypography>
            </CommonBox>
            {/* <CommonMenuItem onClick={handleClose} sx={{ mt: 1 }}>
              <CommonListItemIcon><AccountCircleIcon fontSize="small" /></CommonListItemIcon>
              {t('profile')}
            </CommonMenuItem> */}
            <CommonMenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
              <CommonListItemIcon><LogoutIcon fontSize="small" color="error" /></CommonListItemIcon>
              {t('logout')}
            </CommonMenuItem>
          </CommonMenu>
        </CommonBox>
      </CommonToolbar>
    </CommonAppBar>
  );
};

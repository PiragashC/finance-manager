"use client";

import React from 'react';

import { 
  CommonBox, 
  CommonTypography, 
  CommonPaper, 
  CommonList,
  CommonNavListItem,
  CommonMobileNav,
  CommonDrawer,
  CommonLogo
} from '../common';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { MAIN_MENU_ITEMS } from '@/config/menu';

const drawerWidth = 280;

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('Common');

  const content = (
    <CommonBox sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: 'background.paper' }}>
      <CommonBox sx={{ pt: 4, pb: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CommonLogo size={120} />
      </CommonBox>
      <CommonBox sx={{ pb: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CommonTypography variant="h5" color="primary" fontWeight="bold">
          {t('appName')}
        </CommonTypography>
      </CommonBox>
      <CommonList sx={{ px: 2, flexGrow: 1 }}>
        {MAIN_MENU_ITEMS.map((item) => {
          const active = pathname.includes(item.path);
          return (
            <CommonNavListItem 
              key={item.path} 
              iconName={item.iconName} 
              text={t(item.translationKey)} 
              selected={active} 
              onClick={() => router.push(item.path)} 
            />
          );
        })}
      </CommonList>
      
      <CommonBox sx={{ p: 4 }}>
        <CommonTypography variant="caption" color="textSecondary" display="block" textAlign="center">
          {t('appName')} v1.0
        </CommonTypography>
      </CommonBox>
    </CommonBox>
  );

  const currentPath = MAIN_MENU_ITEMS.find(item => pathname.includes(item.path))?.path;

  return (
    <>
      <CommonPaper 
        sx={{ 
          position: 'fixed', 
          bottom: 0, 
          left: 0, 
          right: 0, 
          display: { xs: 'block', md: 'none' }, 
          zIndex: 1100,
          borderTop: '1px solid rgba(0,0,0,0.05)'
        }} 
        elevation={0}
      >
        <CommonMobileNav
          items={MAIN_MENU_ITEMS.map(item => ({
            label: t(item.translationKey),
            iconName: item.iconName,
            value: item.path
          }))}
          currentValue={currentPath || false}
          onChange={(newValue) => router.push(newValue)}
        />
      </CommonPaper>
      <CommonDrawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, border: 'none', boxShadow: '4px 0 24px rgba(0,0,0,0.02)' },
        }}
        open
      >
        {content}
      </CommonDrawer>
    </>
  );
};

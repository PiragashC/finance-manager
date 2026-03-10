"use client";

import React from 'react';
import { CommonBottomNavigation, CommonBottomNavigationAction, CommonIcon, IconName } from '.';

export interface MobileNavItem {
  label: string;
  iconName: IconName;
  value: string;
}

export interface CommonMobileNavProps {
  items: MobileNavItem[];
  currentValue: string | false;
  onChange: (newValue: string) => void;
}

export const CommonMobileNav: React.FC<CommonMobileNavProps> = ({ 
  items, 
  currentValue, 
  onChange 
}) => {
  return (
    <CommonBottomNavigation
      showLabels
      value={currentValue}
      onChange={(_event: React.SyntheticEvent, newValue: string) => {
        onChange(newValue);
      }}
      sx={{
        height: 65,
        '& .MuiBottomNavigationAction-root': {
          minWidth: 'auto',
          padding: '6px 0',
          color: 'text.secondary',
          '&.Mui-selected': {
            color: 'primary.main',
          }
        },
        '& .MuiBottomNavigationAction-label': {
          fontSize: '0.65rem',
          marginTop: '4px',
          '&.Mui-selected': {
            fontSize: '0.75rem',
            fontWeight: 'bold',
          }
        }
      }}
    >
      {items.map((item) => (
        <CommonBottomNavigationAction 
          key={item.value}
          label={item.label} 
          icon={<CommonIcon name={item.iconName} />} 
          value={item.value}
        />
      ))}
    </CommonBottomNavigation>
  );
};

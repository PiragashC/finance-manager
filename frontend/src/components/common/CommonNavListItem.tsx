"use client";

import React from 'react';
import { 
  CommonIcon, 
  IconName,
  CommonListItem, 
  CommonListItemButton, 
  CommonListItemIcon, 
  CommonListItemText 
} from '.';

export interface CommonNavListItemProps {
  iconName: IconName;
  text: string;
  selected: boolean;
  onClick: () => void;
}

export const CommonNavListItem: React.FC<CommonNavListItemProps> = ({ 
  iconName, 
  text, 
  selected, 
  onClick 
}) => {
  return (
    <CommonListItem disablePadding sx={{ mb: 1 }}>
      <CommonListItemButton
        selected={selected}
        onClick={onClick}
        sx={{
          borderRadius: 2,
          py: 1.5,
          '&.Mui-selected': {
            bgcolor: 'primary.main',
            color: 'white',
            '&:hover': {
              bgcolor: 'primary.dark',
            },
            '& .MuiListItemIcon-root': {
              color: 'white',
            }
          },
        }}
      >
        <CommonListItemIcon sx={{ minWidth: 40, color: selected ? 'white' : 'text.secondary' }}>
          <CommonIcon name={iconName} />
        </CommonListItemIcon>
        <CommonListItemText 
          primary={text} 
          primaryTypographyProps={{ 
            fontWeight: selected ? 600 : 500 
          }} 
        />
      </CommonListItemButton>
    </CommonListItem>
  );
};

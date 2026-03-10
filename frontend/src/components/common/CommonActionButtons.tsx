"use client";

import React from 'react';
import { IconButton, IconButtonProps, Tooltip } from '@mui/material';
import { EditIcon, DeleteIcon } from './CommonIcons';

interface CommonIconButtonProps extends IconButtonProps {
  icon?: React.ReactNode;
  tooltip?: string;
}

export const CommonIconButton: React.FC<CommonIconButtonProps> = ({ icon, tooltip, children, ...props }) => {
  const button = (
    <IconButton size="small" {...props}>
      {icon || children}
    </IconButton>
  );

  if (tooltip) {
    return <Tooltip title={tooltip}>{button}</Tooltip>;
  }

  return button;
};

interface ActionButtonProps extends Omit<IconButtonProps, 'onClick'> {
  onClick: () => void;
  tooltip?: string;
}

export const EditActionButton: React.FC<ActionButtonProps> = ({ onClick, tooltip, ...props }) => (
  <CommonIconButton 
    icon={<EditIcon fontSize="small" />} 
    color="primary" 
    onClick={onClick}
    tooltip={tooltip}
    {...props}
  />
);

export const DeleteActionButton: React.FC<ActionButtonProps> = ({ onClick, tooltip, ...props }) => (
  <CommonIconButton 
    icon={<DeleteIcon fontSize="small" />} 
    color="error" 
    onClick={onClick}
    tooltip={tooltip}
    {...props}
  />
);

"use client";

import React from 'react';
import { Avatar, AvatarProps } from '@mui/material';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CommonAvatar: React.FC<AvatarProps & { component?: React.ElementType; [key: string]: any }> = (props) => {
  return <Avatar {...props} />;
};

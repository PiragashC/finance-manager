"use client";

import React from 'react';
import Image from 'next/image';
import { CommonBox } from './CommonBox';
import { CommonLogoProps } from '@/types/common';

export const CommonLogo: React.FC<CommonLogoProps> = ({ size = 40, className }) => {
  return (
    <CommonBox 
      className={className} 
      sx={{ 
        display: 'inline-flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        borderRadius: '50%',
        backgroundColor: 'transparent'
      }}
    >
      <Image 
        src="/favicon.ico" 
        alt="Finance Manager Logo" 
        width={size}
        height={size}
        style={{ 
          borderRadius: '50%',
          objectFit: 'contain'
        }}
      />
    </CommonBox>
  );
};

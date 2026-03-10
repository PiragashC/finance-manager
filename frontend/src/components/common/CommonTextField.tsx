"use client";

import React from 'react';
import { TextField, TextFieldProps } from '@mui/material';

export const CommonTextField: React.FC<TextFieldProps> = (props) => {
  return (
    <TextField
      variant="outlined"
      fullWidth
      margin="normal"
      {...props}
    />
  );
};

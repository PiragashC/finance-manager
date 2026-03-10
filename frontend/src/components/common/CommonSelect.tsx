"use client";

import React from 'react';
import { FormControl, InputLabel, Select, MenuItem, SelectProps, FormHelperText } from '@mui/material';

interface Option {
  label: string;
  value: string | number;
}

interface CommonSelectProps extends Omit<SelectProps, 'error'> {
  label: string;
  options: Option[];
  error?: boolean;
  helperText?: string;
}

export const CommonSelect: React.FC<CommonSelectProps> = ({ 
  label, options, error, helperText, value, onChange, ...props 
}) => {
  return (
    <FormControl fullWidth margin="normal" error={error}>
      <InputLabel>{label}</InputLabel>
      <Select
        label={label}
        value={value}
        onChange={onChange}
        {...props}
      >
        {options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
};

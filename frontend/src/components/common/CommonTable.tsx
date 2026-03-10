"use client";

import React from 'react';
import { 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Box, Typography 
} from '@mui/material';

interface Column {
  id: string;
  label: string;
  align?: 'inherit' | 'left' | 'center' | 'right' | 'justify';
  format?: (value: any, row: any) => React.ReactNode;
}

interface CommonTableProps {
  columns: Column[];
  data: any[];
  keyExtractor?: (row: any) => string | number;
  emptyMessage?: string;
}

export const CommonTable: React.FC<CommonTableProps> = ({ 
  columns, data, keyExtractor, emptyMessage = "No data available" 
}) => {
  if (!data || data.length === 0) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography color="textSecondary">{emptyMessage}</Typography>
      </Box>
    );
  }

  return (
    <TableContainer component={Paper} elevation={1} sx={{ borderRadius: 2 }}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead sx={{ backgroundColor: 'background.default' }}>
          <TableRow>
            {columns.map((col) => (
              <TableCell key={col.id} align={col.align || 'left'} sx={{ fontWeight: 'bold' }}>
                {col.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row, index) => {
            const rowKey = keyExtractor ? keyExtractor(row) : (row._id || index);
            return (
              <TableRow key={rowKey} hover>
                {columns.map((col) => {
                  const value = row[col.id];
                  return (
                    <TableCell key={col.id} align={col.align || 'left'}>
                      {col.format ? col.format(value, row) : value}
                    </TableCell>
                  );
                })}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

"use client";

import React from 'react';
import { Box, Typography, Paper, LinearProgress } from '@mui/material';
import { formatCurrency } from '../../utils/formatCurrency';

interface CommonStatCardProps {
  title: string;
  value: number | string;
  isCurrency?: boolean;
  prefix?: React.ReactNode;
  color?: string;
  progress?: number;
  progressLabel?: string;
}

export const CommonStatCard: React.FC<CommonStatCardProps> = ({ 
  title, value, isCurrency = true, prefix, color = 'primary.main', progress, progressLabel
}) => {
  return (
    <Paper 
      elevation={2} 
      sx={{ 
        p: 3, 
        display: 'flex', 
        flexDirection: 'column',
        gap: 2,
        borderRadius: 2,
        borderLeft: `4px solid`,
        borderColor: color
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        {prefix && (
          <Box sx={{ color, display: 'flex' }}>
            {prefix}
          </Box>
        )}
        <Box flexGrow={1}>
          <Typography variant="overline" color="textSecondary" sx={{ fontWeight: 'bold' }}>
            {title}
          </Typography>
          <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', mt: 0.5 }}>
            {isCurrency ? formatCurrency(Number(value)) : value}
          </Typography>
        </Box>
      </Box>
      {progress !== undefined && (
        <Box>
          <LinearProgress
            variant="determinate"
            value={Math.min(progress, 100)}
            sx={{ height: 6, borderRadius: 3 }}
          />
          {progressLabel && (
            <Typography variant="caption" color="textSecondary" display="block" mt={0.5}>
              {progressLabel}
            </Typography>
          )}
        </Box>
      )}
    </Paper>
  );
};

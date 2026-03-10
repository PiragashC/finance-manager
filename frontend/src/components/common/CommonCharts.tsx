"use client";

import React from 'react';
import { Box, Typography } from '@mui/material';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
  LineChart, Line
} from 'recharts';
import { formatCurrency } from '../../utils/formatCurrency';
import { theme } from '../../theme';
import {
  CommonChartProps,
  CommonPieChartProps,
  BarConfig,
  CommonBarChartProps,
  LineConfig,
  CommonLineChartProps
} from '@/types/common/charts';

export const CHART_COLORS = [
  theme.palette.primary.main,
  theme.palette.secondary.main,
  theme.palette.success.main,
  theme.palette.error.main,
  theme.palette.warning.main,
  theme.palette.text.secondary,
  theme.palette.warning.dark,
  theme.palette.info.main
];

const renderPieLabel = (props: any) => {
  const { name, percent, cx, cy, midAngle, innerRadius, outerRadius } = props;
  const RADIAN = Math.PI / 180;

  // For larger slices (>= 30%), position label inside the pie
  if (percent >= 0.3) {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={13}
        fontWeight="600"
      >
        {`${((percent || 0) * 100).toFixed(0)}%`}
      </text>
    );
  }

  // For smaller slices, position label outside
  const radius = outerRadius + 30;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="currentColor"
      textAnchor={x > cx ? 'start' : 'end'}
      dominantBaseline="central"
      fontSize={12}
      fontWeight={500}
    >
      {`${name} ${((percent || 0) * 100).toFixed(0)}%`}
    </text>
  );
};

export const CommonPieChart: React.FC<CommonPieChartProps> = ({
  data,
  dataKey,
  nameKey,
  emptyMessage = "No data available",
  height = 300,
  tooltipFormatter = (value: any) => formatCurrency(Number(value))
}) => {
  if (!data || data.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height={height}>
        <Typography color="textSecondary">{emptyMessage}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ height, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 2 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart margin={{ top: 40, right: 40, bottom: 40, left: 40 }}>
          <Pie
            data={data}
            dataKey={dataKey}
            nameKey={nameKey}
            cx="50%"
            cy="50%"
            outerRadius={80}
            fill={theme.palette.primary.light}
            label={renderPieLabel}
            labelLine={false}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={tooltipFormatter} />
        </PieChart>
      </ResponsiveContainer>
    </Box>
  );
};


export const CommonBarChart: React.FC<CommonBarChartProps> = ({
  data,
  xAxisKey,
  bars,
  emptyMessage = "No data available",
  height = 300,
  yAxisFormatter = (value) => `$${value}`,
  tooltipFormatter = (value: any) => formatCurrency(Number(value))
}) => {
  if (!data || data.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height={height}>
        <Typography color="textSecondary">{emptyMessage}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ height, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.palette.divider} />
          <XAxis dataKey={xAxisKey} axisLine={false} tickLine={false} />
          <YAxis axisLine={false} tickLine={false} tickFormatter={yAxisFormatter} />
          <Tooltip formatter={tooltipFormatter} cursor={{ fill: theme.palette.background.default }} />
          <Legend iconType="circle" />
          {bars.map((bar, index) => (
            <Bar
              key={`bar-${index}`}
              dataKey={bar.dataKey}
              name={bar.name}
              fill={bar.color}
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
};

export const CommonLineChart: React.FC<CommonLineChartProps> = ({
  data,
  xAxisKey,
  lines,
  emptyMessage = "No data available",
  height = 300,
  yAxisFormatter = (value) => `$${value}`,
  tooltipFormatter = (value: any) => formatCurrency(Number(value))
}) => {
  if (!data || data.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height={height}>
        <Typography color="textSecondary">{emptyMessage}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ height, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.palette.divider} />
          <XAxis dataKey={xAxisKey} axisLine={false} tickLine={false} />
          <YAxis axisLine={false} tickLine={false} tickFormatter={yAxisFormatter} />
          <Tooltip formatter={tooltipFormatter} />
          <Legend iconType="circle" />
          {lines.map((line, index) => (
            <Line
              key={`line-${index}`}
              type="monotone"
              dataKey={line.dataKey}
              name={line.name}
              stroke={line.color}
              activeDot={{ r: 8 }}
              strokeWidth={3}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
};

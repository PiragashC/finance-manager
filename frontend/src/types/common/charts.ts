export interface CommonChartProps {
  data: any[];
  emptyMessage?: string;
  height?: number | string;
}

export interface CommonPieChartProps extends CommonChartProps {
  dataKey: string;
  nameKey: string;
  tooltipFormatter?: (value: any) => string;
}

export interface BarConfig {
  dataKey: string;
  name: string;
  color: string;
}

export interface CommonBarChartProps extends CommonChartProps {
  xAxisKey: string;
  bars: BarConfig[];
  yAxisFormatter?: (value: any) => string;
  tooltipFormatter?: (value: any) => string;
}

export interface LineConfig {
  dataKey: string;
  name: string;
  color: string;
}

export interface CommonLineChartProps extends CommonChartProps {
  xAxisKey: string;
  lines: LineConfig[];
  yAxisFormatter?: (value: any) => string;
  tooltipFormatter?: (value: any) => string;
}

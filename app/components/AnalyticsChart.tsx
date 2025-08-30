"use client";

import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface AnalyticsChartProps {
  variant?: 'line' | 'bar';
  data: any[];
  title: string;
  dataKey: string;
  color?: string;
}

export default function AnalyticsChart({ 
  variant = 'line', 
  data, 
  title, 
  dataKey,
  color = '#3b82f6'
}: AnalyticsChartProps) {
  const ChartComponent = variant === 'line' ? LineChart : BarChart;
  const DataComponent = variant === 'line' ? Line : Bar;

  return (
    <div className="card animate-slide-up">
      <h3 className="heading-text mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <ChartComponent data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="name" 
            stroke="#6b7280" 
            fontSize={12}
          />
          <YAxis 
            stroke="#6b7280" 
            fontSize={12}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 12px hsla(210, 80%, 80%, 0.2)'
            }}
          />
          <DataComponent 
            dataKey={dataKey} 
            stroke={color}
            fill={color}
            strokeWidth={variant === 'line' ? 2 : 0}
          />
        </ChartComponent>
      </ResponsiveContainer>
    </div>
  );
}

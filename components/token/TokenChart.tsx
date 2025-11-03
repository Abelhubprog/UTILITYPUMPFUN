import React, { useState, useMemo } from 'react';
import { ComposedChart, Area, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { TokenHistoryPoint } from '../../types';

interface TokenChartProps {
  data: TokenHistoryPoint[];
}

type TimeRange = '7D' | '30D' | 'ALL';

const formatVolume = (value: number) => {
  if (value > 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`;
  if (value > 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toString();
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface border border-border p-3 rounded-lg shadow-lg">
        <p className="label text-text-secondary text-sm">{label}</p>
        <p className="intro text-primary font-bold">{`Price: $${payload[0].value.toFixed(6)}`}</p>
        <p className="intro text-text-secondary">{`Volume: $${formatVolume(payload[1].value)}`}</p>
      </div>
    );
  }
  return null;
};

const TokenChart: React.FC<TokenChartProps> = ({ data }) => {
  const [timeRange, setTimeRange] = useState<TimeRange>('30D');
  const gradientId = `colorPrice-${Math.random()}`;

  const filteredData = useMemo(() => {
    switch(timeRange) {
      case '7D':
        return data.slice(-7);
      case '30D':
        return data.slice(-30);
      case 'ALL':
      default:
        return data;
    }
  }, [data, timeRange]);

  return (
    <div>
        <div className="flex justify-end items-center mb-4 space-x-2">
            {(['7D', '30D', 'ALL'] as TimeRange[]).map(range => (
                <button 
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition ${timeRange === range ? 'bg-primary text-white' : 'bg-background hover:bg-border text-text-secondary'}`}
                >
                    {range}
                </button>
            ))}
        </div>
        <ResponsiveContainer width="100%" height={360}>
          <ComposedChart data={filteredData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2D3748" />
            <XAxis dataKey="date" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
            <YAxis yAxisId="left" stroke="#9CA3AF" tickFormatter={(value: number) => `$${value.toFixed(4)}`} tick={{ fontSize: 12 }} />
            <YAxis yAxisId="right" orientation="right" stroke="#9CA3AF" tickFormatter={formatVolume} tick={{ fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} />
            <Area yAxisId="left" type="monotone" dataKey="price" stroke="#4F46E5" fillOpacity={1} fill={`url(#${gradientId})`} />
            <Bar yAxisId="right" dataKey="volume" fill="#4A5568" barSize={20} opacity={0.5} />
          </ComposedChart>
        </ResponsiveContainer>
    </div>
  );
};

export default TokenChart;
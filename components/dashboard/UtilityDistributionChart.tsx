import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Token, UtilityType } from '../../types';

interface UtilityDistributionChartProps {
  tokens: Token[];
}

const COLORS = {
  [UtilityType.AIAgent]: '#8B5CF6',
  [UtilityType.GitHubRepo]: '#3B82F6',
  [UtilityType.API]: '#F59E0B',
  [UtilityType.Content]: '#10B981',
  [UtilityType.Brand]: '#EC4899',
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-surface border border-border p-3 rounded-lg shadow-lg">
        <p className="label font-bold text-text-primary">{data.name}</p>
        <p className="intro text-text-secondary">{`Market Cap: $${data.value.toLocaleString()}`}</p>
        <p className="intro text-text-secondary">{`Dominance: ${data.percent.toFixed(2)}%`}</p>
      </div>
    );
  }
  return null;
};

const UtilityDistributionChart: React.FC<UtilityDistributionChartProps> = ({ tokens }) => {
  const chartData = useMemo(() => {
    const totalMarketCap = tokens.reduce((sum, token) => sum + token.marketCap, 0);
    if (totalMarketCap === 0) return [];

    // Fix: Correctly type the accumulator to ensure values are treated as numbers.
    const distribution = tokens.reduce((acc: Record<string, number>, token) => {
      const type = token.utility.type;
      acc[type] = (acc[type] || 0) + token.marketCap;
      return acc;
    }, {});

    return Object.entries(distribution)
        .map(([name, value]) => ({
            name: name as UtilityType,
            value,
            percent: (value / totalMarketCap) * 100,
        }))
        .sort((a,b) => b.value - a.value);

  }, [tokens]);

  return (
    <div className="h-[400px] w-full flex flex-col">
        <h3 className="text-xl font-bold mb-4 text-center">Utility Distribution by Market Cap</h3>
        {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius="80%"
                        innerRadius="60%"
                        fill="#8884d8"
                        dataKey="value"
                        nameKey="name"
                        paddingAngle={5}
                    >
                    {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[entry.name as UtilityType]} />
                    ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        ) : (
            <div className="flex-grow flex items-center justify-center text-text-secondary">
                No data to display.
            </div>
        )}
    </div>
  );
};

export default UtilityDistributionChart;
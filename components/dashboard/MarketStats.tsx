import React, { useMemo } from 'react';
import { Token, UtilityType } from '../../types';

interface MarketStatsProps {
  tokens: Token[];
}

const formatNumber = (num: number) => {
    if (num >= 1_000_000_000) return `${(num / 1_000_000_000).toFixed(2)}B`;
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(2)}M`;
    if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
    return num.toString();
};


const MarketStats: React.FC<MarketStatsProps> = ({ tokens }) => {
    const stats = useMemo(() => {
        const totalMarketCap = tokens.reduce((acc, token) => acc + token.marketCap, 0);
        const totalVolume24h = tokens.reduce((acc, token) => acc + token.volume24h, 0);
        const tokenCount = tokens.length;

        // Fix: Correctly type the accumulator to ensure values are treated as numbers.
        const utilityDistribution = tokens.reduce((acc: Record<string, number>, token) => {
            const type = token.utility.type;
            acc[type] = (acc[type] || 0) + token.marketCap;
            return acc;
        }, {});
        
        const dominantUtility = Object.entries(utilityDistribution).sort((a,b) => b[1] - a[1])[0]?.[0] || 'N/A';

        return { totalMarketCap, totalVolume24h, tokenCount, dominantUtility };
    }, [tokens]);

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-surface p-4 rounded-lg border border-border">
                <p className="text-sm text-text-secondary uppercase">Total Market Cap</p>
                <p className="font-bold text-2xl font-mono">${formatNumber(stats.totalMarketCap)}</p>
            </div>
             <div className="bg-surface p-4 rounded-lg border border-border">
                <p className="text-sm text-text-secondary uppercase">24h Volume</p>
                <p className="font-bold text-2xl font-mono">${formatNumber(stats.totalVolume24h)}</p>
            </div>
             <div className="bg-surface p-4 rounded-lg border border-border">
                <p className="text-sm text-text-secondary uppercase">Listed Tokens</p>
                <p className="font-bold text-2xl font-mono">{stats.tokenCount}</p>
            </div>
             <div className="bg-surface p-4 rounded-lg border border-border">
                <p className="text-sm text-text-secondary uppercase">Dominant Utility</p>
                <p className="font-bold text-2xl">{stats.dominantUtility}</p>
            </div>
        </div>
    );
};

export default MarketStats;
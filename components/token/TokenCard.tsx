import React from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';
import { Token } from '../../types';
import CheckCircleIcon from '../icons/CheckCircleIcon';
import StarIcon from '../icons/StarIcon';

interface TokenCardProps {
  token: Token;
  onSelectToken: (token: Token) => void;
  style?: React.CSSProperties;
  isWatched: boolean;
  onToggleWatchlist: (tokenId: string) => void;
}

const TokenCard: React.FC<TokenCardProps> = ({ token, onSelectToken, style, isWatched, onToggleWatchlist }) => {
  const priceChangeColor = token.priceChange24h >= 0 ? 'text-green-400' : 'text-red-400';
  const chartColor = token.priceChange24h >= 0 ? '#10B981' : '#F87171';

  // Use last 30 days for a cleaner preview chart
  const chartData = token.history.slice(-30);

  return (
    <div 
        style={style}
        className="relative bg-surface border border-border rounded-xl p-4 hover:border-primary transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-primary/20 opacity-0 animate-fade-in"
    >
        <button 
            onClick={(e) => { e.stopPropagation(); onToggleWatchlist(token.id); }}
            className="absolute top-2 right-2 p-1 rounded-full hover:bg-border transition z-10"
            aria-label={isWatched ? 'Remove from watchlist' : 'Add to watchlist'}
        >
            <StarIcon filled={isWatched} className={`w-6 h-6 ${isWatched ? 'text-yellow-400' : 'text-text-secondary'}`} />
        </button>
        <div className="cursor-pointer" onClick={() => onSelectToken(token)}>
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                <img src={token.imageUrl} alt={token.name} className="w-10 h-10 rounded-full" />
                <div>
                    <h3 className="font-bold text-lg text-text-primary">{token.name}</h3>
                    <p className="text-sm text-text-secondary">${token.symbol}</p>
                </div>
                </div>
                {token.utility.verified && <CheckCircleIcon className="w-6 h-6 text-secondary" />}
            </div>
            
            <div className="h-20 mb-3">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                        <YAxis domain={['dataMin', 'dataMax']} hide={true} />
                        <Line type="monotone" dataKey="price" stroke={chartColor} strokeWidth={2} dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            <div className="flex justify-between items-end">
                <div>
                    <p className="text-sm text-text-secondary">Price</p>
                    <p className="font-mono font-semibold text-text-primary">${token.price.toFixed(4)}</p>
                </div>
                <div className="text-right">
                    <p className="text-sm text-text-secondary">24h</p>
                    <p className={`font-semibold ${priceChangeColor}`}>{token.priceChange24h.toFixed(1)}%</p>
                </div>
            </div>
            <p className="text-xs text-text-secondary mt-2">MCap ${token.marketCap.toLocaleString()}</p>
        </div>
    </div>
  );
};

export default TokenCard;
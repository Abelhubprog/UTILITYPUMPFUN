import React, { useMemo } from 'react';
import { Token } from '../../types';

interface TopMoversProps {
  tokens: Token[];
  onSelectToken: (token: Token) => void;
}

const MoverList: React.FC<{ title: string, tokens: Token[], onSelectToken: (token: Token) => void, type: 'gainer' | 'loser' }> = ({ title, tokens, onSelectToken, type }) => (
    <div>
        <h4 className="text-lg font-bold mb-3">{title}</h4>
        <ul className="space-y-3">
            {tokens.map(token => (
                <li key={token.id}>
                    <button 
                        onClick={() => onSelectToken(token)}
                        className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-background transition text-left"
                    >
                        <img src={token.imageUrl} alt={token.name} className="w-9 h-9 rounded-full" />
                        <div className="flex-1">
                            <p className="font-semibold text-sm">{token.name}</p>
                            <p className="text-xs text-text-secondary">${token.symbol}</p>
                        </div>
                        <div className="text-right font-mono text-sm">
                            <p>${token.price.toFixed(4)}</p>
                            <p className={type === 'gainer' ? 'text-green-400' : 'text-red-400'}>
                                {token.priceChange24h.toFixed(1)}%
                            </p>
                        </div>
                    </button>
                </li>
            ))}
        </ul>
    </div>
);

const TopMovers: React.FC<TopMoversProps> = ({ tokens, onSelectToken }) => {
    const { topGainers, topLosers } = useMemo(() => {
        const sortedTokens = [...tokens].sort((a,b) => b.priceChange24h - a.priceChange24h);
        return {
            topGainers: sortedTokens.slice(0, 5),
            topLosers: sortedTokens.slice(-5).reverse()
        };
    }, [tokens]);

    return (
        <div>
            <h3 className="text-xl font-bold mb-4 text-center">Top Movers (24h)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <MoverList title="Top Gainers" tokens={topGainers} onSelectToken={onSelectToken} type="gainer" />
                <MoverList title="Top Losers" tokens={topLosers} onSelectToken={onSelectToken} type="loser" />
            </div>
        </div>
    );
};

export default TopMovers;
import React, { useMemo } from 'react';
import { Token } from '../../types';

interface RecentLaunchesProps {
  tokens: Token[];
  onSelectToken: (token: Token) => void;
}

const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return "just now";
};

const RecentLaunches: React.FC<RecentLaunchesProps> = ({ tokens, onSelectToken }) => {
    const recentTokens = useMemo(() => {
        return [...tokens]
            .sort((a,b) => b.launchDate.getTime() - a.launchDate.getTime())
            .slice(0, 7);
    }, [tokens]);
    
    return (
        <div className="h-full flex flex-col">
            <h3 className="text-xl font-bold mb-4 text-center">Recent Launches</h3>
            <ul className="space-y-3 flex-grow">
                 {recentTokens.map(token => (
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
                            <div className="text-right font-mono text-xs text-text-secondary">
                                {formatTimeAgo(token.launchDate)}
                            </div>
                        </button>
                    </li>
                 ))}
            </ul>
        </div>
    );
};

export default RecentLaunches;
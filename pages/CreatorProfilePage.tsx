
import React from 'react';
import { Token } from '../types';
import CreatorIcon from '../components/icons/CreatorIcon';
import TokenCard from '../components/token/TokenCard';

interface CreatorProfilePageProps {
    creatorId: string;
    tokens: Token[];
    onSelectToken: (token: Token) => void;
    onBack: () => void;
    watchlist: string[];
    onToggleWatchlist: (tokenId: string) => void;
}

const CreatorProfilePage: React.FC<CreatorProfilePageProps> = ({ creatorId, tokens, onSelectToken, onBack, watchlist, onToggleWatchlist }) => {

    const creatorTokens = tokens.filter(token => token.creator === creatorId);

    return (
        <div className="animate-fade-in">
            <button onClick={onBack} className="text-sm text-primary hover:underline mb-6">&larr; Back</button>
            <div className="text-center mb-8">
                <div className="inline-block p-4 bg-surface rounded-full border border-border mb-4">
                    <CreatorIcon className="w-12 h-12" />
                </div>
                <h2 className="text-3xl font-bold">Creator Profile</h2>
                <p className="text-text-secondary font-mono mt-2 break-all">{creatorId}</p>
            </div>

            <div className="border-t border-border pt-8">
                <h3 className="text-2xl font-bold mb-6">Tokens Created ({creatorTokens.length})</h3>
                {creatorTokens.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {creatorTokens.map((token, index) => (
                        <TokenCard 
                            key={token.id} 
                            token={token} 
                            onSelectToken={onSelectToken} 
                            style={{ animationDelay: `${index * 50}ms` }}
                            isWatched={watchlist.includes(token.id)}
                            onToggleWatchlist={onToggleWatchlist}
                        />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 text-text-secondary col-span-full">
                        <h3 className="text-xl font-semibold">This creator has not launched any tokens yet.</h3>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CreatorProfilePage;

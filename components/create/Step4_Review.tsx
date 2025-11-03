import React from 'react';
import { NewTokenData, Token } from '../../types';
import TokenCard from '../token/TokenCard';

interface Step4Props {
    data: NewTokenData;
}

const ReviewItem: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
    <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
        <dt className="text-sm font-medium text-text-secondary">{label}</dt>
        <dd className="mt-1 text-sm text-text-primary sm:mt-0 sm:col-span-2 font-mono break-all">{value}</dd>
    </div>
);


const Step4_Review: React.FC<Step4Props> = ({ data }) => {
    
    // Create a mock token for the preview card
    const INITIAL_MARKET_CAP = 5000;
    const TOTAL_SUPPLY = 1_000_000_000;
    const initialPrice = INITIAL_MARKET_CAP / TOTAL_SUPPLY;

    const previewToken: Token = {
        id: 'preview-id',
        name: data.name,
        symbol: data.symbol,
        imageUrl: data.imageUrl || `https://picsum.photos/seed/${data.symbol || 'TOKEN'}/100`,
        marketCap: INITIAL_MARKET_CAP,
        price: initialPrice,
        priceChange24h: 0,
        volume24h: INITIAL_MARKET_CAP * (data.creatorInitialBuyPercent / 100),
        creator: 'You',
        launchDate: new Date(),
        history: [{date: new Date().toISOString(), price: initialPrice, volume: 0}],
        socials: data.socials,
        utility: {
            ...data.utility,
            verified: false,
            details: {
                ...data.utility.details,
                stars: 0, forks: 0, openIssues: 0, followers: 0, contentHash: ''
            }
        }
    };
    
    const utilityDetailKey = Object.keys(data.utility.details).find(k => k !== 'media');
    const utilityDetailValue = data.utility.details[utilityDetailKey as keyof typeof data.utility.details];

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center">Review & Launch</h2>
            <p className="text-text-secondary text-center">This is a summary of your new token. Please review all details carefully before launching.</p>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                <div className="bg-background p-4 rounded-lg border border-border">
                    <h3 className="font-bold mb-2">Token Configuration</h3>
                    <dl className="divide-y divide-border">
                       <ReviewItem label="Name" value={data.name} />
                       <ReviewItem label="Symbol" value={data.symbol} />
                       <ReviewItem label="Image URL" value={data.imageUrl || 'Default'} />
                       <ReviewItem label="Website" value={data.socials.website || 'N/A'} />
                       <ReviewItem label="Twitter" value={data.socials.twitter || 'N/A'} />
                       <ReviewItem label="Telegram" value={data.socials.telegram || 'N/A'} />
                       <ReviewItem label="Utility Type" value={data.utility.type} />
                       <ReviewItem label="Utility Desc." value={<span className="font-sans whitespace-pre-wrap">{data.utility.description}</span>} />
                       {utilityDetailValue && <ReviewItem label="Utility Link" value={utilityDetailValue as string} />}
                       {data.utility.details.media && <ReviewItem label="Utility Media" value={data.utility.details.media.name} />}
                       <ReviewItem label="Total Supply" value="1,000,000,000" />
                       <ReviewItem label="Initial MCap" value={`~$${INITIAL_MARKET_CAP.toLocaleString()}`} />
                       <ReviewItem label="Creator Buy" value={`${data.creatorInitialBuyPercent}%`} />
                    </dl>
                </div>
                 <div className="flex flex-col items-center">
                    <h3 className="font-bold mb-4 text-center">Token Card Preview</h3>
                    <div className="w-full max-w-xs">
                         <TokenCard 
                            token={previewToken}
                            onSelectToken={() => {}}
                            isWatched={false}
                            onToggleWatchlist={() => {}}
                         />
                    </div>
                </div>
            </div>

            <div className="mt-6 p-4 bg-yellow-900/30 border border-yellow-700 rounded-lg text-yellow-300 text-sm">
                <strong>Disclaimer:</strong> Launching a token is a final action. Ensure all information is correct. You are responsible for the token you create.
            </div>
        </div>
    );
};

export default Step4_Review;

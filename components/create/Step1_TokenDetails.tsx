import React from 'react';
import { NewTokenData } from '../../types';
import WebsiteIcon from '../icons/WebsiteIcon';
import TwitterIcon from '../icons/TwitterIcon';
import TelegramIcon from '../icons/TelegramIcon';

interface Step1Props {
    data: NewTokenData;
    onUpdate: (data: Partial<NewTokenData>) => void;
}

const Step1_TokenDetails: React.FC<Step1Props> = ({ data, onUpdate }) => {
    
    const handleSocialsUpdate = (field: keyof NewTokenData['socials'], value: string) => {
        onUpdate({ socials: { ...data.socials, [field]: value } });
    }

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center">Define Your Token</h2>
            <p className="text-text-secondary text-center">This is the core identity of your token. Choose a name and symbol that represents your project.</p>
            
            <div>
                <label htmlFor="tokenName" className="block text-sm font-medium text-text-secondary mb-1">Token Name</label>
                <input
                    id="tokenName"
                    type="text"
                    placeholder="e.g., SolWriter AI"
                    value={data.name}
                    onChange={(e) => onUpdate({ name: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                />
            </div>

            <div>
                <label htmlFor="tokenSymbol" className="block text-sm font-medium text-text-secondary mb-1">Symbol (Ticker)</label>
                <input
                    id="tokenSymbol"
                    type="text"
                    maxLength={8}
                    placeholder="e.g., SWAI"
                    value={data.symbol}
                    onChange={(e) => onUpdate({ symbol: e.target.value.toUpperCase() })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none font-mono"
                />
            </div>
            
            <div>
                <label htmlFor="imageUrl" className="block text-sm font-medium text-text-secondary mb-1">Image URL</label>
                <input
                    id="imageUrl"
                    type="text"
                    placeholder="https://example.com/logo.png"
                    value={data.imageUrl}
                    onChange={(e) => onUpdate({ imageUrl: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                />
                 <p className="text-xs text-text-secondary mt-1">Link to a square image (e.g., PNG, JPG). A 100x100px image is recommended.</p>
            </div>

            <div className="space-y-4 pt-4 border-t border-border">
                <h3 className="text-lg font-semibold text-center">Social Links (Optional)</h3>
                 <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <WebsiteIcon className="w-5 h-5 text-text-secondary" />
                    </div>
                    <input type="text" placeholder="https://yourproject.com" value={data.socials.website} onChange={e => handleSocialsUpdate('website', e.target.value)} className="w-full bg-background border border-border rounded-lg pl-10 pr-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none" />
                </div>
                 <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <TwitterIcon className="w-5 h-5 text-text-secondary" />
                    </div>
                    <input type="text" placeholder="https://x.com/yourproject" value={data.socials.twitter} onChange={e => handleSocialsUpdate('twitter', e.target.value)} className="w-full bg-background border border-border rounded-lg pl-10 pr-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none" />
                </div>
                 <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <TelegramIcon className="w-5 h-5 text-text-secondary" />
                    </div>
                    <input type="text" placeholder="https://t.me/yourproject" value={data.socials.telegram} onChange={e => handleSocialsUpdate('telegram', e.target.value)} className="w-full bg-background border border-border rounded-lg pl-10 pr-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none" />
                </div>
            </div>
        </div>
    );
};

export default Step1_TokenDetails;

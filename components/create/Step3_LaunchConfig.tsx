import React from 'react';
import { NewTokenData } from '../../types';

interface Step3Props {
    data: NewTokenData;
    onUpdate: (data: Partial<NewTokenData>) => void;
}

const Step3_LaunchConfig: React.FC<Step3Props> = ({ data, onUpdate }) => {
    
    const BASE_MCAP = 5000;
    
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center">Launch Configuration</h2>
            <p className="text-text-secondary text-center">Your token will launch on a bonding curve. All buys and sells after launch will affect the token's price along this curve.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
                 <div className="bg-background p-4 rounded-lg border border-border">
                    <p className="text-sm text-text-secondary">Total Supply</p>
                    <p className="text-2xl font-bold font-mono text-primary">1,000,000,000</p>
                </div>
                 <div className="bg-background p-4 rounded-lg border border-border">
                    <p className="text-sm text-text-secondary">Initial Market Cap</p>
                    <p className="text-2xl font-bold font-mono text-primary">~$5,000</p>
                </div>
            </div>

            <div>
                <label htmlFor="creatorBuy" className="block text-sm font-medium text-text-secondary mb-2">
                    Your Initial Buy ({data.creatorInitialBuyPercent}%)
                </label>
                <input
                    id="creatorBuy"
                    type="range"
                    min="0"
                    max="20"
                    step="1"
                    value={data.creatorInitialBuyPercent}
                    onChange={(e) => onUpdate({ creatorInitialBuyPercent: parseInt(e.target.value, 10) })}
                    className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer range-thumb"
                />
                 <p className="text-sm text-text-secondary mt-2">
                    You will be the first buyer, purchasing {data.creatorInitialBuyPercent}% of the initial available tokens. 
                    This corresponds to a buy of ~<span className="font-bold text-text-primary">${(BASE_MCAP * (data.creatorInitialBuyPercent / 100)).toLocaleString()}</span>.
                </p>
            </div>
            
            {/* Fix: Removed non-standard "jsx" prop from style tag. */}
            <style>{`
                .range-thumb::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    width: 20px;
                    height: 20px;
                    background: #4F46E5;
                    cursor: pointer;
                    border-radius: 50%;
                }
                .range-thumb::-moz-range-thumb {
                    width: 20px;
                    height: 20px;
                    background: #4F46E5;
                    cursor: pointer;
                    border-radius: 50%;
                    border: none;
                }
            `}</style>
        </div>
    );
};

export default Step3_LaunchConfig;
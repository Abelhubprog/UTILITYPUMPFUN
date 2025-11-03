import React, { useState } from 'react';
import { TradingRule } from '../../types';
import { useToast } from '../../contexts/ToastContext';
import PlusCircleIcon from '../icons/PlusCircleIcon';
import TrashIcon from '../icons/TrashIcon';

interface AiTradingAutomationProps {
    tokenPrice: number;
    rules: TradingRule[];
    onAddRule: (rule: Omit<TradingRule, 'id' | 'tokenId'>) => void;
    onDeleteRule: (ruleId: string) => void;
}

const AiTradingAutomation: React.FC<AiTradingAutomationProps> = ({ tokenPrice, rules, onAddRule, onDeleteRule }) => {
    const [type, setType] = useState<'buy' | 'sell'>('buy');
    const [targetPrice, setTargetPrice] = useState('');
    const [amountUSD, setAmountUSD] = useState('');
    const { addToast } = useToast();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const priceValue = parseFloat(targetPrice);
        const amountValue = parseFloat(amountUSD);

        if (isNaN(priceValue) || priceValue <= 0 || isNaN(amountValue) || amountValue <= 0) {
            addToast('Please enter valid price and amount values.', 'error');
            return;
        }

        if (type === 'buy' && priceValue >= tokenPrice) {
            addToast('Buy price must be below the current price.', 'error');
            return;
        }
        if (type === 'sell' && priceValue <= tokenPrice) {
            addToast('Sell price must be above the current price.', 'error');
            return;
        }

        onAddRule({
            type,
            condition: type === 'buy' ? 'price_below' : 'price_above',
            value: priceValue,
            amountUSD: amountValue
        });

        setTargetPrice('');
        setAmountUSD('');
    };

    return (
        <div>
            <h3 className="text-xl font-bold mb-4">AI Trading Automation</h3>
            <p className="text-sm text-text-secondary mb-6">
                Create rules to automatically trade this token based on price movements. The system will execute the trade once the condition is met.
            </p>
            
            <form onSubmit={handleSubmit} className="bg-background p-4 rounded-lg border border-border grid grid-cols-1 md:grid-cols-4 gap-4 items-end mb-6">
                <div className="flex flex-col">
                    <label className="text-xs text-text-secondary mb-1">Action</label>
                    <select value={type} onChange={e => setType(e.target.value as 'buy'|'sell')} className="bg-surface border border-border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none">
                        <option value="buy">Buy</option>
                        <option value="sell">Sell</option>
                    </select>
                </div>
                 <div className="flex flex-col">
                    <label className="text-xs text-text-secondary mb-1">
                        {type === 'buy' ? 'When price is below' : 'When price is above'}
                    </label>
                    <input type="number" step="any" placeholder="0.00" value={targetPrice} onChange={e => setTargetPrice(e.target.value)} className="w-full bg-surface border border-border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none font-mono" />
                </div>
                 <div className="flex flex-col">
                    <label className="text-xs text-text-secondary mb-1">Trade Amount (USD)</label>
                    <input type="number" placeholder="100.00" value={amountUSD} onChange={e => setAmountUSD(e.target.value)} className="w-full bg-surface border border-border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none font-mono" />
                </div>
                <button type="submit" className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-semibold py-2 px-4 rounded-lg transition w-full">
                    <PlusCircleIcon className="w-5 h-5" />
                    <span>Create Rule</span>
                </button>
            </form>

            <div>
                <h4 className="font-bold mb-2">Active Rules ({rules.length})</h4>
                {rules.length === 0 ? (
                    <p className="text-sm text-text-secondary text-center py-8 bg-background rounded-lg border border-border">No active rules for this token.</p>
                ) : (
                    <ul className="space-y-2">
                        {rules.map(rule => (
                            <li key={rule.id} className="bg-background p-3 rounded-lg border border-border flex justify-between items-center animate-slide-in-down">
                                <div className="flex items-center gap-3 font-mono text-sm">
                                    <span className={`font-bold ${rule.type === 'buy' ? 'text-green-400' : 'text-red-400'}`}>{rule.type.toUpperCase()}</span>
                                    <span>${rule.amountUSD.toFixed(2)}</span>
                                    <span>when price</span>
                                    <span>{rule.condition === 'price_below' ? '<=' : '>='}</span>
                                    <span>${rule.value.toFixed(4)}</span>
                                </div>
                                <button onClick={() => onDeleteRule(rule.id)} className="p-1 text-text-secondary hover:text-red-500 transition" aria-label="Delete rule">
                                    <TrashIcon className="w-5 h-5" />
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

        </div>
    );
};

export default AiTradingAutomation;

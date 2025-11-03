import React, { useState } from 'react';
import { Token } from '../../types';
import { useToast } from '../../contexts/ToastContext';

interface TradeInterfaceProps {
    token: Token;
    onTrade: (tradeType: 'buy' | 'sell', usdAmount: number) => void;
}

const TradeInterface: React.FC<TradeInterfaceProps> = ({ token, onTrade }) => {
    const [amount, setAmount] = useState('');
    const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
    const { addToast } = useToast();

    const handleTrade = () => {
        const usdAmount = parseFloat(amount);
        if (!amount || usdAmount <= 0) {
            addToast('Please enter a valid amount.', 'error');
            return;
        }
        onTrade(tradeType, usdAmount);
        setAmount('');
    }
    
    return (
        <div className="h-full flex flex-col justify-between">
            <h3 className="text-xl font-bold mb-4">Trade ${token.symbol}</h3>
            <div className="flex mb-4">
                <button 
                    onClick={() => setTradeType('buy')}
                    className={`w-1/2 py-2 text-center font-semibold rounded-l-lg transition ${tradeType === 'buy' ? 'bg-primary text-white' : 'bg-border text-text-secondary hover:bg-opacity-70'}`}>
                    Buy
                </button>
                <button 
                    onClick={() => setTradeType('sell')}
                    className={`w-1/2 py-2 text-center font-semibold rounded-r-lg transition ${tradeType === 'sell' ? 'bg-red-600 text-white' : 'bg-border text-text-secondary hover:bg-opacity-70'}`}>
                    Sell
                </button>
            </div>
            <div className="space-y-4 flex-grow">
                <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">Amount (USD)</label>
                    <input 
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.0"
                        className="w-full bg-background border border-border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none font-mono"
                    />
                </div>
                <div>
                     <label className="block text-sm font-medium text-text-secondary mb-1">You receive approx. ({token.symbol})</label>
                     <p className="w-full bg-background border border-border rounded-lg px-3 py-2 font-mono h-10 flex items-center">
                        {amount && parseFloat(amount) > 0 ? (parseFloat(amount) / token.price).toFixed(2) : '0.00'}
                     </p>
                </div>
            </div>
            <button 
                onClick={handleTrade}
                className={`w-full mt-4 text-white font-bold py-3 px-4 rounded-lg transition ${tradeType === 'buy' ? 'bg-primary hover:bg-primary-hover' : 'bg-red-600 hover:bg-red-700'}`}>
                {tradeType === 'buy' ? 'Buy' : 'Sell'} {token.symbol}
            </button>
        </div>
    );
};

export default TradeInterface;
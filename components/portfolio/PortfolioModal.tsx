import React, { useMemo, useEffect } from 'react';
import { PortfolioHolding, Token } from '../../types';
import XIcon from '../icons/XIcon';

interface PortfolioModalProps {
    isOpen: boolean;
    onClose: () => void;
    portfolio: Record<string, PortfolioHolding>;
    tokens: Token[];
}

const PortfolioModal: React.FC<PortfolioModalProps> = ({ isOpen, onClose, portfolio, tokens }) => {

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const portfolioData = useMemo(() => {
        return Object.entries(portfolio)
            .map(([tokenId, holding]) => {
                const tokenInfo = tokens.find(t => t.id === tokenId);
                if (!tokenInfo) return null;

                // Fix: Cast `holding` to `PortfolioHolding` as its type is not correctly inferred from `Object.entries`.
                const typedHolding = holding as PortfolioHolding;

                const currentPrice = tokenInfo.price;
                const currentValue = typedHolding.amount * currentPrice;
                const avgBuyPrice = typedHolding.amount > 0 ? typedHolding.totalSpentUSD / typedHolding.amount : 0;
                const pnl = currentValue - typedHolding.totalSpentUSD;
                const pnlPercent = typedHolding.totalSpentUSD > 0 ? (pnl / typedHolding.totalSpentUSD) * 100 : 0;
                
                return { ...tokenInfo, ...typedHolding, currentValue, avgBuyPrice, pnl, pnlPercent };
            })
            .filter(Boolean)
            .sort((a,b) => b.currentValue - a.currentValue);
    }, [portfolio, tokens]);

    const totals = useMemo(() => {
        return portfolioData.reduce((acc, item) => {
            acc.totalValue += item.currentValue;
            acc.totalSpent += item.totalSpentUSD;
            return acc;
        }, { totalValue: 0, totalSpent: 0 });
    }, [portfolioData]);

    const totalPnl = totals.totalValue - totals.totalSpent;
    const totalPnlPercent = totals.totalSpent > 0 ? (totalPnl / totals.totalSpent) * 100 : 0;

    if (!isOpen) return null;

    const pnlColor = (pnl: number) => pnl >= 0 ? 'text-green-400' : 'text-red-400';

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-70 z-[60] flex items-center justify-center p-4 animate-fade-in"
            onClick={onClose}
        >
            <div 
                className="bg-surface rounded-xl border border-border w-full max-w-4xl max-h-[90vh] flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b border-border">
                    <h2 className="text-2xl font-bold">My Portfolio</h2>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-border transition">
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>

                <div className="flex-grow overflow-y-auto">
                    {portfolioData.length === 0 ? (
                        <div className="text-center py-20 text-text-secondary">
                            <h3 className="text-xl font-semibold">Your portfolio is empty</h3>
                            <p>Start trading on the token pages to see your holdings here.</p>
                        </div>
                    ) : (
                        <div className="relative">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-text-secondary uppercase bg-background sticky top-0">
                                    <tr>
                                        <th scope="col" className="px-6 py-3">Asset</th>
                                        <th scope="col" className="px-6 py-3 text-right">Holdings</th>
                                        <th scope="col" className="px-6 py-3 text-right">Avg. Buy Price</th>
                                        <th scope="col" className="px-6 py-3 text-right">Current Value</th>
                                        <th scope="col" className="px-6 py-3 text-right">P/L</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {portfolioData.map(item => (
                                        <tr key={item.id} className="border-b border-border hover:bg-background">
                                            <td className="px-6 py-4 font-medium whitespace-nowrap">
                                                <div className="flex items-center gap-3">
                                                    <img src={item.imageUrl} alt={item.name} className="w-8 h-8 rounded-full" />
                                                    <div>
                                                        <div className="font-bold">{item.name}</div>
                                                        <div className="text-text-secondary">${item.symbol}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right font-mono">
                                                <div>{item.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}</div>
                                                <div className="text-text-secondary text-xs">${(item.amount * item.price).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                                            </td>
                                            <td className="px-6 py-4 text-right font-mono">${item.avgBuyPrice.toFixed(4)}</td>
                                            <td className="px-6 py-4 text-right font-mono">${item.currentValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                            <td className={`px-6 py-4 text-right font-mono font-semibold ${pnlColor(item.pnl)}`}>
                                                <div>{item.pnl >= 0 ? '+' : '-'}${Math.abs(item.pnl).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                                                <div className="text-xs">({item.pnlPercent.toFixed(2)}%)</div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {portfolioData.length > 0 && (
                    <div className="p-4 border-t border-border bg-background rounded-b-xl grid grid-cols-3 gap-4">
                        <div>
                            <p className="text-sm text-text-secondary">Total Portfolio Value</p>
                            <p className="text-2xl font-bold font-mono">${totals.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                        </div>
                         <div>
                            <p className="text-sm text-text-secondary">Total Investment</p>
                            <p className="text-lg font-mono">${totals.totalSpent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                        </div>
                        <div>
                            <p className="text-sm text-text-secondary">Total P/L</p>
                             <p className={`text-lg font-mono font-semibold ${pnlColor(totalPnl)}`}>
                                {totalPnl >= 0 ? '+' : '-'}${Math.abs(totalPnl).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                <span className="text-sm ml-2">({totalPnlPercent.toFixed(2)}%)</span>
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PortfolioModal;
import React, { useState, useEffect } from 'react';
import { Token, UtilityType, Holder, Trade, TradingRule } from '../types';
import TokenChart from '../components/token/TokenChart';
import UtilityDisplay from '../components/token/UtilityDisplay';
import BubbleMap from '../components/token/BubbleMap';
import AiAgentInteraction from '../components/token/AiAgentInteraction';
import StarIcon from '../components/icons/StarIcon';
import Tabs from '../components/ui/Tabs';
import TradeInterface from '../components/token/TradeInterface';
import { generateSingleTrade, generateSingleApiCheck, generateSingleGitHubEvent } from '../hooks/useMockData';
import VerificationModal from '../components/token/verification/VerificationModal';
import CreatorIcon from '../components/icons/CreatorIcon';
import AiTradingAutomation from '../components/token/AiTradingAutomation';
import useLocalStorage from '../hooks/useLocalStorage';
import { useToast } from '../contexts/ToastContext';
import AiInsightsTab from '../components/token/AiInsightsTab';
import WebsiteIcon from '../components/icons/WebsiteIcon';
import TwitterIcon from '../components/icons/TwitterIcon';
import TelegramIcon from '../components/icons/TelegramIcon';

interface TokenDetailPageProps {
  token: Token;
  onBack: () => void;
  isWatched: boolean;
  onToggleWatchlist: (tokenId: string) => void;
  getHolders: (marketCap: number, price: number) => Holder[];
  getTrades: (price: number) => Trade[];
  onTrade: (tokenId: string, tradeType: 'buy' | 'sell', usdAmount: number) => void;
  onSelectCreator: (creatorId: string) => void;
  walletAddress: string | null;
  onVerificationSuccess: (tokenId: string) => void;
}

const formatNumber = (num: number) => {
    if (num >= 1_000_000_000) return `${(num / 1_000_000_000).toFixed(2)}B`;
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(2)}M`;
    if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
    return num.toString();
};


const TradesFeed: React.FC<{ trades: Trade[], symbol: string }> = ({ trades, symbol }) => (
     <div className="h-full flex flex-col">
        <h3 className="text-xl font-bold mb-4">Live Trades</h3>
        <div className="flex-grow overflow-y-auto pr-2">
            <table className="w-full text-xs">
                <thead>
                    <tr className="text-text-secondary">
                        <th className="text-left font-normal pb-2">Price (USD)</th>
                        <th className="text-right font-normal pb-2">Amount ({symbol})</th>
                        <th className="text-right font-normal pb-2">Time</th>
                    </tr>
                </thead>
            </table>
            <div className="h-[300px] overflow-y-auto">
                 <table className="w-full text-xs font-mono">
                    <tbody>
                        {trades.map(trade => (
                            <tr key={trade.id} className={`border-b border-border/50 ${trade.isNew ? (trade.type === 'buy' ? 'animate-flash-green' : 'animate-flash-red') : ''}`}>
                                <td className={`py-1.5 text-left ${trade.type === 'buy' ? 'text-green-400' : 'text-red-400'}`}>${trade.price.toFixed(4)}</td>
                                <td className="py-1.5 text-right">{trade.amount.toFixed(2)}</td>
                                <td className="py-1.5 text-right text-text-secondary">{trade.timestamp.toLocaleTimeString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
);


const TokenDetailPage: React.FC<TokenDetailPageProps> = ({ 
    token, onBack, isWatched, onToggleWatchlist, getHolders, getTrades, onTrade, onSelectCreator, walletAddress, onVerificationSuccess
}) => {
  const [liveTokenData, setLiveTokenData] = useState<Token>(token);
  const [holders, setHolders] = useState<Holder[]>([]);
  const [trades, setTrades] = useState<Trade[]>([]);
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
  const [rules, setRules] = useLocalStorage<TradingRule[]>(`trading-rules-${token.id}`, []);
  const { addToast } = useToast();

  useEffect(() => {
    setHolders(getHolders(token.marketCap, token.price));
    setTrades(getTrades(token.price));
  }, [token.id, getHolders, getTrades, token.marketCap, token.price]);

  // Live trades simulation
  useEffect(() => {
    const interval = setInterval(() => {
        const newTrade = generateSingleTrade(token.price);
        setTrades(prev => [
            {...newTrade, isNew: true},
            ...prev.map(t => ({...t, isNew: false}))
        ].slice(0, 100));
    }, 2500);
    return () => clearInterval(interval);
  }, [token.price]);
  
  // Live utility monitoring simulation
  useEffect(() => {
    setLiveTokenData(token); // Reset on token change
    const interval = setInterval(() => {
        setLiveTokenData(current => {
            let utility = { ...current.utility };
            if (utility.apiHealthHistory) {
                const newCheck = generateSingleApiCheck();
                utility.apiHealthHistory = [newCheck, ...utility.apiHealthHistory.slice(0, 29)];
            }
            if (utility.githubActivityFeed && Math.random() < 0.15) { // 15% chance every 5s
                const newEvent = generateSingleGitHubEvent();
                utility.githubActivityFeed = [newEvent, ...utility.githubActivityFeed.slice(0, 9)];
            }
            return { ...current, utility };
        });
    }, 5000); // Update every 5 seconds
    return () => clearInterval(interval);
  }, [token]);


  // AI Trading rule execution check
  useEffect(() => {
    const executedRuleIds: string[] = [];
    rules.forEach(rule => {
      let triggered = false;
      if (rule.type === 'buy' && rule.condition === 'price_below' && token.price <= rule.value) {
        addToast(`AI Trade Executed: Buying $${rule.amountUSD} of $${token.symbol}`, 'success');
        onTrade(token.id, 'buy', rule.amountUSD);
        triggered = true;
      } else if (rule.type === 'sell' && rule.condition === 'price_above' && token.price >= rule.value) {
        addToast(`AI Trade Executed: Selling $${rule.amountUSD} of $${token.symbol}`, 'success');
        onTrade(token.id, 'sell', rule.amountUSD);
        triggered = true;
      }

      if (triggered) {
        executedRuleIds.push(rule.id);
      }
    });

    if (executedRuleIds.length > 0) {
      setRules(prevRules => prevRules.filter(r => !executedRuleIds.includes(r.id)));
    }
  }, [token.price, rules, token.id, token.symbol, onTrade, addToast, setRules]);


  const handleVerificationRequest = () => {
      setIsVerificationModalOpen(true);
  }

  const handleVerificationComplete = () => {
    setIsVerificationModalOpen(false);
    onVerificationSuccess(token.id);
  }

  const handleAddRule = (rule: Omit<TradingRule, 'id' | 'tokenId'>) => {
    const newRule: TradingRule = {
        ...rule,
        id: `rule-${Date.now()}`,
        tokenId: token.id
    };
    setRules(prev => [...prev, newRule]);
    addToast('New AI trading rule created!', 'info');
  };

  const handleDeleteRule = (ruleId: string) => {
    setRules(prev => prev.filter(r => r.id !== ruleId));
    addToast('AI trading rule removed.', 'info');
  };

  const isCreator = token.creator === walletAddress;
  const priceChangeColor = token.priceChange24h >= 0 ? 'text-green-400' : 'text-red-400';
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'holders', label: 'Holders' },
    { id: 'automation', label: 'AI Trading' },
    { id: 'insights', label: 'AI Insights' },
  ];

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <button onClick={onBack} className="text-sm text-primary hover:underline mb-4">&larr; Back to all tokens</button>
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
            <div className="flex items-center gap-4">
                <img src={token.imageUrl} alt={token.name} className="w-16 h-16 rounded-full" />
                <div>
                    <h2 className="text-3xl font-bold flex items-center gap-3">
                        {token.name}
                    </h2>
                    <p className="text-lg text-text-secondary">${token.symbol}</p>
                </div>
            </div>
             <div className="flex items-center gap-4">
                <div className="text-right">
                    <p className="text-3xl font-mono font-bold">${token.price.toFixed(4)}</p>
                    <p className={`font-semibold ${priceChangeColor}`}>{token.priceChange24h.toFixed(1)}% (24h)</p>
                </div>
                <button 
                    onClick={() => onToggleWatchlist(token.id)}
                    className="p-2 rounded-full hover:bg-border transition"
                    aria-label={isWatched ? 'Remove from watchlist' : 'Add to watchlist'}
                >
                    <StarIcon filled={isWatched} className={`w-7 h-7 ${isWatched ? 'text-yellow-400' : 'text-text-secondary'}`} />
                </button>
             </div>
        </div>
        <div className="flex items-center justify-center gap-4 mt-4 py-2">
            {token.socials?.website && (
                <a href={token.socials.website} target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-primary transition" title="Website">
                    <WebsiteIcon className="w-6 h-6" />
                </a>
            )}
             {token.socials?.twitter && (
                <a href={token.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-primary transition" title="Twitter">
                    <TwitterIcon className="w-6 h-6" />
                </a>
            )}
             {token.socials?.telegram && (
                <a href={token.socials.telegram} target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-primary transition" title="Telegram">
                    <TelegramIcon className="w-6 h-6" />
                </a>
            )}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2 text-center">
            <div className="bg-surface p-3 rounded-lg border border-border">
                <p className="text-xs text-text-secondary uppercase">Market Cap</p>
                <p className="font-bold text-lg font-mono">${formatNumber(token.marketCap)}</p>
            </div>
            <button onClick={() => onSelectCreator(token.creator)} className="bg-surface p-3 rounded-lg border border-border hover:border-primary transition group">
                <p className="text-xs text-text-secondary uppercase flex items-center justify-center gap-1">
                    <CreatorIcon className="w-4 h-4" />
                    Creator
                </p>
                <p className="font-bold text-lg font-mono truncate group-hover:text-primary transition">{token.creator}</p>
            </button>
             <div className="bg-surface p-3 rounded-lg border border-border">
                <p className="text-xs text-text-secondary uppercase">Launch Date</p>
                <p className="font-bold text-lg">{token.launchDate.toLocaleDateString()}</p>
            </div>
             <div className="bg-surface p-3 rounded-lg border border-border">
                <p className="text-xs text-text-secondary uppercase">Utility Type</p>
                <p className="font-bold text-lg">{token.utility.type}</p>
            </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface border border-border rounded-xl p-4 sm:p-6">
            <Tabs tabs={tabs}>
                {(activeTab) => (
                    <div className="pt-6">
                        {activeTab === 'overview' && (
                            <div className="space-y-8">
                                <TokenChart data={token.history} />
                                {token.utility.type === UtilityType.AIAgent ? (
                                    <AiAgentInteraction utility={token.utility} />
                                ) : (
                                    <UtilityDisplay 
                                      utility={liveTokenData.utility} 
                                      isCreator={isCreator}
                                      onVerifyClick={handleVerificationRequest}
                                    />
                                )}
                            </div>
                        )}
                        {activeTab === 'holders' && <BubbleMap holders={holders} />}
                         {activeTab === 'automation' && (
                            <AiTradingAutomation
                                tokenPrice={token.price}
                                rules={rules}
                                onAddRule={handleAddRule}
                                onDeleteRule={handleDeleteRule}
                             />
                         )}
                         {activeTab === 'insights' && <AiInsightsTab token={token} />}
                    </div>
                )}
            </Tabs>
        </div>
        <div className="space-y-6">
            <div className="bg-surface border border-border rounded-xl p-4 sm:p-6">
                <TradeInterface token={token} onTrade={(type, amount) => onTrade(token.id, type, amount)} />
            </div>
            <div className="bg-surface border border-border rounded-xl p-4 sm:p-6">
                <TradesFeed trades={trades} symbol={token.symbol}/>
            </div>
        </div>
      </div>
      <VerificationModal
        isOpen={isVerificationModalOpen}
        onClose={() => setIsVerificationModalOpen(false)}
        token={token}
        onSuccess={handleVerificationComplete}
      />
    </div>
  );
};

export default TokenDetailPage;

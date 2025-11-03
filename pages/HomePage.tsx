import React, { useState, useMemo } from 'react';
import { Token, UtilityType } from '../types';
import TokenCard from '../components/token/TokenCard';
import SortIcon from '../components/icons/SortIcon';
import Switch from '../components/ui/Switch';

interface HomePageProps {
  tokens: Token[];
  onSelectToken: (token: Token) => void;
  watchlist: string[];
  onToggleWatchlist: (tokenId: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ tokens, onSelectToken, watchlist, onToggleWatchlist }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [utilityFilter, setUtilityFilter] = useState('All');
  const [sortKey, setSortKey] = useState<'marketCap' | 'price' | 'priceChange24h'>('marketCap');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [showWatchlistOnly, setShowWatchlistOnly] = useState(false);

  const filteredAndSortedTokens = useMemo(() => {
    let processedTokens = [...tokens];
    
    // Filter by watchlist
    if (showWatchlistOnly) {
      processedTokens = processedTokens.filter(token => watchlist.includes(token.id));
    }

    // Filter by search query
    if (searchQuery) {
      processedTokens = processedTokens.filter(token =>
        token.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        token.symbol.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by utility type
    if (utilityFilter !== 'All') {
      processedTokens = processedTokens.filter(token => token.utility.type === utilityFilter);
    }

    // Sort
    processedTokens.sort((a, b) => {
      if (sortDirection === 'asc') {
        return a[sortKey] - b[sortKey];
      }
      return b[sortKey] - a[sortKey];
    });

    return processedTokens;
  }, [tokens, searchQuery, utilityFilter, sortKey, sortDirection, showWatchlistOnly, watchlist]);

  const toggleSortDirection = () => {
    setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'));
  };
  
  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-4xl font-extrabold mb-2">Discover Utility-Backed Tokens</h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Explore a new wave of Solana tokens, each with verifiable, real-world utility.
          From AI agents to open-source funding, find projects with substance.
        </p>
      </div>

      <div className="mb-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 gap-4">
          <div className="flex items-center gap-4 w-full md:w-auto">
             <Switch 
                checked={showWatchlistOnly}
                onChange={setShowWatchlistOnly}
                label="Watchlist Only"
            />
          </div>
          <input
            type="text"
            placeholder="Search by name or symbol..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:w-1/3 bg-surface border border-border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
          />
          <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
              <select 
                value={utilityFilter}
                onChange={(e) => setUtilityFilter(e.target.value)}
                className="bg-surface border border-border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none w-full sm:w-auto"
              >
                  <option value="All">All Utilities</option>
                  {Object.values(UtilityType).map(type => (
                      <option key={type} value={type}>{type}</option>
                  ))}
              </select>
              <div className="flex items-center w-full sm:w-auto">
                <select 
                    value={sortKey}
                    onChange={(e) => setSortKey(e.target.value as any)}
                    className="bg-surface border border-border rounded-l-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none w-full"
                >
                    <option value="marketCap">Sort by Market Cap</option>
                    <option value="price">Sort by Price</option>
                    <option value="priceChange24h">Sort by 24h Change</option>
                </select>
                <button onClick={toggleSortDirection} className="bg-surface border-t border-b border-r border-border p-2 rounded-r-lg hover:bg-border transition">
                    <SortIcon direction={sortDirection} className="w-5 h-5" />
                </button>
              </div>
          </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredAndSortedTokens.map((token, index) => (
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
       {filteredAndSortedTokens.length === 0 && (
          <div className="text-center py-16 text-text-secondary col-span-full">
              <h3 className="text-xl font-semibold">No tokens match your criteria</h3>
              <p>Try adjusting your search or filters.</p>
          </div>
      )}
    </div>
  );
};

export default HomePage;
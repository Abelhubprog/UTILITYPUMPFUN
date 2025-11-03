import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import TokenDetailPage from './pages/TokenDetailPage';
import { useMockData as useInitialData } from './hooks/useMockData';
import useLocalStorage from './hooks/useLocalStorage';
import { Token, PortfolioHolding, NewTokenData } from './types';
import { ToastProvider, useToast } from './contexts/ToastContext';
import PortfolioModal from './components/portfolio/PortfolioModal';
import CreatorProfilePage from './pages/CreatorProfilePage';
import CreateTokenPage from './pages/CreateTokenPage';
import { generatePriceHistory } from './hooks/useMockData';
import DashboardPage from './pages/DashboardPage';

const AppContent: React.FC = () => {
  const { loading: initialLoading, tokens: initialTokens, getHolders, getTrades } = useInitialData();
  const [tokens, setTokens] = useState<Token[]>([]);
  const [view, setView] = useState<'explorer' | 'dashboard'>('explorer');
  const [selectedTokenId, setSelectedTokenId] = useState<string | null>(null);
  const [selectedCreator, setSelectedCreator] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isDarkMode, setIsDarkMode] = useLocalStorage('darkMode', true);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [watchlist, setWatchlist] = useLocalStorage<string[]>('watchlist', []);
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);
  const [portfolio, setPortfolio] = useLocalStorage<Record<string, PortfolioHolding>>('portfolio', {});
  const { addToast } = useToast();

  useEffect(() => {
    if (initialTokens.length > 0) {
      setTokens(initialTokens);
    }
  }, [initialTokens]);

  // Real-time price simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setTokens(currentTokens => 
        currentTokens.map(token => {
          const change = (Math.random() - 0.5) * 0.01; // +/- 0.5%
          const newPrice = Math.max(0.0001, token.price * (1 + change));
          return { ...token, price: newPrice };
        })
      );
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, []);


  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  const handleConnectWallet = () => {
    if (walletAddress) {
      setWalletAddress(null);
      addToast('Wallet disconnected', 'info');
    } else {
      const mockAddress = `sol...${Math.random().toString(36).substring(2, 6)}`;
      setWalletAddress(mockAddress);
      addToast('Wallet connected successfully!', 'success');
    }
  };
  
  const handleSelectToken = (token: Token) => {
    setSelectedTokenId(token.id);
    setSelectedCreator(null);
    setIsCreating(false);
    window.scrollTo(0, 0);
  };

  const handleSelectCreator = (creatorId: string) => {
    setSelectedCreator(creatorId);
    setSelectedTokenId(null);
    setIsCreating(false);
     window.scrollTo(0, 0);
  }
  
  const handleBack = () => {
    setSelectedTokenId(null);
    setSelectedCreator(null);
    setIsCreating(false);
    setView('explorer');
  };
  
  const handleSetView = (newView: 'explorer' | 'dashboard') => {
    setSelectedTokenId(null);
    setSelectedCreator(null);
    setIsCreating(false);
    setView(newView);
  }

  const handleVerificationSuccess = useCallback((tokenId: string) => {
    setTokens(prevTokens => 
      prevTokens.map(t => 
        t.id === tokenId 
          ? { ...t, utility: { ...t.utility, verified: true } }
          : t
      )
    );
    addToast('Utility successfully verified!', 'success');
  }, [addToast]);

  const handleToggleWatchlist = useCallback((tokenId: string) => {
    setWatchlist(prev => {
      if (prev.includes(tokenId)) {
        addToast('Removed from watchlist', 'info');
        return prev.filter(id => id !== tokenId);
      } else {
        addToast('Added to watchlist', 'success');
        return [...prev, tokenId];
      }
    });
  }, [setWatchlist, addToast]);

  const handleTrade = (tokenId: string, tradeType: 'buy' | 'sell', usdAmount: number) => {
    const tokenToTrade = tokens.find(t => t.id === tokenId);
    if (!tokenToTrade) return;

    const tokenAmount = usdAmount / tokenToTrade.price;

    setPortfolio(prev => {
        const existing = prev[tokenId] || { amount: 0, totalSpentUSD: 0 };
        let newAmount = existing.amount;
        let newTotalSpent = existing.totalSpentUSD;

        if (tradeType === 'buy') {
            newAmount += tokenAmount;
            newTotalSpent += usdAmount;
            addToast(`Successfully bought ${tokenAmount.toFixed(2)} $${tokenToTrade.symbol}`, 'success');
        } else { // sell
            if (tokenAmount > existing.amount) {
                addToast('Insufficient balance to sell.', 'error');
                return prev;
            }
            const avgBuyPrice = existing.amount > 0 ? existing.totalSpentUSD / existing.amount : 0;
            const costOfSoldTokens = tokenAmount * avgBuyPrice;

            newAmount -= tokenAmount;
            newTotalSpent -= costOfSoldTokens;

            if (newAmount < 0.00001) { 
                newAmount = 0;
                newTotalSpent = 0;
            }
            
            addToast(`Successfully sold ${tokenAmount.toFixed(2)} $${tokenToTrade.symbol}`, 'success');
        }

        return {
            ...prev,
            [tokenId]: { amount: newAmount, totalSpentUSD: newTotalSpent }
        };
    });
  };

  const handleStartCreate = () => {
    setIsCreating(true);
    setSelectedTokenId(null);
    setSelectedCreator(null);
    window.scrollTo(0, 0);
  }

  const handleCreateToken = (data: NewTokenData) => {
      const TOTAL_SUPPLY = 1_000_000_000;
      const INITIAL_MARKET_CAP = 5000;
      const initialPrice = INITIAL_MARKET_CAP / TOTAL_SUPPLY;
      const creatorBuyUSD = INITIAL_MARKET_CAP * (data.creatorInitialBuyPercent / 100);

      const newToken: Token = {
          name: data.name,
          symbol: data.symbol,
          imageUrl: data.imageUrl || `https://picsum.photos/seed/${data.symbol}/100`,
          socials: data.socials,
          id: `${data.symbol.toLowerCase()}-${Math.random().toString(36).substring(2,8)}`,
          marketCap: INITIAL_MARKET_CAP,
          price: initialPrice,
          priceChange24h: 0,
          volume24h: creatorBuyUSD,
          creator: walletAddress || 'unknown-creator',
          launchDate: new Date(),
          history: generatePriceHistory(initialPrice),
          utility: {
              ...data.utility,
              verified: false,
              details: {
                ...data.utility.details,
                stars: 0,
                forks: 0,
                openIssues: 0,
                followers: 0,
                contentHash: ''
              }
          }
      };

      setTokens(prev => [newToken, ...prev]);
      addToast(`Token ${newToken.name} launched successfully!`, 'success');
      
      // Defer state update to ensure the new token is in the list before navigating
      setTimeout(() => {
        setSelectedTokenId(newToken.id);
        setIsCreating(false);
      }, 0);
  }
  
  const renderContent = () => {
    const selectedToken = tokens.find(t => t.id === selectedTokenId) || null;

    // Detail views take precedence
    if (isCreating) {
      return (
        <CreateTokenPage 
          onBack={handleBack}
          onCreateToken={handleCreateToken}
        />
      );
    }

    if (selectedToken) {
        return (
             <TokenDetailPage 
                key={selectedToken.id}
                token={selectedToken} 
                onBack={handleBack}
                isWatched={watchlist.includes(selectedToken.id)}
                onToggleWatchlist={handleToggleWatchlist}
                getHolders={getHolders}
                getTrades={getTrades}
                onTrade={handleTrade}
                onSelectCreator={handleSelectCreator}
                walletAddress={walletAddress}
                onVerificationSuccess={handleVerificationSuccess}
              />
        );
    }
    if (selectedCreator) {
        return (
            <CreatorProfilePage
                creatorId={selectedCreator}
                tokens={tokens}
                onSelectToken={handleSelectToken}
                onBack={handleBack}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
            />
        );
    }
    
    // Main views
    if (view === 'dashboard') {
        return <DashboardPage tokens={tokens} onSelectToken={handleSelectToken} />;
    }

    return (
        <HomePage 
            tokens={tokens} 
            onSelectToken={handleSelectToken} 
            watchlist={watchlist}
            onToggleWatchlist={handleToggleWatchlist}
        />
    );
  };


  if (initialLoading || tokens.length === 0) {
    return <div className="bg-background text-text-primary min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className={`bg-background text-text-primary min-h-screen flex flex-col font-sans`}>
      <Header 
        isDarkMode={isDarkMode} 
        toggleTheme={toggleTheme}
        walletAddress={walletAddress}
        onConnectWallet={handleConnectWallet}
        onOpenPortfolio={() => setIsPortfolioOpen(true)}
        onStartCreate={handleStartCreate}
        view={view}
        onSetView={handleSetView}
      />
      <main className="container mx-auto px-4 py-8 flex-grow">
        {renderContent()}
      </main>
      <Footer />
      <PortfolioModal 
        isOpen={isPortfolioOpen}
        onClose={() => setIsPortfolioOpen(false)}
        portfolio={portfolio}
        tokens={tokens}
      />
    </div>
  );
};

const App: React.FC = () => (
  <ToastProvider>
    <AppContent />
  </ToastProvider>
);

export default App;

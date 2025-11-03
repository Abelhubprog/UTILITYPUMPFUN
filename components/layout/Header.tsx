import React from 'react';
import PortfolioIcon from '../icons/PortfolioIcon';
import PlusCircleIcon from '../icons/PlusCircleIcon';

interface HeaderProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  walletAddress: string | null;
  onConnectWallet: () => void;
  onOpenPortfolio: () => void;
  onStartCreate: () => void;
  view: 'explorer' | 'dashboard';
  onSetView: (view: 'explorer' | 'dashboard') => void;
}

const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);


const Header: React.FC<HeaderProps> = ({ isDarkMode, toggleTheme, walletAddress, onConnectWallet, onOpenPortfolio, onStartCreate, view, onSetView }) => {
  return (
    <header className="bg-surface border-b border-border shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <button onClick={() => onSetView('explorer')}>
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Utilitypump.fun
            </h1>
          </button>
          <nav className="hidden md:flex items-center gap-4">
              <button 
                onClick={() => onSetView('explorer')}
                className={`text-sm font-semibold transition ${view === 'explorer' ? 'text-primary' : 'text-text-secondary hover:text-text-primary'}`}
              >
                Explorer
              </button>
              <button 
                onClick={() => onSetView('dashboard')}
                className={`text-sm font-semibold transition ${view === 'dashboard' ? 'text-primary' : 'text-text-secondary hover:text-text-primary'}`}
              >
                Dashboard
              </button>
          </nav>
        </div>
        <div className="flex items-center space-x-2 md:space-x-4">
          <button 
            onClick={onStartCreate} 
            disabled={!walletAddress}
            className="flex items-center justify-center gap-2 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 bg-secondary hover:bg-opacity-80 disabled:bg-gray-500 disabled:cursor-not-allowed"
            title={!walletAddress ? "Connect wallet to create a token" : "Create a new token"}
          >
            <PlusCircleIcon className="w-5 h-5" />
            <span className="hidden md:inline">Create Token</span>
          </button>
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-border transition" aria-label="Toggle theme">
            {isDarkMode ? <SunIcon /> : <MoonIcon />}
          </button>
           <button onClick={onOpenPortfolio} className="p-2 rounded-full hover:bg-border transition" aria-label="Open portfolio">
            <PortfolioIcon className="w-6 h-6" />
          </button>
          <button
            onClick={onConnectWallet}
            className={`${walletAddress ? 'bg-secondary hover:bg-opacity-80' : 'bg-primary hover:bg-primary-hover'} text-white font-semibold py-2 px-4 rounded-lg transition duration-200 shadow-lg min-w-[150px] text-center font-mono`}
          >
            {walletAddress ? walletAddress : 'Connect Wallet'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

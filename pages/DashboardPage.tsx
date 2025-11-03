import React from 'react';
import { Token } from '../types';
import MarketStats from '../components/dashboard/MarketStats';
import UtilityDistributionChart from '../components/dashboard/UtilityDistributionChart';
import TopMovers from '../components/dashboard/TopMovers';
import RecentLaunches from '../components/dashboard/RecentLaunches';

interface DashboardPageProps {
  tokens: Token[];
  onSelectToken: (token: Token) => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ tokens, onSelectToken }) => {
  return (
    <div className="animate-fade-in space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold mb-2">Market Intelligence Dashboard</h1>
        <p className="text-text-secondary max-w-2xl mx-auto">
          An overview of the entire Utilitypump.fun ecosystem. Discover trends and analyze market distribution.
        </p>
      </div>

      <MarketStats tokens={tokens} />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-surface border border-border rounded-xl p-6">
          <UtilityDistributionChart tokens={tokens} />
        </div>
        <div className="lg:col-span-2 bg-surface border border-border rounded-xl p-6">
          <RecentLaunches tokens={tokens} onSelectToken={onSelectToken} />
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl p-6">
        <TopMovers tokens={tokens} onSelectToken={onSelectToken} />
      </div>

    </div>
  );
};

export default DashboardPage;
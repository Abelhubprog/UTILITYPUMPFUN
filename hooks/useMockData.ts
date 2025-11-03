import { useState, useEffect } from 'react';
import { Token, UtilityType, Holder, Trade, TokenHistoryPoint, ApiHealthCheck, ApiStatus, GitHubEvent } from '../types';

export const generatePriceHistory = (basePrice: number): TokenHistoryPoint[] => {
  const history: TokenHistoryPoint[] = [];
  let price = basePrice * (1 + (Math.random() - 0.5) * 0.5); // Start at a more random point
  for (let i = 90; i >= 0; i--) {
    history.push({
      date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      price: price,
      volume: (Math.random() * 500000 + 100000) * (1 + Math.random()),
    });
    const changePercent = (Math.random() - 0.48) * 0.15; // Increased volatility
    price *= (1 + changePercent);
     if (price < 0.001) {
        price = 0.001;
    }
  }
  return history;
};

const generateApiHealthHistory = (): ApiHealthCheck[] => {
    const history: ApiHealthCheck[] = [];
    for (let i = 30; i >= 0; i--) {
        const statusRoll = Math.random();
        let status = ApiStatus.Operational;
        let responseTime = 50 + Math.random() * 150; // 50-200ms
        if (statusRoll > 0.95) {
            status = ApiStatus.Offline;
            responseTime = 5000;
        } else if (statusRoll > 0.85) {
            status = ApiStatus.Degraded;
            responseTime = 500 + Math.random() * 1000; // 500-1500ms
        }
        history.push({
            timestamp: new Date(Date.now() - i * 5000),
            status,
            responseTime,
        });
    }
    return history;
};

const generateGitHubActivity = (): GitHubEvent[] => {
    const events: GitHubEvent[] = [];
    const eventTypes: GitHubEvent['type'][] = ['commit', 'issue', 'pr_opened', 'pr_merged'];
    const authors = ['alex-dev', 'sara-code', 'mike-ux', 'jen-feature'];
    const messages = {
        commit: ['feat: implement user auth', 'fix: resolve caching issue', 'refactor: update API client', 'docs: add contribution guide'],
        issue: ['Bug: Login button unresponsive on mobile', 'Feature Request: Add dark mode', 'UI alignment issue on dashboard'],
        pr_opened: ['WIP: User profile page', 'Ready for Review: Database schema update'],
        pr_merged: ['Merge pull request #123 from feat/new-logo', 'Merge pull request #121 from fix/header-bug'],
    };

    for (let i = 0; i < 7; i++) {
        const type = eventTypes[Math.floor(Math.random() * eventTypes.length)];
        const messageOptions = messages[type as keyof typeof messages] || messages.commit;
        events.push({
            id: `event-${Date.now()}-${i}`,
            type: type,
            author: authors[Math.floor(Math.random() * authors.length)],
            message: messageOptions[Math.floor(Math.random() * messageOptions.length)],
            timestamp: new Date(Date.now() - i * Math.random() * 3600000),
            url: '#',
        });
    }
    return events.sort((a,b) => b.timestamp.getTime() - a.timestamp.getTime());
};

const mockTokens: Token[] = [
  {
    id: 'sol-writer-ai',
    name: 'SolWriter AI',
    symbol: 'SWAI',
    imageUrl: 'https://picsum.photos/seed/SWAI/100',
    marketCap: 12_500_000,
    price: 0.125,
    priceChange24h: 15.2,
    volume24h: 8_750_000,
    utility: {
      type: UtilityType.AIAgent,
      description: 'A creative writing assistant that helps generate story plots, character descriptions, and dialogue.',
      verified: true,
      details: {
        apiEndpoint: 'https://api.solwriter.ai/v1'
      },
      apiHealthHistory: generateApiHealthHistory(),
    },
    creator: '5x...j9',
    launchDate: new Date('2024-07-15T10:00:00Z'),
    history: generatePriceHistory(0.08)
  },
  {
    id: 'gitfund-protocol',
    name: 'GitFund Protocol',
    symbol: 'GFUND',
    imageUrl: 'https://picsum.photos/seed/GFUND/100',
    marketCap: 8_200_000,
    price: 0.041,
    priceChange24h: -5.1,
    volume24h: 3_280_000,
    utility: {
      type: UtilityType.GitHubRepo,
      description: 'A decentralized funding protocol for open-source software. Fees from this token support contributors of the linked repository.',
      verified: true,
      details: {
        repo: 'https://github.com/utilitypump/gitfund',
        stars: 1250,
        forks: 230,
        openIssues: 15
      },
      githubActivityFeed: generateGitHubActivity(),
    },
    creator: '8a...k2',
    launchDate: new Date('2024-06-20T14:30:00Z'),
    history: generatePriceHistory(0.045)
  },
    {
    id: 'pixel-pulse',
    name: 'Pixel Pulse',
    symbol: 'PIXEL',
    imageUrl: 'https://picsum.photos/seed/PIXEL/100',
    marketCap: 4_800_000,
    price: 0.096,
    priceChange24h: 35.7,
    volume24h: 5_100_000,
    utility: {
      type: UtilityType.Content,
      description: 'A token granting access to exclusive AI-generated digital art collections and video content.',
      verified: true,
      details: {
        contentHash: 'QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco',
        url: 'https://ipfs.io/ipfs/QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco'
      }
    },
    creator: '3c...d5',
    launchDate: new Date('2024-07-01T09:00:00Z'),
    history: generatePriceHistory(0.06)
  },
  {
    id: 'brand-connect',
    name: 'Brand Connect',
    symbol: 'BCNCT',
    imageUrl: 'https://picsum.photos/seed/BCNCT/100',
    marketCap: 25_000_000,
    price: 0.25,
    priceChange24h: 2.3,
    volume24h: 15_000_000,
    utility: {
      type: UtilityType.Brand,
      description: 'A loyalty token for a popular creator, offering access to exclusive content, events, and merchandise.',
      verified: false,
      details: {
        followers: 1_200_000,
        url: 'https://creator.example.com'
      }
    },
    creator: '9f...g1',
    launchDate: new Date('2024-05-10T18:00:00Z'),
    history: generatePriceHistory(0.24)
  },
];

const generateHolders = (marketCap: number, price: number): Holder[] => {
    const holders: Holder[] = [];
    const totalSupply = marketCap / price;
    let remainingSupply = totalSupply;

    for (let i = 0; i < 50; i++) {
        if (remainingSupply <= 0) break;
        const amount = (Math.random() * (totalSupply / 10)) * Math.pow(0.8, i);
        const cappedAmount = Math.min(amount, remainingSupply);
        
        holders.push({
            address: `H${i+1}..${Math.random().toString(36).substring(2, 6)}`,
            amount: cappedAmount,
            value: cappedAmount * price
        });
        remainingSupply -= cappedAmount;
    }
    return holders.sort((a,b) => b.amount - a.amount);
}

const generateTrades = (price: number): Trade[] => {
    const trades: Trade[] = [];
    for (let i = 0; i < 100; i++) {
        const type = Math.random() > 0.5 ? 'buy' : 'sell';
        const amount = Math.random() * 10000;
        const tradePrice = price * (1 + (Math.random() - 0.5) * 0.02);
        trades.push({
            id: `trade-${i}`,
            type,
            amount,
            price: tradePrice,
            timestamp: new Date(Date.now() - i * Math.random() * 60000),
            trader: `T${i+1}..${Math.random().toString(36).substring(2, 6)}`
        });
    }
    return trades;
}

export const generateSingleTrade = (price: number): Trade => {
    const type = Math.random() > 0.5 ? 'buy' : 'sell';
    const amount = Math.random() * 5000 + 100;
    const tradePrice = price * (1 + (Math.random() - 0.5) * 0.02);
    return {
        id: `trade-${Date.now()}-${Math.random()}`,
        type,
        amount,
        price: tradePrice,
        timestamp: new Date(),
        trader: `T..${Math.random().toString(36).substring(2, 6)}`
    };
};

export const generateSingleApiCheck = (): ApiHealthCheck => {
    const statusRoll = Math.random();
    let status = ApiStatus.Operational;
    let responseTime = 50 + Math.random() * 150;
    if (statusRoll > 0.98) { // Lower chance of failure for live updates
        status = ApiStatus.Offline;
        responseTime = 5000;
    } else if (statusRoll > 0.9) {
        status = ApiStatus.Degraded;
        responseTime = 500 + Math.random() * 1000;
    }
    return { timestamp: new Date(), status, responseTime };
};

export const generateSingleGitHubEvent = (): GitHubEvent => {
    const eventTypes: GitHubEvent['type'][] = ['commit', 'issue', 'pr_opened', 'pr_merged'];
    const authors = ['alex-dev', 'sara-code', 'mike-ux', 'jen-feature'];
    const messages = {
        commit: ['feat: update user dashboard', 'fix: correct typo in README', 'refactor: simplify data fetching hook'],
        issue: ['Bug: Form submission fails validation', 'Feature: Allow custom avatars'],
        pr_opened: ['WIP: Add 2FA support', 'Review: New component library'],
        pr_merged: ['Merge pull request #125 from feat/analytics', 'Merge pull request #124 from hotfix/login'],
    };
    const type = eventTypes[Math.floor(Math.random() * eventTypes.length)];
    const messageOptions = messages[type as keyof typeof messages] || messages.commit;
     return {
        id: `event-${Date.now()}`,
        type: type,
        author: authors[Math.floor(Math.random() * authors.length)],
        message: messageOptions[Math.floor(Math.random() * messageOptions.length)],
        timestamp: new Date(),
        url: '#',
    };
};

export const useMockData = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    return {
        loading,
        tokens: mockTokens,
        getHolders: generateHolders,
        getTrades: generateTrades,
    };
};
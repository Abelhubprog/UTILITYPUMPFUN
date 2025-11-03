export enum UtilityType {
  AIAgent = 'AI Agent',
  GitHubRepo = 'GitHub Repo',
  Content = 'Content',
  Brand = 'Brand',
  API = 'API / Web Service'
}

export enum ApiStatus {
  Operational = 'Operational',
  Degraded = 'Degraded',
  Offline = 'Offline'
}

export interface ApiHealthCheck {
  timestamp: Date;
  status: ApiStatus;
  responseTime: number; // in ms
}

export interface GitHubEvent {
  id: string;
  type: 'commit' | 'issue' | 'pr_merged' | 'pr_opened';
  author: string;
  message: string;
  timestamp: Date;
  url: string;
}

export interface Utility {
  type: UtilityType;
  description: string;
  verified: boolean;
  details: {
    url?: string;
    repo?: string;
    stars?: number;
    forks?: number;
    openIssues?: number;
    contentHash?: string;
    followers?: number;
    apiEndpoint?: string;
    media?: {
      type: 'image' | 'video' | 'audio';
      dataUrl: string;
      name: string;
    };
  };
  apiHealthHistory?: ApiHealthCheck[];
  githubActivityFeed?: GitHubEvent[];
}

export interface TokenHistoryPoint {
  date: string;
  price: number;
  volume: number;
}

export interface Token {
  id: string;
  name: string;
  symbol: string;
  imageUrl: string;
  marketCap: number;
  price: number;
  priceChange24h: number;
  volume24h: number;
  utility: Utility;
  creator: string;
  launchDate: Date;
  history: TokenHistoryPoint[];
  socials?: {
    website?: string;
    twitter?: string;
    telegram?: string;
  };
}

export interface Holder {
  address: string;
  amount: number;
  value: number;
}

export interface Trade {
  id: string;
  type: 'buy' | 'sell';
  amount: number;
  price: number;
  timestamp: Date;
  trader: string;
  isNew?: boolean;
}

export interface PortfolioHolding {
    amount: number; // amount of the token held
    totalSpentUSD: number; // total USD spent to acquire this amount
}

export interface TradingRule {
  id:string;
  tokenId: string;
  type: 'buy' | 'sell';
  condition: 'price_below' | 'price_above';
  value: number; // The price target
  amountUSD: number; // The amount to trade in USD
}

// Type for the multi-step creation form
export type NewTokenData = {
  name: string;
  symbol: string;
  imageUrl: string;
  socials: {
    website: string;
    twitter: string;
    telegram: string;
  };
  utility: {
    type: UtilityType;
    description: string;
    details: {
      url?: string;
      repo?: string;
      apiEndpoint?: string;
      media?: {
        type: 'image' | 'video' | 'audio';
        dataUrl: string;
        name: string;
      };
    }
  };
  creatorInitialBuyPercent: number;
};

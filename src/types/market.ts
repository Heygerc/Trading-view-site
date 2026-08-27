export interface StockItem {
  id: string;
  symbol: string;
  name: string;
  lastPrice: number;
  change: number;
  changePercent: number;
  volume: string;
  marketCap?: string;
  peRatio?: number;
  high52w?: number;
  low52w?: number;
  dayHigh?: number;
  dayLow?: number;
  logo?: string;
  textLogo?: string;
  category: 'us-stocks' | 'world-stocks' | 'crypto' | 'futures' | 'forex' | 'gov-bonds' | 'corp-bonds';
  sparkline: number[];
  description?: string;
  sentiment?: {
    bullish: number;
    bearish: number;
    neutral: number;
    mentions24h: string;
    trend: 'up' | 'down' | 'neutral';
  };
}

export interface IndexItem {
  id: string;
  symbol: string;
  name: string;
  badgeNumber: string;
  badgeColor: string;
  badgeBg: string;
  badgeBorder: string;
  lastPrice: number;
  change: number;
  changePercent: number;
  isGain: boolean;
  sparkline: number[];
  region?: 'Americas' | 'Europe' | 'Asia-Pacific';
  constituents?: number;
  high52w?: number;
  low52w?: number;
}

export interface CommunityTrendItem {
  symbol: string;
  name: string;
  trend: 'up' | 'flat' | 'down';
  sentimentScore: number;
  postsCount: string;
}

export interface EconomicRegion {
  country: string;
  region: string;
  gdpGrowth: string;
  inflation: string;
  interestRate: string;
  marketStatus: 'Bullish' | 'Neutral' | 'Bearish';
  score: number;
}

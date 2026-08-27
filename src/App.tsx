import React, { useState, useEffect, useMemo } from 'react';
import {
  MAJOR_INDICES,
  WORLD_INDICES,
  STOCKS_DATA,
  COMMUNITY_TRENDS,
  ECONOMIC_REGIONS,
} from './data/marketData';
import { StockItem, IndexItem } from './types/market';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IndicesCards } from './components/IndicesCards';
import { StocksTable } from './components/StocksTable';
import { WorldIndicesPanel } from './components/WorldIndicesPanel';
import { CommunityTrends } from './components/CommunityTrends';
import { EconomicHeatmapCard } from './components/EconomicHeatmapCard';
import { EconomicHeatmapModal } from './components/EconomicHeatmapModal';
import { MajorIndicesModal } from './components/MajorIndicesModal';
import { StockDetailModal } from './components/StockDetailModal';
import { SearchModal } from './components/SearchModal';
import { ProUpgradeModal } from './components/ProUpgradeModal';
import { GetStartedModal } from './components/GetStartedModal';
import { Footer } from './components/Footer';

export default function App() {
  // Navigation State
  const [activeTopNav, setActiveTopNav] = useState('markets');
  const [activeSubNav, setActiveSubNav] = useState('indices');
  const [activeCategory, setActiveCategory] = useState<string>('us-stocks');

  // Live stream state
  const [liveUpdatesEnabled, setLiveUpdatesEnabled] = useState(true);
  const [stocksMap, setStocksMap] = useState<Record<string, StockItem[]>>(STOCKS_DATA);
  const [indices, setIndices] = useState<IndexItem[]>(MAJOR_INDICES);
  const [worldIndices, setWorldIndices] = useState<IndexItem[]>(WORLD_INDICES);

  // Watchlist State
  const [watchlist, setWatchlist] = useState<string[]>(['NVDA', 'MSFT']);

  // Modals state
  const [selectedItem, setSelectedItem] = useState<StockItem | IndexItem | null>(null);
  const [isStockDetailOpen, setIsStockDetailOpen] = useState(false);
  const [isHeatmapOpen, setIsHeatmapOpen] = useState(false);
  const [isMajorIndicesOpen, setIsMajorIndicesOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProModalOpen, setIsProModalOpen] = useState(false);
  const [isGetStartedOpen, setIsGetStartedOpen] = useState(false);

  // Listen for global keyboard shortcut '/' to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && !isSearchOpen && !isStockDetailOpen && !isHeatmapOpen) {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, isStockDetailOpen, isHeatmapOpen]);

  // Synchronize sub-navbar with hero categories when clicked
  const handleSubNavChange = (sub: string) => {
    setActiveSubNav(sub);
    if (sub === 'indices') {
      setActiveCategory('us-stocks');
    } else if (sub === 'stocks') {
      setActiveCategory('us-stocks');
    } else if (sub === 'crypto') {
      setActiveCategory('crypto');
    } else if (sub === 'forex') {
      setActiveCategory('forex');
    } else if (sub === 'futures') {
      setActiveCategory('futures');
    } else if (sub === 'bonds') {
      setActiveCategory('gov-bonds');
    }
  };

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    if (cat === 'crypto') setActiveSubNav('crypto');
    else if (cat === 'forex') setActiveSubNav('forex');
    else if (cat === 'futures') setActiveSubNav('futures');
    else if (cat === 'gov-bonds' || cat === 'corp-bonds') setActiveSubNav('bonds');
    else setActiveSubNav('stocks');
  };

  // Real-time market tick simulator
  useEffect(() => {
    if (!liveUpdatesEnabled) return;

    const interval = setInterval(() => {
      // Small fluctuation for stocks
      setStocksMap((prev) => {
        const next = { ...prev };
        Object.keys(next).forEach((cat) => {
          next[cat] = next[cat].map((item) => {
            if (Math.random() > 0.4) {
              const delta = (Math.random() - 0.48) * (item.lastPrice * 0.002);
              const newPrice = Math.max(0.01, item.lastPrice + delta);
              const newChange = item.change + delta;
              const newPct = (newChange / (newPrice - newChange)) * 100;
              return {
                ...item,
                lastPrice: parseFloat(newPrice.toFixed(4)),
                change: parseFloat(newChange.toFixed(2)),
                changePercent: parseFloat(newPct.toFixed(2)),
              };
            }
            return item;
          });
        });
        return next;
      });

      // Small fluctuation for major indices
      setIndices((prev) =>
        prev.map((idx) => {
          if (Math.random() > 0.5) {
            const delta = (Math.random() - 0.47) * 2.5;
            const newPrice = idx.lastPrice + delta;
            const newChange = idx.change + delta;
            const newPct = (newChange / (newPrice - newChange)) * 100;
            return {
              ...idx,
              lastPrice: parseFloat(newPrice.toFixed(2)),
              change: parseFloat(newChange.toFixed(2)),
              changePercent: parseFloat(newPct.toFixed(2)),
              isGain: newPct >= 0,
            };
          }
          return idx;
        })
      );
    }, 3500);

    return () => clearInterval(interval);
  }, [liveUpdatesEnabled]);

  // Current stocks to display based on activeCategory
  const currentStocks = useMemo(() => {
    return stocksMap[activeCategory] || stocksMap['us-stocks'];
  }, [stocksMap, activeCategory]);

  // All stocks flattened for search
  const allStocksList = useMemo(() => {
    return Object.values(stocksMap).flat();
  }, [stocksMap]);

  // All indices for search
  const allIndicesList = useMemo(() => {
    return [...indices, ...worldIndices];
  }, [indices, worldIndices]);

  const handleSelectStock = (stock: StockItem) => {
    setSelectedItem(stock);
    setIsStockDetailOpen(true);
  };

  const handleSelectIndex = (indexItem: IndexItem) => {
    setSelectedItem(indexItem);
    setIsStockDetailOpen(true);
  };

  const handleToggleWatchlist = (symbol: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setWatchlist((prev) =>
      prev.includes(symbol) ? prev.filter((s) => s !== symbol) : [...prev, symbol]
    );
  };

  const handleSelectTrend = (symbol: string) => {
    const matchedStock = allStocksList.find((s) => s.symbol.toUpperCase() === symbol.toUpperCase());
    if (matchedStock) {
      handleSelectStock(matchedStock);
    } else {
      setIsProModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f131e] font-sans text-[#dfe2f2] flex flex-col selection:bg-[#2962ff] selection:text-white">
      {/* Fixed Header */}
      <Header
        activeTopNav={activeTopNav}
        setActiveTopNav={setActiveTopNav}
        activeSubNav={activeSubNav}
        setActiveSubNav={handleSubNavChange}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenGetStarted={() => setIsGetStartedOpen(true)}
        liveUpdatesEnabled={liveUpdatesEnabled}
        setLiveUpdatesEnabled={setLiveUpdatesEnabled}
      />

      {/* Main Content Area */}
      <main className="w-full pt-[104px] bg-[#0f131e] flex-1">
        <div className="flex flex-col w-full text-[#dfe2f2]">
          {/* Hero Section */}
          <HeroSection
            activeCategory={activeCategory}
            setActiveCategory={handleCategoryChange}
          />

          {/* Indices Section (S&P 500, Nasdaq 100, Dow 30) */}
          <IndicesCards
            indices={indices}
            onSelectIndex={handleSelectIndex}
            onViewAllIndices={() => setIsMajorIndicesOpen(true)}
          />

          {/* Split Layout: Data Tables & Sidebar */}
          <section className="w-full px-4 md:px-8 py-8 bg-[#0a0e19]">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column (8 cols) */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                {/* Highest Volume Stocks Table */}
                <StocksTable
                  stocks={currentStocks}
                  title={
                    activeCategory === 'us-stocks'
                      ? 'Highest volume stocks'
                      : activeCategory === 'world-stocks'
                      ? 'Highest volume world stocks'
                      : activeCategory === 'crypto'
                      ? 'Top Cryptocurrencies'
                      : activeCategory === 'futures'
                      ? 'Top Futures Contracts'
                      : activeCategory === 'forex'
                      ? 'Major Currency Pairs'
                      : 'High Volume Bonds'
                  }
                  onSelectStock={handleSelectStock}
                  onSeeAll={() => setIsSearchOpen(true)}
                  watchlist={watchlist}
                  onToggleWatchlist={handleToggleWatchlist}
                />

                {/* World Indices Mini-List Panel */}
                <WorldIndicesPanel
                  indices={worldIndices}
                  onSelectIndex={handleSelectIndex}
                  onSeeMajorIndices={() => setIsMajorIndicesOpen(true)}
                />
              </div>

              {/* Right Column (4 cols) */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                {/* Community Trends Sidebar */}
                <CommunityTrends
                  trends={COMMUNITY_TRENDS}
                  onSelectTrend={handleSelectTrend}
                  onUpgradePro={() => setIsProModalOpen(true)}
                />

                {/* Global Economy Economic Heatmap Promo Card */}
                <EconomicHeatmapCard
                  onOpenHeatmap={() => setIsHeatmapOpen(true)}
                />
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modals */}
      <StockDetailModal
        item={selectedItem}
        isOpen={isStockDetailOpen}
        onClose={() => {
          setIsStockDetailOpen(false);
          setSelectedItem(null);
        }}
        isWatchlisted={selectedItem ? watchlist.includes(selectedItem.symbol) : false}
        onToggleWatchlist={handleToggleWatchlist}
      />

      <EconomicHeatmapModal
        isOpen={isHeatmapOpen}
        onClose={() => setIsHeatmapOpen(false)}
        regions={ECONOMIC_REGIONS}
      />

      <MajorIndicesModal
        isOpen={isMajorIndicesOpen}
        onClose={() => setIsMajorIndicesOpen(false)}
        indices={[...indices, ...worldIndices]}
        onSelectIndex={handleSelectIndex}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        allStocks={allStocksList}
        allIndices={allIndicesList}
        onSelect={(item) => {
          setSelectedItem(item);
          setIsStockDetailOpen(true);
        }}
      />

      <ProUpgradeModal
        isOpen={isProModalOpen}
        onClose={() => setIsProModalOpen(false)}
      />

      <GetStartedModal
        isOpen={isGetStartedOpen}
        onClose={() => setIsGetStartedOpen(false)}
      />
    </div>
  );
}

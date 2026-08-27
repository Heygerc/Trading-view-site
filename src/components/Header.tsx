import React from 'react';

interface HeaderProps {
  activeTopNav: string;
  setActiveTopNav: (nav: string) => void;
  activeSubNav: string;
  setActiveSubNav: (nav: string) => void;
  onOpenSearch: () => void;
  onOpenGetStarted: () => void;
  liveUpdatesEnabled: boolean;
  setLiveUpdatesEnabled: (val: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTopNav,
  setActiveTopNav,
  activeSubNav,
  setActiveSubNav,
  onOpenSearch,
  onOpenGetStarted,
  liveUpdatesEnabled,
  setLiveUpdatesEnabled,
}) => {
  const topNavItems = [
    { id: 'markets', label: 'Markets' },
    { id: 'products', label: 'Products' },
    { id: 'community', label: 'Community' },
    { id: 'brokers', label: 'Brokers' },
  ];

  const subNavItems = [
    { id: 'indices', label: 'Indices' },
    { id: 'stocks', label: 'Stocks' },
    { id: 'crypto', label: 'Crypto' },
    { id: 'forex', label: 'Forex' },
    { id: 'futures', label: 'Futures' },
    { id: 'bonds', label: 'Bonds' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 flex flex-col bg-[#0f131e]/90 backdrop-blur-md border-b border-[#434656]/20">
      {/* Top Navbar */}
      <div className="h-16 w-full px-4 md:px-8 flex items-center justify-between gap-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          {/* Brand Logo */}
          <div 
            id="header-brand-logo"
            className="flex items-center gap-2.5 cursor-pointer group select-none"
            onClick={() => setActiveTopNav('markets')}
          >
            <div className="w-8 h-8 bg-[#2962ff] rounded flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-[#f7f5ff] text-[20px]">
                monitoring
              </span>
            </div>
            <span className="font-semibold text-lg tracking-tight text-[#dfe2f2] group-hover:text-white transition-colors">
              TradingCore
            </span>
          </div>

          {/* Primary Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 h-full" id="header-primary-nav">
            {topNavItems.map((item) => {
              const isActive = activeTopNav === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => setActiveTopNav(item.id)}
                  className={`text-sm font-medium transition-all py-5 relative ${
                    isActive
                      ? 'text-[#b6c4ff] border-b-2 border-[#b6c4ff]'
                      : 'text-[#c3c5d8] hover:text-[#dfe2f2]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Live Data Ticker Toggle Pill */}
          <button
            id="live-data-toggle-btn"
            onClick={() => setLiveUpdatesEnabled(!liveUpdatesEnabled)}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1b1f2b] border border-[#434656]/30 text-xs text-[#c3c5d8] hover:text-white transition-colors cursor-pointer"
            title="Toggle live price stream updates"
          >
            <span className={`w-2 h-2 rounded-full ${liveUpdatesEnabled ? 'bg-[#00ffad] animate-pulse' : 'bg-[#868993]'}`} />
            <span className="font-mono text-[11px]">{liveUpdatesEnabled ? 'LIVE' : 'PAUSED'}</span>
          </button>

          {/* Search Trigger */}
          <div
            id="global-search-trigger"
            onClick={onOpenSearch}
            className="relative flex items-center bg-[#1b1f2b] rounded-lg px-3 py-1.5 border border-[#434656]/30 hover:border-[#434656] transition-all cursor-pointer group"
          >
            <span className="material-symbols-outlined text-[#c3c5d8] group-hover:text-[#dfe2f2] text-[18px] mr-2">
              search
            </span>
            <span className="text-xs text-[#c3c5d8] group-hover:text-[#dfe2f2] pr-6 hidden sm:inline">
              Search
            </span>
            <span className="text-[10px] text-[#c3c5d8] border border-[#434656]/40 rounded px-1.5 py-0.5 font-mono">
              /
            </span>
          </div>

          {/* Get Started Button */}
          <button
            id="header-get-started-btn"
            onClick={onOpenGetStarted}
            className="px-4 py-2 bg-[#2962ff] text-[#f7f5ff] text-sm font-semibold rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-sm"
          >
            Get Started
          </button>

          {/* User Profile Avatar */}
          <div 
            id="header-user-avatar"
            onClick={onOpenGetStarted}
            className="w-8 h-8 rounded-full bg-[#b6c4ff] flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-[#2962ff] transition-all ml-1"
          >
            <span className="material-symbols-outlined text-[#002780] text-[18px]">
              person
            </span>
          </div>
        </div>
      </div>

      {/* Sub Navbar: Categories */}
      <div className="h-10 w-full bg-[#171b26]/60 border-t border-[#434656]/10 flex items-center overflow-x-auto scrollbar-hide">
        <div className="max-w-7xl mx-auto w-full px-4 md:px-8 flex items-center gap-2">
          {subNavItems.map((sub) => {
            const isActive = activeSubNav === sub.id;
            return (
              <button
                key={sub.id}
                id={`subnav-item-${sub.id}`}
                onClick={() => setActiveSubNav(sub.id)}
                className={`text-xs px-3 py-1 rounded-full transition-all whitespace-nowrap font-medium ${
                  isActive
                    ? 'text-[#dfe2f2] bg-[#313441] shadow-sm'
                    : 'text-[#c3c5d8] hover:text-[#dfe2f2] hover:bg-[#1b1f2b]'
                }`}
              >
                {sub.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};

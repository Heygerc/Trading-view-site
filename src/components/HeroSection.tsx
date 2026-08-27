import React, { useState } from 'react';

interface HeroSectionProps {
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  onSelectRegionDropdown?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeCategory,
  setActiveCategory,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const categories = [
    { id: 'us-stocks', label: 'US stocks' },
    { id: 'world-stocks', label: 'World stocks' },
    { id: 'crypto', label: 'Crypto' },
    { id: 'futures', label: 'Futures' },
    { id: 'forex', label: 'Forex' },
    { id: 'gov-bonds', label: 'Government bonds', hideOnMobile: true },
    { id: 'corp-bonds', label: 'Corporate bonds', hideOnTablet: true },
  ];

  const marketRegions = [
    'All Global Markets',
    'North America (NYSE, NASDAQ)',
    'Europe (LSE, Euronext, XETRA)',
    'Asia-Pacific (TSE, HKEX, SSE)',
    'Emerging Markets & Commodities',
  ];

  const [selectedRegion, setSelectedRegion] = useState('Markets, everywhere');

  return (
    <section className="w-full flex flex-col items-center justify-center pt-20 pb-12 px-4 md:px-8 bg-[#0f131e] relative overflow-hidden">
      {/* Decorative background radial glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-[#2962ff]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#66dabf]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="z-10 flex flex-col items-center text-center max-w-4xl mx-auto w-full">
        {/* Title with dropdown menu */}
        <div className="relative mb-8">
          <button
            id="hero-markets-dropdown-btn"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="text-3xl md:text-4xl font-semibold tracking-tight text-[#dfe2f2] flex items-center gap-3 hover:text-white transition-colors cursor-pointer group"
          >
            <span>{selectedRegion}</span>
            <span
              className={`material-symbols-outlined text-[32px] text-[#8d90a2] group-hover:text-[#b6c4ff] transition-transform duration-200 ${
                dropdownOpen ? 'rotate-180' : ''
              }`}
            >
              expand_more
            </span>
          </button>

          {/* Region Dropdown menu */}
          {dropdownOpen && (
            <div className="absolute left-1/2 -translate-x-1/2 mt-3 w-72 bg-[#1b1f2b] border border-[#434656]/40 rounded-xl shadow-2xl p-1.5 z-40 animate-in fade-in slide-in-from-top-2 duration-150 text-left">
              <div className="px-3 py-2 text-[11px] font-mono uppercase tracking-wider text-[#868993] border-b border-[#434656]/20">
                Filter by Region
              </div>
              {marketRegions.map((region) => (
                <button
                  key={region}
                  onClick={() => {
                    setSelectedRegion(region === 'All Global Markets' ? 'Markets, everywhere' : region);
                    setDropdownOpen(false);
                  }}
                  className="w-full px-3 py-2 text-xs text-[#dfe2f2] hover:bg-[#262a35] rounded-lg transition-colors flex items-center justify-between"
                >
                  <span>{region}</span>
                  {selectedRegion === region && (
                    <span className="material-symbols-outlined text-sm text-[#00ffad]">
                      check
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Category Switcher (Pill style tabs) */}
        <div 
          id="hero-category-pills"
          className="flex flex-wrap justify-center gap-1.5 sm:gap-2.5 p-1.5 rounded-full bg-[#171b26] border border-[#434656]/20 shadow-sm max-w-full"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`category-pill-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  cat.hideOnMobile ? 'hidden md:block' : ''
                } ${cat.hideOnTablet ? 'hidden lg:block' : ''} ${
                  isActive
                    ? 'bg-[#1e222d] text-[#dfe2f2] shadow-sm border border-[#434656]/40 ring-1 ring-[#b6c4ff]/20'
                    : 'text-[#c3c5d8] hover:text-[#dfe2f2] hover:bg-[#1e222d]/60 border border-transparent'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

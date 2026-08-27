import React, { useState, useEffect } from 'react';
import { StockItem, IndexItem } from '../types/market';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  allStocks: StockItem[];
  allIndices: IndexItem[];
  onSelect: (item: StockItem | IndexItem) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  allStocks,
  allIndices,
  onSelect,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredStocks = allStocks.filter(
    (s) =>
      s.symbol.toLowerCase().includes(query.toLowerCase()) ||
      s.name.toLowerCase().includes(query.toLowerCase())
  );

  const filteredIndices = allIndices.filter(
    (i) =>
      i.symbol.toLowerCase().includes(query.toLowerCase()) ||
      i.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div 
        id="search-modal-palette"
        className="bg-[#1b1f2b] border border-[#434656]/40 rounded-2xl w-full max-w-2xl flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Input Bar */}
        <div className="p-4 border-b border-[#434656]/20 flex items-center gap-3 bg-[#171b26]">
          <span className="material-symbols-outlined text-[#8d90a2] text-[22px]">
            search
          </span>
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search markets, stocks, crypto, forex (e.g. NVDA, Bitcoin, S&P 500)..."
            className="w-full bg-transparent border-none outline-none text-[#dfe2f2] placeholder-[#868993] text-sm md:text-base font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-[#868993] hover:text-white p-1"
            >
              <span className="material-symbols-outlined text-[18px]">cancel</span>
            </button>
          )}
          <span className="text-[10px] text-[#868993] border border-[#434656]/40 rounded px-1.5 py-0.5 font-mono">
            ESC
          </span>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {/* Indices Match */}
          {filteredIndices.length > 0 && (
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#868993] px-2 mb-2">
                Indices ({filteredIndices.length})
              </div>
              <div className="space-y-1">
                {filteredIndices.map((idx) => {
                  const isGain = idx.changePercent >= 0;
                  return (
                    <div
                      key={idx.id}
                      onClick={() => {
                        onSelect(idx);
                        onClose();
                      }}
                      className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#262a35] transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#2962ff]/20 text-[#b6c4ff] flex items-center justify-center font-mono text-xs font-bold">
                          {idx.badgeNumber}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-[#dfe2f2] group-hover:text-[#b6c4ff] transition-colors">
                            {idx.name}
                          </div>
                          <div className="text-[11px] text-[#868993] font-mono">
                            {idx.symbol}
                          </div>
                        </div>
                      </div>
                      <div className="text-right font-mono-tabular">
                        <div className="text-sm font-semibold text-[#dfe2f2]">
                          {idx.lastPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                        <div className={`text-xs font-medium ${isGain ? 'text-[#00ffad]' : 'text-[#ff3a4c]'}`}>
                          {isGain ? '+' : ''}{idx.changePercent.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Stocks / Assets Match */}
          {filteredStocks.length > 0 && (
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#868993] px-2 mb-2">
                Stocks &amp; Instruments ({filteredStocks.length})
              </div>
              <div className="space-y-1">
                {filteredStocks.map((stk) => {
                  const isGain = stk.changePercent >= 0;
                  return (
                    <div
                      key={stk.id}
                      onClick={() => {
                        onSelect(stk);
                        onClose();
                      }}
                      className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#262a35] transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-[#0f131e] border border-[#434656]/30 flex items-center justify-center overflow-hidden">
                          {stk.logo ? (
                            <img src={stk.logo} alt="" referrerPolicy="no-referrer" className="w-5 h-5 object-contain" />
                          ) : (
                            <span className="text-xs font-mono font-bold text-[#b6c4ff]">{stk.textLogo || stk.symbol.slice(0, 3)}</span>
                          )}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-[#dfe2f2] group-hover:text-[#b6c4ff] transition-colors">
                            {stk.symbol}
                          </div>
                          <div className="text-[11px] text-[#868993] truncate w-48 font-sans">
                            {stk.name}
                          </div>
                        </div>
                      </div>
                      <div className="text-right font-mono-tabular">
                        <div className="text-sm font-semibold text-[#dfe2f2]">
                          ${stk.lastPrice < 10 && stk.lastPrice > 0.01 ? stk.lastPrice.toFixed(4) : stk.lastPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                        <div className={`text-xs font-medium ${isGain ? 'text-[#00ffad]' : 'text-[#ff3a4c]'}`}>
                          {isGain ? '+' : ''}{stk.changePercent.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {filteredIndices.length === 0 && filteredStocks.length === 0 && (
            <div className="py-12 text-center text-[#868993]">
              <span className="material-symbols-outlined text-[36px] mb-2 opacity-50">search_off</span>
              <p className="text-sm">No instruments matching &quot;{query}&quot;</p>
              <p className="text-xs mt-1 text-[#868993]/70">Try searching for NVDA, S&P 500, or BTC</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

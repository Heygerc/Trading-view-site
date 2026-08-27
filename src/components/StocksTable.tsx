import React, { useState } from 'react';
import { StockItem } from '../types/market';

interface StocksTableProps {
  stocks: StockItem[];
  title?: string;
  onSelectStock: (stock: StockItem) => void;
  onSeeAll?: () => void;
  watchlist: string[];
  onToggleWatchlist: (symbol: string, e: React.MouseEvent) => void;
}

export const StocksTable: React.FC<StocksTableProps> = ({
  stocks,
  title = 'Highest volume stocks',
  onSelectStock,
  onSeeAll,
  watchlist,
  onToggleWatchlist,
}) => {
  const [sortField, setSortField] = useState<'symbol' | 'lastPrice' | 'changePercent' | 'volume'>('volume');
  const [sortAsc, setSortAsc] = useState(false);

  const handleSort = (field: 'symbol' | 'lastPrice' | 'changePercent' | 'volume') => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const sortedStocks = [...stocks].sort((a, b) => {
    let aVal: any = a[sortField];
    let bVal: any = b[sortField];

    if (sortField === 'volume') {
      // Parse '45.2M' or '$28.4B' to numbers for sorting
      const parseVol = (v: string) => {
        const clean = v.replace('$', '').replace(',', '');
        if (clean.endsWith('B')) return parseFloat(clean) * 1000;
        if (clean.endsWith('M')) return parseFloat(clean);
        if (clean.endsWith('K')) return parseFloat(clean) / 1000;
        return parseFloat(clean) || 0;
      };
      aVal = parseVol(a.volume);
      bVal = parseVol(b.volume);
    }

    if (typeof aVal === 'string') {
      return sortAsc ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    }
    return sortAsc ? aVal - bVal : bVal - aVal;
  });

  return (
    <div className="bg-[#1b1f2b] rounded-xl border border-[#434656]/15 shadow-md flex flex-col overflow-hidden">
      {/* Table Header Controls */}
      <div className="p-5 md:p-6 border-b border-[#434656]/15 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-base md:text-lg text-[#dfe2f2]">
            {title}
          </h3>
          <span className="text-xs px-2 py-0.5 rounded-full bg-[#171b26] text-[#868993] font-mono-tabular">
            {stocks.length} assets
          </span>
        </div>

        {onSeeAll && (
          <button
            id="stocks-table-see-all-btn"
            onClick={onSeeAll}
            className="text-[#b6c4ff] hover:text-white transition-colors text-xs md:text-sm font-medium flex items-center gap-1 cursor-pointer group"
          >
            <span>See all</span>
            <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </button>
        )}
      </div>

      {/* Table Element */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse" id="highest-volume-stocks-table">
          <thead>
            <tr className="bg-[#1e222d]/40 border-b border-[#434656]/15 text-[#868993]">
              <th 
                className="py-3 px-4 md:px-6 font-mono text-[11px] font-medium uppercase tracking-wider cursor-pointer hover:text-white transition-colors"
                onClick={() => handleSort('symbol')}
              >
                <div className="flex items-center gap-1">
                  <span>Symbol</span>
                  {sortField === 'symbol' && (
                    <span className="material-symbols-outlined text-xs">
                      {sortAsc ? 'arrow_upward' : 'arrow_downward'}
                    </span>
                  )}
                </div>
              </th>
              <th 
                className="py-3 px-4 md:px-6 font-mono text-[11px] font-medium uppercase tracking-wider cursor-pointer hover:text-white transition-colors"
                onClick={() => handleSort('lastPrice')}
              >
                <div className="flex items-center gap-1">
                  <span>Last</span>
                  {sortField === 'lastPrice' && (
                    <span className="material-symbols-outlined text-xs">
                      {sortAsc ? 'arrow_upward' : 'arrow_downward'}
                    </span>
                  )}
                </div>
              </th>
              <th 
                className="py-3 px-4 md:px-6 font-mono text-[11px] font-medium uppercase tracking-wider text-right cursor-pointer hover:text-white transition-colors"
                onClick={() => handleSort('changePercent')}
              >
                <div className="flex items-center justify-end gap-1">
                  <span>Chg %</span>
                  {sortField === 'changePercent' && (
                    <span className="material-symbols-outlined text-xs">
                      {sortAsc ? 'arrow_upward' : 'arrow_downward'}
                    </span>
                  )}
                </div>
              </th>
              <th 
                className="py-3 px-4 md:px-6 font-mono text-[11px] font-medium uppercase tracking-wider text-right cursor-pointer hover:text-white transition-colors"
                onClick={() => handleSort('volume')}
              >
                <div className="flex items-center justify-end gap-1">
                  <span>Vol</span>
                  {sortField === 'volume' && (
                    <span className="material-symbols-outlined text-xs">
                      {sortAsc ? 'arrow_upward' : 'arrow_downward'}
                    </span>
                  )}
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="font-mono-tabular text-[13px] divide-y divide-[#434656]/10">
            {sortedStocks.map((stock, idx) => {
              const isGain = stock.changePercent >= 0;
              const isWatched = watchlist.includes(stock.symbol);

              return (
                <tr
                  key={stock.id || stock.symbol}
                  id={`stock-row-${stock.symbol.toLowerCase().replace(/[^a-z0-9]/g, '')}`}
                  onClick={() => onSelectStock(stock)}
                  className={`hover:bg-[#1e222d]/60 transition-colors group cursor-pointer ${
                    idx % 2 === 1 ? 'bg-white/[0.01]' : ''
                  }`}
                >
                  {/* Symbol & Name & Watchlist */}
                  <td className="py-3.5 px-4 md:px-6">
                    <div className="flex items-center gap-3">
                      {/* Watchlist star button */}
                      <button
                        title={isWatched ? 'Remove from Watchlist' : 'Add to Watchlist'}
                        onClick={(e) => onToggleWatchlist(stock.symbol, e)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 hover:text-[#00ffad] text-[#868993]"
                      >
                        <span className={`material-symbols-outlined text-[16px] ${isWatched ? '!opacity-100 text-[#00ffad]' : ''}`}>
                          {isWatched ? 'star' : 'star_border'}
                        </span>
                      </button>

                      {/* Logo or Text Badge */}
                      <div className="w-8 h-8 rounded bg-[#0f131e] flex items-center justify-center border border-[#434656]/30 shrink-0 overflow-hidden">
                        {stock.logo ? (
                          <img
                            src={stock.logo}
                            alt={`${stock.name} logo`}
                            referrerPolicy="no-referrer"
                            className="w-5 h-5 object-contain"
                          />
                        ) : (
                          <span className="text-[#c3c5d8] text-[10px] font-bold">
                            {stock.textLogo || stock.symbol.slice(0, 3)}
                          </span>
                        )}
                      </div>

                      {/* Ticker Symbol & Full Name */}
                      <div className="flex flex-col min-w-0">
                        <span className="text-[#dfe2f2] font-semibold group-hover:text-[#b6c4ff] transition-colors truncate">
                          {stock.symbol}
                        </span>
                        <span className="text-[#868993] text-[11px] truncate w-28 sm:w-44 font-sans">
                          {stock.name}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Last Price */}
                  <td className="py-3.5 px-4 md:px-6 text-[#dfe2f2] font-semibold">
                    {stock.lastPrice < 10 && stock.lastPrice > 0.01
                      ? stock.lastPrice.toFixed(4)
                      : stock.lastPrice.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                  </td>

                  {/* Change Percent with Pill */}
                  <td className="py-3.5 px-4 md:px-6 text-right">
                    <div
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold ${
                        isGain
                          ? 'bg-[#00ffad]/10 text-[#00ffad]'
                          : 'bg-[#ff3a4c]/10 text-[#ff3a4c]'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[14px]">
                        {isGain ? 'arrow_upward' : 'arrow_downward'}
                      </span>
                      <span>{Math.abs(stock.changePercent).toFixed(2)}%</span>
                    </div>
                  </td>

                  {/* Volume */}
                  <td className="py-3.5 px-4 md:px-6 text-right text-[#c3c5d8]">
                    {stock.volume}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

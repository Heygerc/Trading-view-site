import React, { useState } from 'react';
import { StockItem, IndexItem } from '../types/market';

interface StockDetailModalProps {
  item: StockItem | IndexItem | null;
  isOpen: boolean;
  onClose: () => void;
  isWatchlisted: boolean;
  onToggleWatchlist: (symbol: string) => void;
}

export const StockDetailModal: React.FC<StockDetailModalProps> = ({
  item,
  isOpen,
  onClose,
  isWatchlisted,
  onToggleWatchlist,
}) => {
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '1Y' | 'ALL'>('1D');
  const [chartType, setChartType] = useState<'line' | 'candle'>('line');
  const [tradeShares, setTradeShares] = useState('10');
  const [tradeStatus, setTradeStatus] = useState<string | null>(null);

  if (!isOpen || !item) return null;

  const isGain = item.changePercent >= 0;
  const isStock = 'marketCap' in item;
  const stock = item as StockItem;

  const timeframes: Array<'1D' | '1W' | '1M' | '1Y' | 'ALL'> = ['1D', '1W', '1M', '1Y', 'ALL'];

  const handleTrade = (type: 'BUY' | 'SELL') => {
    const qty = parseInt(tradeShares) || 1;
    const total = (qty * item.lastPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    setTradeStatus(`Simulated ${type} order filled for ${qty} shares of ${item.symbol} at $${item.lastPrice.toFixed(2)} (Total: $${total})`);
    setTimeout(() => {
      setTradeStatus(null);
    }, 4000);
  };

  // Generate dynamic chart data based on sparkline
  const chartPoints = (item.sparkline && item.sparkline.length > 0)
    ? item.sparkline
    : [100, 102, 101, 104, 106, 105, 108];

  const minVal = Math.min(...chartPoints) * 0.98;
  const maxVal = Math.max(...chartPoints) * 1.02;

  const svgPoints = chartPoints.map((val, idx) => {
    const x = (idx / (chartPoints.length - 1)) * 500;
    const y = 160 - ((val - minVal) / (maxVal - minVal)) * 140;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        id="stock-detail-modal-content"
        className="bg-[#1b1f2b] border border-[#434656]/40 rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="p-5 md:p-6 border-b border-[#434656]/20 flex items-center justify-between bg-[#171b26]">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#0f131e] border border-[#434656]/30 flex items-center justify-center overflow-hidden shrink-0">
              {stock.logo ? (
                <img
                  src={stock.logo}
                  alt={stock.name}
                  referrerPolicy="no-referrer"
                  className="w-6 h-6 object-contain"
                />
              ) : (
                <span className="text-[#b6c4ff] text-xs font-bold font-mono">
                  {item.symbol.slice(0, 3)}
                </span>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg md:text-xl font-bold text-[#dfe2f2]">
                  {item.symbol}
                </h2>
                <button
                  onClick={() => onToggleWatchlist(item.symbol)}
                  className="text-[#868993] hover:text-[#00ffad] transition-colors p-1"
                  title="Toggle watchlist"
                >
                  <span className={`material-symbols-outlined text-[18px] ${isWatchlisted ? 'text-[#00ffad]' : ''}`}>
                    {isWatchlisted ? 'star' : 'star_border'}
                  </span>
                </button>
              </div>
              <p className="text-xs text-[#868993]">{item.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="font-mono-tabular text-xl md:text-2xl font-bold text-[#dfe2f2]">
                ${item.lastPrice < 10 && item.lastPrice > 0.01
                  ? item.lastPrice.toFixed(4)
                  : item.lastPrice.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
              </div>
              <div
                className={`font-mono-tabular text-xs font-semibold ${
                  isGain ? 'text-[#00ffad]' : 'text-[#ff3a4c]'
                }`}
              >
                {isGain ? '+' : ''}
                {item.changePercent.toFixed(2)}% ({isGain ? '+' : ''}
                {item.change.toFixed(2)})
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-[#262a35] hover:bg-[#313441] text-[#c3c5d8] hover:text-white flex items-center justify-center transition-colors cursor-pointer ml-2"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        {/* Trade Notification Banner if active */}
        {tradeStatus && (
          <div className="bg-[#00ffad]/15 border-b border-[#00ffad]/30 px-6 py-2.5 text-xs text-[#00ffad] flex items-center gap-2 animate-in fade-in">
            <span className="material-symbols-outlined text-sm">check_circle</span>
            <span>{tradeStatus}</span>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Chart Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0f131e]/50 p-2 rounded-xl border border-[#434656]/20">
            <div className="flex items-center gap-1">
              {timeframes.map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium font-mono transition-all ${
                    timeframe === tf
                      ? 'bg-[#2962ff] text-white shadow-sm'
                      : 'text-[#868993] hover:text-white hover:bg-[#1b1f2b]'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 bg-[#1b1f2b] p-0.5 rounded-lg border border-[#434656]/30">
              <button
                onClick={() => setChartType('line')}
                className={`p-1.5 rounded text-xs transition-colors ${
                  chartType === 'line' ? 'bg-[#262a35] text-[#b6c4ff]' : 'text-[#868993]'
                }`}
                title="Line chart"
              >
                <span className="material-symbols-outlined text-[18px]">show_chart</span>
              </button>
              <button
                onClick={() => setChartType('candle')}
                className={`p-1.5 rounded text-xs transition-colors ${
                  chartType === 'candle' ? 'bg-[#262a35] text-[#b6c4ff]' : 'text-[#868993]'
                }`}
                title="Candlestick chart"
              >
                <span className="material-symbols-outlined text-[18px]">candlestick_chart</span>
              </button>
            </div>
          </div>

          {/* Interactive Chart Canvas View */}
          <div className="bg-[#0f131e] p-4 rounded-xl border border-[#434656]/20 relative overflow-hidden">
            <div className="h-44 w-full flex items-center justify-center">
              {chartType === 'line' ? (
                <svg className="w-full h-full" viewBox="0 0 500 160" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={isGain ? '#00ffad' : '#ff3a4c'} stopOpacity="0.25" />
                      <stop offset="100%" stopColor={isGain ? '#00ffad' : '#ff3a4c'} stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <polyline
                    fill="url(#chartGradient)"
                    stroke="none"
                    points={`0,160 ${svgPoints} 500,160`}
                  />
                  <polyline
                    fill="none"
                    stroke={isGain ? '#00ffad' : '#ff3a4c'}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={svgPoints}
                  />
                </svg>
              ) : (
                /* Candlestick simulator */
                <div className="flex items-center justify-around w-full h-36 px-4">
                  {[
                    { h: 30, top: 20, isUp: true },
                    { h: 45, top: 40, isUp: false },
                    { h: 25, top: 25, isUp: true },
                    { h: 55, top: 15, isUp: true },
                    { h: 35, top: 50, isUp: false },
                    { h: 60, top: 10, isUp: true },
                    { h: 40, top: 30, isUp: true },
                    { h: 20, top: 55, isUp: false },
                    { h: 50, top: 20, isUp: true },
                  ].map((c, i) => (
                    <div key={i} className="flex flex-col items-center h-full justify-center relative w-4">
                      <div className={`w-[1px] h-full ${c.isUp ? 'bg-[#00ffad]/50' : 'bg-[#ff3a4c]/50'} absolute`} />
                      <div
                        className={`w-3 rounded-[2px] z-10 ${c.isUp ? 'bg-[#00ffad]' : 'bg-[#ff3a4c]'}`}
                        style={{ height: `${c.h}px` }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-between items-center text-[10px] font-mono text-[#868993] mt-2 pt-2 border-t border-[#434656]/15">
              <span>9:30 AM (Market Open)</span>
              <span>12:00 PM</span>
              <span>2:00 PM</span>
              <span>4:00 PM (Market Close)</span>
            </div>
          </div>

          {/* Key Statistics Grid */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#868993]">
              Key Statistics &amp; Financials
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-[#171b26] p-3 rounded-lg border border-[#434656]/20">
                <div className="text-[11px] text-[#868993]">Market Cap</div>
                <div className="text-sm font-semibold font-mono-tabular text-[#dfe2f2]">
                  {stock.marketCap || '$1.42T'}
                </div>
              </div>
              <div className="bg-[#171b26] p-3 rounded-lg border border-[#434656]/20">
                <div className="text-[11px] text-[#868993]">P/E Ratio (TTM)</div>
                <div className="text-sm font-semibold font-mono-tabular text-[#dfe2f2]">
                  {stock.peRatio ? stock.peRatio.toFixed(1) : '32.4'}
                </div>
              </div>
              <div className="bg-[#171b26] p-3 rounded-lg border border-[#434656]/20">
                <div className="text-[11px] text-[#868993]">52-Week High</div>
                <div className="text-sm font-semibold font-mono-tabular text-[#00ffad]">
                  ${stock.high52w ? stock.high52w.toFixed(2) : (item.lastPrice * 1.15).toFixed(2)}
                </div>
              </div>
              <div className="bg-[#171b26] p-3 rounded-lg border border-[#434656]/20">
                <div className="text-[11px] text-[#868993]">52-Week Low</div>
                <div className="text-sm font-semibold font-mono-tabular text-[#ff3a4c]">
                  ${stock.low52w ? stock.low52w.toFixed(2) : (item.lastPrice * 0.75).toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          {/* Social Sentiment & Quick Order Simulator */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Sentiment Meter */}
            <div className="bg-[#171b26] p-4 rounded-xl border border-[#434656]/20 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-semibold uppercase text-[#868993]">
                    Community Sentiment
                  </span>
                  <span className="text-xs text-[#00ffad] font-mono font-bold">
                    {stock.sentiment ? `${stock.sentiment.bullish}% Bullish` : '82% Bullish'}
                  </span>
                </div>
                <div className="w-full bg-[#ff3a4c]/40 h-2 rounded-full overflow-hidden flex">
                  <div
                    className="bg-[#00ffad] h-full transition-all duration-500"
                    style={{ width: `${stock.sentiment ? stock.sentiment.bullish : 82}%` }}
                  />
                </div>
              </div>
              <div className="flex justify-between text-[11px] text-[#868993] mt-3">
                <span>Mentions (24h): {stock.sentiment?.mentions24h || '42.5K'}</span>
                <span>Active discussions</span>
              </div>
            </div>

            {/* Quick Trade Simulator */}
            <div className="bg-[#171b26] p-4 rounded-xl border border-[#434656]/20 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold uppercase text-[#868993]">
                  Paper Trade Simulator
                </span>
                <span className="text-[11px] text-[#b6c4ff] font-mono">Real-time execution</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={tradeShares}
                  onChange={(e) => setTradeShares(e.target.value)}
                  className="w-24 bg-[#0f131e] border border-[#434656]/40 rounded-lg px-3 py-1.5 text-xs text-[#dfe2f2] font-mono"
                  placeholder="Qty"
                  min="1"
                />
                <button
                  onClick={() => handleTrade('BUY')}
                  className="flex-1 py-1.5 bg-[#00ffad] hover:bg-[#00ffad]/90 text-[#002780] rounded-lg text-xs font-bold transition-all cursor-pointer"
                >
                  Buy {item.symbol}
                </button>
                <button
                  onClick={() => handleTrade('SELL')}
                  className="flex-1 py-1.5 bg-[#ff3a4c] hover:bg-[#ff3a4c]/90 text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
                >
                  Sell
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#171b26] border-t border-[#434656]/20 flex justify-between items-center">
          <span className="text-[11px] text-[#868993]">
            {stock.description ? stock.description.slice(0, 80) + '...' : 'Global market data streaming with sub-millisecond accuracy.'}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#262a35] hover:bg-[#313441] text-[#dfe2f2] rounded-lg transition-colors text-xs font-medium cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

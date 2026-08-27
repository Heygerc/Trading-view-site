import React from 'react';
import { CommunityTrendItem } from '../types/market';

interface CommunityTrendsProps {
  trends: CommunityTrendItem[];
  onSelectTrend: (symbol: string) => void;
  onUpgradePro: () => void;
}

export const CommunityTrends: React.FC<CommunityTrendsProps> = ({
  trends,
  onSelectTrend,
  onUpgradePro,
}) => {
  return (
    <div className="bg-[#1e222d] rounded-xl border border-[#434656]/20 shadow-md p-5 md:p-6 flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-2 mb-5 text-[#dfe2f2]">
        <span className="material-symbols-outlined text-[#2962ff] text-[20px]">
          forum
        </span>
        <h3 className="font-semibold text-base md:text-lg">
          Community trends
        </h3>
      </div>

      {/* Trends List */}
      <div className="flex flex-col gap-1">
        {trends.map((item) => {
          let icon = 'moving';
          let iconColor = 'text-[#00ffad]';

          if (item.trend === 'flat') {
            icon = 'trending_flat';
            iconColor = 'text-[#8d90a2]';
          } else if (item.trend === 'down') {
            icon = 'trending_down';
            iconColor = 'text-[#ff3a4c]';
          }

          return (
            <div
              key={item.symbol}
              id={`community-trend-${item.symbol.toLowerCase()}`}
              onClick={() => onSelectTrend(item.symbol)}
              className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-[#1b1f2b] transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono-tabular text-xs font-bold text-[#dfe2f2] group-hover:text-[#b6c4ff] transition-colors w-12 shrink-0">
                  {item.symbol}
                </span>
                <span className="text-xs text-[#868993] truncate w-28 sm:w-36 font-sans">
                  {item.name}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] shrink-0 ${iconColor}" style={{
                  color: item.trend === 'up' ? '#00ffad' : item.trend === 'down' ? '#ff3a4c' : '#8d90a2'
                }}>
                  {icon}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Promotional Pro Callout */}
      <div className="mt-5 pt-4 border-t border-[#434656]/20">
        <div 
          id="pro-feature-card"
          className="rounded-lg bg-gradient-to-br from-[#2962ff]/20 via-[#1b1f2b] to-[#1b1f2b] p-4 border border-[#2962ff]/30 relative overflow-hidden group hover:border-[#2962ff]/60 transition-all cursor-pointer"
          onClick={onUpgradePro}
        >
          <div className="relative z-10 flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#b6c4ff] text-[16px]">
                workspace_premium
              </span>
              <span className="text-xs font-bold text-[#b6c4ff] uppercase tracking-wider">
                Pro Feature
              </span>
            </div>
            <span className="text-xs text-[#dfe2f2] leading-snug">
              Unlock advanced real-time social sentiment data &amp; AI trade signals.
            </span>
            <button
              id="upgrade-now-cta-btn"
              onClick={(e) => {
                e.stopPropagation();
                onUpgradePro();
              }}
              className="mt-2 text-left text-xs font-semibold text-[#b6c4ff] group-hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span>Upgrade now</span>
              <span className="material-symbols-outlined text-[14px] group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>
          </div>

          {/* Background Watermark Icon */}
          <div className="absolute -right-4 -bottom-4 opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-[100px] text-[#2962ff]">
              query_stats
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

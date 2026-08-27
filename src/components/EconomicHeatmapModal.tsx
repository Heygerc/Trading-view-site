import React, { useState } from 'react';
import { EconomicRegion } from '../types/market';

interface EconomicHeatmapModalProps {
  isOpen: boolean;
  onClose: () => void;
  regions: EconomicRegion[];
}

export const EconomicHeatmapModal: React.FC<EconomicHeatmapModalProps> = ({
  isOpen,
  onClose,
  regions,
}) => {
  const [selectedMetric, setSelectedMetric] = useState<'gdp' | 'inflation' | 'rates'>('gdp');
  const [activeRegionFilter, setActiveRegionFilter] = useState('All');

  if (!isOpen) return null;

  const filteredRegions = activeRegionFilter === 'All'
    ? regions
    : regions.filter((r) => r.region === activeRegionFilter);

  const regionCategories = ['All', 'North America', 'Europe', 'Asia-Pacific', 'South America'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        id="economic-heatmap-modal-content"
        className="bg-[#1b1f2b] border border-[#434656]/40 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="p-5 md:p-6 border-b border-[#434656]/20 flex items-center justify-between bg-[#171b26]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2962ff]/20 border border-[#2962ff]/40 flex items-center justify-center">
              <span className="material-symbols-outlined text-[#b6c4ff] text-[22px]">
                public
              </span>
            </div>
            <div>
              <h2 className="text-lg md:text-xl font-bold text-[#dfe2f2]">
                Global Economic Heatmap
              </h2>
              <p className="text-xs text-[#868993]">
                Real-time macroeconomic indicators across global central banks &amp; economies
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-[#262a35] hover:bg-[#313441] text-[#c3c5d8] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Filter Controls Bar */}
        <div className="px-6 py-3 bg-[#0f131e]/60 border-b border-[#434656]/15 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide py-1">
            {regionCategories.map((reg) => (
              <button
                key={reg}
                onClick={() => setActiveRegionFilter(reg)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  activeRegionFilter === reg
                    ? 'bg-[#2962ff] text-white'
                    : 'text-[#c3c5d8] hover:text-white bg-[#1b1f2b]'
                }`}
              >
                {reg}
              </button>
            ))}
          </div>

          <div className="flex items-center bg-[#1b1f2b] p-1 rounded-lg border border-[#434656]/30">
            <button
              onClick={() => setSelectedMetric('gdp')}
              className={`px-2.5 py-1 text-xs rounded font-medium transition-all ${
                selectedMetric === 'gdp' ? 'bg-[#262a35] text-[#00ffad]' : 'text-[#868993]'
              }`}
            >
              GDP Growth
            </button>
            <button
              onClick={() => setSelectedMetric('inflation')}
              className={`px-2.5 py-1 text-xs rounded font-medium transition-all ${
                selectedMetric === 'inflation' ? 'bg-[#262a35] text-[#b6c4ff]' : 'text-[#868993]'
              }`}
            >
              Inflation
            </button>
            <button
              onClick={() => setSelectedMetric('rates')}
              className={`px-2.5 py-1 text-xs rounded font-medium transition-all ${
                selectedMetric === 'rates' ? 'bg-[#262a35] text-[#66dabf]' : 'text-[#868993]'
              }`}
            >
              Policy Rate
            </button>
          </div>
        </div>

        {/* Heatmap Grid Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredRegions.map((region) => {
              const isPositive = region.marketStatus === 'Bullish';
              const isBearish = region.marketStatus === 'Bearish';

              return (
                <div
                  key={region.country}
                  className="bg-[#171b26] p-4 rounded-xl border border-[#434656]/20 hover:border-[#b6c4ff]/40 transition-all flex flex-col gap-3 relative overflow-hidden group"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-sm text-[#dfe2f2]">
                        {region.country}
                      </h4>
                      <span className="text-[11px] text-[#868993]">
                        {region.region}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider font-mono ${
                        isPositive
                          ? 'bg-[#00ffad]/10 text-[#00ffad]'
                          : isBearish
                          ? 'bg-[#ff3a4c]/10 text-[#ff3a4c]'
                          : 'bg-[#b6c4ff]/10 text-[#b6c4ff]'
                      }`}
                    >
                      {region.marketStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 py-2 border-y border-[#434656]/15 text-center font-mono-tabular">
                    <div>
                      <div className="text-[10px] text-[#868993]">GDP</div>
                      <div className="text-xs font-semibold text-[#00ffad]">
                        {region.gdpGrowth}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#868993]">CPI</div>
                      <div className="text-xs font-semibold text-[#dfe2f2]">
                        {region.inflation}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#868993]">Rate</div>
                      <div className="text-xs font-semibold text-[#66dabf]">
                        {region.interestRate}
                      </div>
                    </div>
                  </div>

                  {/* Market Heat Strength Bar */}
                  <div>
                    <div className="flex justify-between text-[10px] text-[#868993] mb-1">
                      <span>Macro Resilience Index</span>
                      <span className="font-mono-tabular font-semibold text-[#dfe2f2]">{region.score}/100</span>
                    </div>
                    <div className="w-full bg-[#0f131e] h-1.5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#2962ff] to-[#00ffad] rounded-full transition-all duration-500"
                        style={{ width: `${region.score}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#171b26] border-t border-[#434656]/20 flex justify-between items-center text-xs text-[#868993]">
          <span>Data synced directly from IMF &amp; Federal Reserve Economic Data (FRED)</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#262a35] hover:bg-[#313441] text-[#dfe2f2] rounded-lg transition-colors font-medium cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

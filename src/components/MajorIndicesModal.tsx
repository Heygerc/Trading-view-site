import React, { useState } from 'react';
import { IndexItem } from '../types/market';

interface MajorIndicesModalProps {
  isOpen: boolean;
  onClose: () => void;
  indices: IndexItem[];
  onSelectIndex: (index: IndexItem) => void;
}

export const MajorIndicesModal: React.FC<MajorIndicesModalProps> = ({
  isOpen,
  onClose,
  indices,
  onSelectIndex,
}) => {
  const [selectedRegion, setSelectedRegion] = useState<string>('All');

  if (!isOpen) return null;

  const regions = ['All', 'Americas', 'Europe', 'Asia-Pacific'];
  const filteredIndices = selectedRegion === 'All'
    ? indices
    : indices.filter((idx) => idx.region === selectedRegion);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        id="major-indices-modal-content"
        className="bg-[#1b1f2b] border border-[#434656]/40 rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="p-5 md:p-6 border-b border-[#434656]/20 flex items-center justify-between bg-[#171b26]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2962ff]/20 border border-[#2962ff]/40 flex items-center justify-center">
              <span className="material-symbols-outlined text-[#b6c4ff] text-[22px]">
                candlestick_chart
              </span>
            </div>
            <div>
              <h2 className="text-lg md:text-xl font-bold text-[#dfe2f2]">
                Global Major Indices
              </h2>
              <p className="text-xs text-[#868993]">
                Benchmark performance across international exchanges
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

        {/* Region Filter */}
        <div className="px-6 py-3 bg-[#0f131e]/50 border-b border-[#434656]/15 flex items-center gap-2">
          {regions.map((reg) => (
            <button
              key={reg}
              onClick={() => setSelectedRegion(reg)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                selectedRegion === reg
                  ? 'bg-[#2962ff] text-white'
                  : 'text-[#c3c5d8] hover:text-white bg-[#1b1f2b]'
              }`}
            >
              {reg}
            </button>
          ))}
        </div>

        {/* Indices List */}
        <div className="p-6 overflow-y-auto divide-y divide-[#434656]/15">
          {filteredIndices.map((item) => {
            const isGain = item.changePercent >= 0;
            return (
              <div
                key={item.id}
                onClick={() => {
                  onSelectIndex(item);
                  onClose();
                }}
                className="py-4 flex items-center justify-between hover:bg-[#1e222d] px-3 rounded-xl transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-10 h-10 rounded-full ${item.badgeBg || 'bg-[#2962ff]/20'} flex items-center justify-center border ${item.badgeBorder || 'border-[#2962ff]/50'}`}
                  >
                    <span className={`font-mono-tabular font-bold text-xs ${item.badgeColor || 'text-[#b6c4ff]'}`}>
                      {item.badgeNumber}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-[#dfe2f2] group-hover:text-[#b6c4ff] transition-colors flex items-center gap-2">
                      <span>{item.name}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#171b26] text-[#868993] font-mono">
                        {item.region}
                      </span>
                    </div>
                    <div className="text-xs text-[#868993] font-mono">
                      {item.symbol} • {item.constituents || 100} Constituents
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <span className="font-mono-tabular font-bold text-sm text-[#dfe2f2]">
                    {item.lastPrice.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                  <span
                    className={`font-mono-tabular text-xs font-semibold ${
                      isGain ? 'text-[#00ffad]' : 'text-[#ff3a4c]'
                    }`}
                  >
                    {isGain ? '+' : ''}
                    {item.changePercent.toFixed(2)}% ({isGain ? '+' : ''}
                    {item.change.toFixed(2)})
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#171b26] border-t border-[#434656]/20 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#262a35] hover:bg-[#313441] text-[#dfe2f2] rounded-lg transition-colors text-xs font-medium cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

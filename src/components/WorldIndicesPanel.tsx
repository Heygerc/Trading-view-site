import React from 'react';
import { IndexItem } from '../types/market';

interface WorldIndicesPanelProps {
  indices: IndexItem[];
  onSelectIndex: (index: IndexItem) => void;
  onSeeMajorIndices: () => void;
}

export const WorldIndicesPanel: React.FC<WorldIndicesPanelProps> = ({
  indices,
  onSelectIndex,
  onSeeMajorIndices,
}) => {
  // Show first 4 world indices in the panel
  const displayIndices = indices.slice(0, 4);

  return (
    <div className="bg-[#1b1f2b] rounded-xl border border-[#434656]/15 shadow-md p-5 md:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-semibold text-base md:text-lg text-[#dfe2f2]">
          World indices
        </h3>
        <button
          id="world-indices-see-major-btn"
          onClick={onSeeMajorIndices}
          className="text-[#b6c4ff] hover:text-white transition-colors text-xs md:text-sm font-medium cursor-pointer"
        >
          See major indices
        </button>
      </div>

      {/* Grid of 4 Indices */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
        {displayIndices.map((item) => {
          const isGain = item.changePercent >= 0;
          return (
            <div
              key={item.id}
              id={`world-index-item-${item.id}`}
              onClick={() => onSelectIndex(item)}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-[#1e222d] transition-colors border border-transparent hover:border-[#434656]/30 cursor-pointer group bg-[#171b26]/50"
            >
              <div className="flex flex-col">
                <span className="font-medium text-sm text-[#dfe2f2] group-hover:text-[#b6c4ff] transition-colors">
                  {item.name}
                </span>
                <span className="font-mono-tabular text-[11px] text-[#868993]">
                  {item.symbol}
                </span>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-mono-tabular text-sm font-semibold text-[#dfe2f2]">
                  {item.lastPrice.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
                <span
                  className={`font-mono-tabular text-[11px] font-medium ${
                    isGain ? 'text-[#00ffad]' : 'text-[#ff3a4c]'
                  }`}
                >
                  {isGain ? '+' : ''}
                  {item.changePercent.toFixed(2)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

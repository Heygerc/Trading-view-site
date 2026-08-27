import React from 'react';
import { IndexItem } from '../types/market';

interface IndicesCardsProps {
  indices: IndexItem[];
  onSelectIndex: (index: IndexItem) => void;
  onViewAllIndices: () => void;
}

export const IndicesCards: React.FC<IndicesCardsProps> = ({
  indices,
  onSelectIndex,
  onViewAllIndices,
}) => {
  return (
    <section className="w-full px-4 md:px-8 py-8 bg-[#0f131e]">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        {/* Section Header */}
        <div 
          id="indices-section-header"
          onClick={onViewAllIndices}
          className="flex items-center gap-2 group cursor-pointer w-fit select-none"
        >
          <h2 className="text-xl md:text-2xl font-semibold text-[#dfe2f2] group-hover:text-white transition-colors">
            Indices
          </h2>
          <span className="material-symbols-outlined text-[#8d90a2] group-hover:text-[#b6c4ff] group-hover:translate-x-1 transition-all">
            navigate_next
          </span>
        </div>

        {/* Indices Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {indices.map((indexItem) => {
            const isGain = indexItem.changePercent >= 0;
            const changeColor = isGain ? 'text-[#00ffad]' : 'text-[#ff3a4c]';
            const iconName = isGain ? 'trending_up' : 'trending_down';

            return (
              <div
                key={indexItem.id}
                id={`index-card-${indexItem.id}`}
                onClick={() => onSelectIndex(indexItem)}
                className="bg-[#1b1f2b] rounded-xl p-6 flex flex-col gap-4 border border-[#434656]/15 hover:border-[#b6c4ff]/40 transition-all hover:bg-[#262a35] group cursor-pointer relative overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 duration-200"
              >
                {/* Background Watermark Icon */}
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
                  <span className={`material-symbols-outlined text-[64px] ${changeColor}`}>
                    {iconName}
                  </span>
                </div>

                {/* Card Header */}
                <div className="flex items-center gap-4 z-10">
                  <div
                    className={`w-12 h-12 rounded-full ${indexItem.badgeBg} flex items-center justify-center border ${indexItem.badgeBorder} shrink-0`}
                  >
                    <span className={`font-mono-tabular font-bold text-sm ${indexItem.badgeColor}`}>
                      {indexItem.badgeNumber}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-base text-[#dfe2f2] group-hover:text-white transition-colors">
                      {indexItem.name}
                    </span>
                    <span className="font-mono-tabular text-[#868993] text-[11px]">
                      {indexItem.symbol}
                    </span>
                  </div>
                </div>

                {/* Price and Sparkline Row */}
                <div className="flex justify-between items-end mt-2 z-10">
                  <div className="flex flex-col">
                    <span className="font-mono-tabular text-xl md:text-2xl font-bold text-[#dfe2f2]">
                      {indexItem.lastPrice.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                    <span className={`font-mono-tabular text-xs font-medium ${changeColor}`}>
                      {isGain ? '+' : ''}
                      {indexItem.changePercent.toFixed(2)}% ({isGain ? '+' : ''}
                      {indexItem.change.toFixed(2)})
                    </span>
                  </div>

                  {/* Sparkline Graphic */}
                  <div className="w-28 h-12 flex items-center justify-end">
                    {indexItem.id === 'spx' ? (
                      <svg className="w-28 h-12 text-[#ff3a4c]" fill="none" viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 20 Q 10 10, 20 25 T 40 15 T 60 30 T 80 10 T 100 35" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
                        <path d="M0 20 Q 10 10, 20 25 T 40 15 T 60 30 T 80 10 T 100 35 L 100 40 L 0 40 Z" fill="currentColor" fillOpacity="0.12" />
                      </svg>
                    ) : indexItem.id === 'ndx' ? (
                      <svg className="w-28 h-12 text-[#00ffad]" fill="none" viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 35 Q 10 30, 20 15 T 40 25 T 60 10 T 80 20 T 100 5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
                        <path d="M0 35 Q 10 30, 20 15 T 40 25 T 60 10 T 80 20 T 100 5 L 100 40 L 0 40 Z" fill="currentColor" fillOpacity="0.12" />
                      </svg>
                    ) : (
                      <svg className="w-28 h-12 text-[#00ffad]" fill="none" viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 25 Q 10 15, 20 20 T 40 10 T 60 15 T 80 5 T 100 10" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
                        <path d="M0 25 Q 10 15, 20 20 T 40 10 T 60 15 T 80 5 T 100 10 L 100 40 L 0 40 Z" fill="currentColor" fillOpacity="0.12" />
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

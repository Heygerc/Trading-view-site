import React, { useState } from 'react';

interface ProUpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProUpgradeModal: React.FC<ProUpgradeModalProps> = ({ isOpen, onClose }) => {
  const [isSubscribed, setIsSubscribed] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        id="pro-upgrade-modal-content"
        className="bg-[#1b1f2b] border border-[#2962ff]/40 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden relative"
      >
        {/* Decorative Top Accent */}
        <div className="h-2 w-full bg-gradient-to-r from-[#2962ff] via-[#b6c4ff] to-[#00ffad]" />

        <div className="p-6 md:p-8 flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#2962ff]/20 border border-[#2962ff]/50 flex items-center justify-center mb-4 text-[#b6c4ff]">
            <span className="material-symbols-outlined text-[32px]">workspace_premium</span>
          </div>

          <span className="font-mono text-xs text-[#00ffad] uppercase tracking-widest font-semibold mb-1">
            TradingCore Pro Tier
          </span>
          <h2 className="text-2xl font-bold text-[#dfe2f2] mb-2">
            Unlock Institutional Market Alpha
          </h2>
          <p className="text-xs md:text-sm text-[#868993] max-w-sm mb-6">
            Get sub-millisecond Level 2 order book feeds, real-time social sentiment signals, and automated macro heatmap indicators.
          </p>

          {/* Features List */}
          <div className="w-full space-y-2.5 text-left bg-[#171b26] p-4 rounded-xl border border-[#434656]/20 mb-6 text-xs text-[#dfe2f2]">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#00ffad] text-sm">check_circle</span>
              <span>Advanced real-time social sentiment data (Twitter, Reddit, Discord)</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#00ffad] text-sm">check_circle</span>
              <span>Sub-millisecond Level 2 depth and dark pool order book flow</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#00ffad] text-sm">check_circle</span>
              <span>Global macro economic heatmap with FRED &amp; IMF live feeds</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#00ffad] text-sm">check_circle</span>
              <span>Unlimited custom alert triggers and paper trading balances</span>
            </div>
          </div>

          {/* Action */}
          {isSubscribed ? (
            <div className="w-full py-3 bg-[#00ffad]/15 text-[#00ffad] border border-[#00ffad]/30 rounded-xl font-bold text-sm mb-2">
              Pro Membership Activated! Welcome aboard.
            </div>
          ) : (
            <button
              onClick={() => setIsSubscribed(true)}
              className="w-full py-3.5 bg-[#2962ff] hover:bg-[#2962ff]/90 text-white rounded-xl font-bold text-sm shadow-lg hover:shadow-blue-500/20 active:scale-[0.99] transition-all cursor-pointer mb-3"
            >
              Start 14-Day Free Trial ($29/mo after)
            </button>
          )}

          <button
            onClick={onClose}
            className="text-xs text-[#868993] hover:text-[#dfe2f2] transition-colors"
          >
            {isSubscribed ? 'Close' : 'Maybe later'}
          </button>
        </div>
      </div>
    </div>
  );
};

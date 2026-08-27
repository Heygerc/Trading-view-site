import React, { useState } from 'react';

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    navigator.clipboard?.writeText?.(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer className="w-full bg-[#0a0e19] border-t border-[#434656]/20 py-12 mt-12 text-[#dfe2f2]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        {/* Products */}
        <div className="flex flex-col gap-2.5">
          <h4 className="text-[#dfe2f2] font-semibold text-sm mb-2">
            Products
          </h4>
          <a
            className="text-[#c3c5d8] text-xs hover:text-[#b6c4ff] transition-colors"
            href="#chart"
            onClick={(e) => e.preventDefault()}
          >
            Chart
          </a>
          <a
            className="text-[#c3c5d8] text-xs hover:text-[#b6c4ff] transition-colors"
            href="#screener"
            onClick={(e) => e.preventDefault()}
          >
            Stock Screener
          </a>
        </div>

        {/* Company */}
        <div className="flex flex-col gap-2.5">
          <h4 className="text-[#dfe2f2] font-semibold text-sm mb-2">
            Company
          </h4>
          <a
            className="text-[#c3c5d8] text-xs hover:text-[#b6c4ff] transition-colors"
            href="#about"
            onClick={(e) => e.preventDefault()}
          >
            About
          </a>
          <a
            className="text-[#c3c5d8] text-xs hover:text-[#b6c4ff] transition-colors"
            href="#features"
            onClick={(e) => e.preventDefault()}
          >
            Features
          </a>
        </div>

        {/* Community */}
        <div className="flex flex-col gap-2.5">
          <h4 className="text-[#dfe2f2] font-semibold text-sm mb-2">
            Community
          </h4>
          <a
            className="text-[#c3c5d8] text-xs hover:text-[#b6c4ff] transition-colors"
            href="#ideas"
            onClick={(e) => e.preventDefault()}
          >
            Ideas
          </a>
          <a
            className="text-[#c3c5d8] text-xs hover:text-[#b6c4ff] transition-colors"
            href="#scripts"
            onClick={(e) => e.preventDefault()}
          >
            Scripts
          </a>
        </div>

        {/* Follow us */}
        <div className="flex flex-col gap-2.5">
          <h4 className="text-[#dfe2f2] font-semibold text-sm mb-2">
            Follow us
          </h4>
          <div className="flex items-center gap-4">
            <button
              onClick={handleShare}
              title={copied ? 'Link Copied!' : 'Share Page'}
              className="p-1 rounded hover:bg-[#1b1f2b] transition-colors text-[#c3c5d8] hover:text-white relative cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">share</span>
              {copied && (
                <span className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-[#00ffad] text-[#002780] text-[10px] font-bold rounded shadow">
                  Copied!
                </span>
              )}
            </button>
            <a
              href="mailto:contact@tradingcore.market"
              title="Contact Support"
              className="p-1 rounded hover:bg-[#1b1f2b] transition-colors text-[#c3c5d8] hover:text-white"
            >
              <span className="material-symbols-outlined text-[20px]">mail</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 border-t border-[#434656]/10 text-center text-[#868993] text-xs font-sans">
        © 2024 TradingCore Inc. Data provided by Global Markets.
      </div>
    </footer>
  );
};

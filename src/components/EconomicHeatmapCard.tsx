import React from 'react';

interface EconomicHeatmapCardProps {
  onOpenHeatmap: () => void;
}

export const EconomicHeatmapCard: React.FC<EconomicHeatmapCardProps> = ({
  onOpenHeatmap,
}) => {
  return (
    <div
      id="economic-heatmap-card"
      onClick={onOpenHeatmap}
      className="bg-[#1b1f2b] rounded-xl border border-[#434656]/20 shadow-md overflow-hidden group cursor-pointer relative h-48 select-none transition-all hover:border-[#2962ff]/50 hover:shadow-xl"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
        style={{
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuB3RwPzWIIzExLE_V91uhiOZ9hyxtjRh1U2ZunUYY2z1o1Gxa8k-hO_n7Umsf7JSS41GU5BwUDUv1QCcHhCXdLb7axqkBCRZp8Sk_uVChW9e2Frof11oBC6OC4GHV5gkeDusLNPjhf9798vCp5qp1edeIl11k4n0Xah_se4q9SBu3fF3fRBfPr2nMON8-ShIDUY2UBAko6Hi01-uWzdyANQDLyzlWJz8f5mCd9pV2kKgJ7LgVsAXCuk')`,
        }}
      />

      {/* Gradient Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f131e] via-[#0f131e]/75 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 p-5 md:p-6 flex flex-col gap-1 w-full z-10">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00ffad] animate-ping" />
          <span className="font-mono text-[10px] text-[#b6c4ff] tracking-widest uppercase font-semibold">
            Global Economy
          </span>
        </div>
        <div className="flex items-center justify-between w-full">
          <span className="font-semibold text-base md:text-lg text-[#dfe2f2] group-hover:text-white transition-colors">
            Economic Heatmap
          </span>
          <div className="w-8 h-8 rounded-full bg-[#0f131e]/80 border border-[#434656]/30 flex items-center justify-center group-hover:bg-[#2962ff] transition-colors">
            <span className="material-symbols-outlined text-[18px] text-[#dfe2f2] group-hover:text-white group-hover:translate-x-0.5 transition-transform">
              arrow_forward
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

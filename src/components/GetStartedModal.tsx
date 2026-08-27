import React, { useState } from 'react';

interface GetStartedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GetStartedModal: React.FC<GetStartedModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        id="get-started-modal-content"
        className="bg-[#1b1f2b] border border-[#434656]/40 rounded-2xl w-full max-w-md p-6 shadow-2xl relative"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-lg bg-[#262a35] hover:bg-[#313441] text-[#c3c5d8] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-[#2962ff] rounded-xl flex items-center justify-center mb-4">
            <span className="material-symbols-outlined text-white text-[24px]">monitoring</span>
          </div>

          <h2 className="text-xl font-bold text-[#dfe2f2] mb-1">
            Join TradingCore
          </h2>
          <p className="text-xs text-[#868993] mb-6">
            Track global indices, build personalized watchlists, and analyze macro market trends.
          </p>

          {submitted ? (
            <div className="w-full bg-[#00ffad]/10 border border-[#00ffad]/30 rounded-xl p-4 text-center">
              <span className="material-symbols-outlined text-[#00ffad] text-[32px] mb-2">mark_email_read</span>
              <h3 className="font-semibold text-sm text-[#00ffad]">Account Ready!</h3>
              <p className="text-xs text-[#868993] mt-1">We sent an authentication link to {email}.</p>
              <button
                onClick={onClose}
                className="mt-4 px-4 py-2 bg-[#262a35] hover:bg-[#313441] text-xs font-semibold rounded-lg text-[#dfe2f2]"
              >
                Continue to Dashboard
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="w-full space-y-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full px-4 py-2.5 bg-[#0f131e] border border-[#434656]/40 rounded-xl text-sm text-[#dfe2f2] placeholder-[#868993] focus:outline-none focus:border-[#2962ff]"
              />
              <button
                type="submit"
                className="w-full py-2.5 bg-[#2962ff] hover:bg-[#2962ff]/90 text-white rounded-xl font-semibold text-sm transition-all shadow-md cursor-pointer"
              >
                Continue with Email
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

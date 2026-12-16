import { useState } from 'react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail('');
  };

  return (
    <footer className="w-full bg-[#0D0D0D] text-white border-t border-white/10 py-16 sm:py-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/15">
          <div className="lg:col-span-6">
            <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl leading-[0.86] uppercase text-white mb-4">
              BUILT TO SHRED.
            </h2>
            <p className="font-ui text-xs sm:text-sm uppercase tracking-[0.1em] text-white/60">
              KITE SKATE // 7-PLY CANADIAN MAPLE // LOS ANGELES • NEW YORK • TOKYO
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-end">
            <p className="font-ui font-bold text-xs tracking-[0.12em] uppercase text-[#E63B14] mb-3">
              DROP ALERTS & TEAM VIDEO PREMIERES
            </p>
            {joined ? (
              <div className="py-4 px-5 bg-white/10 border border-[#E63B14] font-ui font-bold text-xs tracking-[0.1em] uppercase text-white">
                LOCKED IN. WATCH YOUR INBOX FOR THE NEXT PRESSING.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER YOUR EMAIL"
                  className="flex-1 bg-white/5 border border-white/25 px-4 py-3.5 font-ui text-xs tracking-[0.08em] uppercase text-white placeholder:text-white/40 focus:outline-none focus:border-[#E63B14]"
                />
                <button
                  type="submit"
                  className="cursor-pointer bg-[#E63B14] hover:bg-[#cc310e] text-white font-ui font-bold text-xs tracking-[0.1em] uppercase px-7 py-3.5 transition-colors"
                >
                  JOIN LIST →
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-ui text-[11px] uppercase tracking-[0.1em] text-white/45">
          <span>© 2026 KITE SKATE CO. ALL RIGHTS RESERVED.</span>
          <div className="flex items-center gap-6">
            <a href="#decks" className="hover:text-white transition-colors">
              DECKS
            </a>
            <a href="#apparel" className="hover:text-white transition-colors">
              APPAREL
            </a>
            <span>FREE MOB GRIP ON ALL DECKS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

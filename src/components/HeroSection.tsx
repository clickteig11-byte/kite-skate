import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';

interface HeroSectionProps {
  bagCount: number;
  onOpenBag: () => void;
  onShopDecks: () => void;
}

export function HeroSection({ bagCount, onOpenBag, onShopDecks }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Scroll parallax: headline recedes slightly while foreground decks rise forward
  const headlineY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const headlineScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const decksY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const decksScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  // Subtle 60fps mouse parallax for the foreground cutout
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * -18);
    mouseY.set(ny * -10);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[100svh] overflow-hidden flex flex-col justify-between select-none"
    >
      {/* z-0: Sunlit raw concrete studio gradient + subtle noise grain */}
      <div className="absolute inset-0 z-0 concrete-studio-bg pointer-events-none">
        <div className="absolute inset-0 concrete-noise" />
        {/* Subtle studio wall-to-floor horizon shadow */}
        <div
          className="absolute inset-x-0 bottom-0 h-[18%] pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(160,159,153,0.16) 0%, rgba(207,207,203,0.55) 14%, rgba(196,196,191,0.8) 100%)',
          }}
        />
      </div>

      {/* z-30: 100% Transparent Top Navbar (NO solid bar, NO white strip, NO frosted pill) */}
      <header className="relative z-30 w-full px-5 sm:px-8 lg:px-12 pt-5 sm:pt-7 flex items-center justify-between bg-transparent">
        <a
          href="#"
          className="font-display text-xl sm:text-2xl lg:text-[28px] tracking-tight text-[#0D0D0D] hover:opacity-75 transition-opacity"
        >
          KITE SKATE // DECKS
        </a>

        <nav className="flex items-center gap-4 sm:gap-7 font-ui font-bold text-xs sm:text-sm tracking-[0.08em] uppercase text-[#0D0D0D]">
          <a href="#decks" className="hover:text-[#E63B14] transition-colors">
            DECKS
          </a>
          <a href="#apparel" className="hover:text-[#E63B14] transition-colors">
            APPAREL
          </a>
          <button
            type="button"
            onClick={onOpenBag}
            className="cursor-pointer hover:text-[#E63B14] transition-colors uppercase font-bold tracking-[0.08em]"
          >
            BAG ({bagCount})
          </button>
        </nav>
      </header>

      {/* Center Stage: z-10 Live HTML Display Typography + z-20 Transparent PNG Decks */}
      <div className="relative flex-1 flex flex-col items-center justify-center w-full pt-4 pb-10 sm:pb-6">
        {/* z-10: Massive condensed jet-black 'BUILT TO SHRED.' spanning 94vw edge-to-edge */}
        <motion.div
          style={{ y: headlineY, scale: headlineScale }}
          className="relative z-10 w-[94vw] mx-auto text-center pointer-events-none -mt-[18vh] sm:-mt-[22vh] md:-mt-[26vh]"
        >
          <h1 className="font-display text-[#0D0D0D] uppercase leading-[0.86] tracking-[-0.015em] text-[15.2vw] sm:text-[15.4vw] md:text-[15.6vw] whitespace-nowrap">
            BUILT TO SHRED.
          </h1>
        </motion.div>

        {/* z-20: Foreground Cutout overlapping the lower half of the giant z-10 typography */}
        <motion.div
          style={{ y: decksY, scale: decksScale, x: smoothX }}
          className="relative z-20 w-[92vw] sm:w-[76vw] md:w-[66vw] lg:w-[60vw] max-w-[960px] -mt-[6.5vw] sm:-mt-[7.8vw] md:-mt-[8.4vw] pointer-events-none"
        >
          <motion.img
            style={{ y: smoothY }}
            src="/assets/fg-skate-decks.png"
            alt="Five Kite Skate 7-ply Canadian maple illustrated skate decks"
            className="w-full h-auto object-contain drop-shadow-[0_22px_26px_rgba(0,0,0,0.22)]"
            draggable={false}
          />
        </motion.div>
      </div>

      {/* z-30: Vermilion-orange rectangular CTA 'SHOP DECKS →' bottom-left */}
      <div className="relative z-30 w-full px-5 sm:px-8 lg:px-12 pb-6 sm:pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pointer-events-none">
        <div className="flex flex-col items-start gap-2.5 pointer-events-auto">
          <span className="font-ui font-bold text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[#0D0D0D]/80 bg-[#E5E5E2]/65 px-2 py-0.5 sm:bg-transparent sm:px-0">
            7-PLY CANADIAN MAPLE DECKS
          </span>
          <button
            type="button"
            onClick={onShopDecks}
            className="cursor-pointer bg-[#E63B14] hover:bg-[#cc310e] active:scale-[0.99] text-white font-ui font-bold text-sm sm:text-base tracking-[0.06em] uppercase px-7 sm:px-9 py-4 sm:py-4.5 rounded-none transition-all shadow-[0_10px_24px_rgba(230,59,20,0.28)]"
          >
            SHOP DECKS →
          </button>
        </div>

        <div className="hidden md:flex items-center gap-6 font-ui font-bold text-xs tracking-[0.1em] uppercase text-[#0D0D0D]/70">
          <span>5 SIGNATURE PRESSINGS</span>
          <span>•</span>
          <span>FREE MOB GRIP</span>
        </div>
      </div>
    </section>
  );
}

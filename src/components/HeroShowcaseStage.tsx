import { useEffect, useRef, useState } from 'react';
import {
  MotionValue,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { DeckProduct, SIGNATURE_DECKS } from '../data/products';

interface HeroShowcaseStageProps {
  bagCount: number;
  onOpenBag: () => void;
  onSelectDeck: (deck: DeckProduct) => void;
  onQuickAdd: (deck: DeckProduct) => void;
}

const SIZE_FILTERS = ['ALL', '8.0"', '8.125"', '8.25"', '8.5"'] as const;

interface DeckScrollChoreography {
  heroX: string;
  midX: string;
  heroY: string;
  midY: string;
  heroRotate: number;
  midRotate: number;
  heroScale: number;
  midScale: number;
  mouseDepth: number;
  zIndex: number;
  enterDelay: number;
}

// Each deck lives in its own column (0..4) of the 5-column grid.
// At scroll = 0.82..1.00, x = '0%', y = '0%', rotate = 0, scale = 1,
// which mathematically locks each deck dead-center into its pedestal slot!
const DECK_CHOREOGRAPHY: DeckScrollChoreography[] = [
  {
    // 0: Lightning Skull (outer left)
    heroX: '108%',
    midX: '20%',
    heroY: '-2vh',
    midY: '-1vh',
    heroRotate: -13,
    midRotate: -2.5,
    heroScale: 1.24,
    midScale: 1.1,
    mouseDepth: 0.55,
    zIndex: 21,
    enterDelay: 0.16,
  },
  {
    // 1: Barbed Green (inner left)
    heroX: '54%',
    midX: '10%',
    heroY: '-4.5vh',
    midY: '-2vh',
    heroRotate: -6.5,
    midRotate: -1.2,
    heroScale: 1.32,
    midScale: 1.14,
    mouseDepth: 0.85,
    zIndex: 23,
    enterDelay: 0.08,
  },
  {
    // 2: Eagle Kite (center flagship)
    heroX: '0%',
    midX: '0%',
    heroY: '-6vh',
    midY: '-2.5vh',
    heroRotate: 0,
    midRotate: 0,
    heroScale: 1.42,
    midScale: 1.18,
    mouseDepth: 1.2,
    zIndex: 25,
    enterDelay: 0,
  },
  {
    // 3: Tag Gold (inner right)
    heroX: '-54%',
    midX: '-10%',
    heroY: '-4.5vh',
    midY: '-2vh',
    heroRotate: 6.5,
    midRotate: 1.2,
    heroScale: 1.32,
    midScale: 1.14,
    mouseDepth: 0.85,
    zIndex: 22,
    enterDelay: 0.08,
  },
  {
    // 4: Punk Checker (outer right)
    heroX: '-108%',
    midX: '-20%',
    heroY: '-2vh',
    midY: '-1vh',
    heroRotate: 13,
    midRotate: 2.5,
    heroScale: 1.24,
    midScale: 1.1,
    mouseDepth: 0.55,
    zIndex: 21,
    enterDelay: 0.16,
  },
];

interface ScrollingDeckItemProps {
  deck: DeckProduct;
  config: DeckScrollChoreography;
  smoothProgress: MotionValue<number>;
  smoothMouseX: MotionValue<number>;
  smoothMouseY: MotionValue<number>;
  isDimmed: boolean;
  isLanded: boolean;
  isMobileSelected: boolean;
  onSelectDeck: (deck: DeckProduct) => void;
  onHoverChange: (id: string | null) => void;
}

function ScrollingDeckItem({
  deck,
  config,
  smoothProgress,
  smoothMouseX,
  smoothMouseY,
  isDimmed,
  isLanded,
  isMobileSelected,
  onSelectDeck,
  onHoverChange,
}: ScrollingDeckItemProps) {
  const x = useTransform(
    smoothProgress,
    [0, 0.34, 0.62, 0.84, 1],
    [config.heroX, config.heroX, config.midX, '0%', '0%']
  );
  const y = useTransform(
    smoothProgress,
    [0, 0.34, 0.62, 0.84, 1],
    [config.heroY, config.heroY, config.midY, '0vh', '0vh']
  );
  const rotate = useTransform(
    smoothProgress,
    [0, 0.34, 0.62, 0.84, 1],
    [config.heroRotate, config.heroRotate, config.midRotate, 0, 0]
  );
  const scale = useTransform(
    smoothProgress,
    [0, 0.34, 0.62, 0.84, 1],
    [config.heroScale, config.heroScale, config.midScale, 1, 1]
  );

  // Mouse parallax fades down as decks lock into their pedestals
  const mouseWeight = useTransform(smoothProgress, [0, 0.65, 0.85], [1, 0.6, 0.15]);
  const mouseX = useTransform(
    [smoothMouseX, mouseWeight],
    ([mx, w]) => (mx as number) * config.mouseDepth * (w as number)
  );
  const mouseY = useTransform(
    [smoothMouseY, mouseWeight],
    ([my, w]) => (my as number) * config.mouseDepth * (w as number)
  );

  return (
    <motion.div
      style={{
        x,
        y,
        rotate,
        scale,
        zIndex: isLanded ? 24 : config.zIndex,
      }}
      className="relative h-full w-full flex items-center justify-center pointer-events-none"
    >
      <motion.button
        type="button"
        onClick={() => onSelectDeck(deck)}
        onMouseEnter={() => onHoverChange(deck.id)}
        onMouseLeave={() => onHoverChange(null)}
        aria-label={`Configure ${deck.name} deck`}
        initial={{ opacity: 0, y: 80, scale: 0.88 }}
        animate={{
          opacity: isDimmed ? 0.25 : 1,
          y: 0,
          scale: isDimmed ? 0.92 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 240,
          damping: 24,
          delay: isLanded ? 0 : config.enterDelay,
        }}
        whileHover={{ y: -12, scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        style={{ x: mouseX, y: mouseY }}
        className={`group relative h-full w-full flex items-center justify-center cursor-pointer pointer-events-auto focus:outline-none transition-[filter] duration-300 ${
          isDimmed ? 'grayscale' : ''
        }`}
      >
        <img
          src={deck.image}
          alt={`${deck.name} 7-ply maple skateboard deck`}
          className={`max-h-full w-auto object-contain drop-shadow-[0_20px_24px_rgba(0,0,0,0.24)] transition-[filter,transform] duration-300 group-hover:drop-shadow-[0_26px_30px_rgba(0,0,0,0.34)] ${
            isMobileSelected && isLanded ? 'ring-0 scale-105' : ''
          }`}
          draggable={false}
        />
        {/* Floating tooltip in Hero / Mid-scroll */}
        {!isLanded && (
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#0D0D0D] text-white font-ui font-bold text-[10px] tracking-[0.1em] uppercase px-2.5 py-1 shadow-md">
            {deck.name} // ${deck.price}
          </span>
        )}
      </motion.button>
    </motion.div>
  );
}

interface PedestalSlotProps {
  deck: DeckProduct;
  isHovered: boolean;
  isDimmed: boolean;
  onSelectDeck: (deck: DeckProduct) => void;
  onQuickAdd: (deck: DeckProduct) => void;
}

function PedestalSlot({
  deck,
  isHovered,
  isDimmed,
  onSelectDeck,
  onQuickAdd,
}: PedestalSlotProps) {
  const cardRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 260,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 260,
    damping: 24,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 950,
        transformStyle: 'preserve-3d',
      }}
      className={`relative flex flex-col bg-[#E5E5E2]/95 border transition-all duration-300 will-change-transform ${
        isHovered ? 'border-[#0D0D0D] shadow-[0_18px_36px_rgba(0,0,0,0.12)]' : 'border-[#0D0D0D]/15'
      } ${isDimmed ? 'opacity-35 grayscale' : 'opacity-100'}`}
    >
      {/* Top Meta Strip */}
      <div className="flex items-center justify-between px-3 xl:px-4 pt-3 pb-2 border-b border-[#0D0D0D]/10">
        <span className="font-ui font-bold text-[10px] xl:text-[11px] tracking-[0.1em] uppercase text-[#0D0D0D]/60">
          {deck.proRider}
        </span>
        <span className="font-ui font-bold text-[10px] xl:text-[11px] tracking-[0.08em] uppercase px-2 py-0.5 bg-[#0D0D0D] text-white">
          {deck.defaultSize}
        </span>
      </div>

      {/* Pedestal Concrete Stage — the scrolling deck lands right inside this box! */}
      <div className="relative h-[220px] sm:h-[245px] xl:h-[280px] w-full concrete-studio-bg overflow-hidden">
        {/* Floor contact shadow */}
        <div
          className={`absolute inset-x-8 bottom-3 h-4 rounded-full blur-md transition-opacity duration-300 ${
            isHovered ? 'opacity-45' : 'opacity-25'
          }`}
          style={{ backgroundColor: '#0D0D0D' }}
        />
        <span
          className={`absolute bottom-2.5 right-2.5 z-10 font-ui font-bold text-[9px] tracking-[0.12em] uppercase bg-white/95 text-[#0D0D0D] px-2 py-1 transition-opacity duration-200 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          QUICK VIEW +
        </span>
      </div>

      {/* Details & Actions */}
      <div className="p-3 xl:p-4 flex-1 flex flex-col justify-between gap-3 bg-[#E5E5E2]">
        <div>
          <div className="flex items-baseline justify-between gap-1.5">
            <h3 className="font-display text-lg xl:text-2xl tracking-tight uppercase text-[#0D0D0D] leading-none">
              {deck.name}
            </h3>
            <span className="font-ui font-bold text-sm xl:text-base text-[#0D0D0D] shrink-0">
              ${deck.price}
            </span>
          </div>
          <p className="font-ui text-[10px] xl:text-xs uppercase tracking-[0.05em] text-[#0D0D0D]/65 mt-1 truncate">
            {deck.concave} • {deck.wheelbase} WB
          </p>
        </div>

        <div className="grid grid-cols-2 gap-1.5 xl:gap-2">
          <button
            type="button"
            onClick={() => onSelectDeck(deck)}
            className="cursor-pointer font-ui font-bold text-[10px] xl:text-[11px] tracking-[0.06em] uppercase py-2.5 border border-[#0D0D0D] text-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white transition-colors"
          >
            CONFIGURE
          </button>
          <button
            type="button"
            onClick={() => onQuickAdd(deck)}
            className="cursor-pointer font-ui font-bold text-[10px] xl:text-[11px] tracking-[0.06em] uppercase py-2.5 bg-[#E63B14] hover:bg-[#cc310e] text-white transition-colors"
          >
            ADD TO BAG
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function HeroShowcaseStage({
  bagCount,
  onOpenBag,
  onSelectDeck,
  onQuickAdd,
}: HeroShowcaseStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<(typeof SIZE_FILTERS)[number]>('ALL');
  const [hoveredDeckId, setHoveredDeckId] = useState<string | null>(null);
  const [mobileDeckIdx, setMobileDeckIdx] = useState(2); // Eagle Kite default on mobile
  const [isLanded, setIsLanded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    mass: 0.4,
  });

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      setIsLanded(v >= 0.76);
    });
    return () => unsub();
  }, [scrollYProgress]);

  // Subtle 60fps mouse parallax shared across the 5 depth layers
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.5 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * -22);
    mouseY.set(ny * -12);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Phase 1 (0%–35%): Hero Headline & Bottom CTA
  const headlineY = useTransform(smoothProgress, [0, 0.35, 0.62], ['0%', '-6%', '-28%']);
  const headlineScale = useTransform(smoothProgress, [0, 0.35, 0.62], [1, 1.03, 1.12]);
  const headlineOpacity = useTransform(smoothProgress, [0, 0.3, 0.56], [1, 0.92, 0]);

  const heroCtaOpacity = useTransform(smoothProgress, [0, 0.24, 0.42], [1, 0.85, 0]);
  const heroCtaY = useTransform(smoothProgress, [0, 0.42], [0, 28]);

  // Phase 2 (35%–70%): Mid-Scroll 7-Ply Canadian Maple Specs
  const specOpacity = useTransform(smoothProgress, [0.28, 0.42, 0.62, 0.74], [0, 1, 1, 0]);
  const specY = useTransform(smoothProgress, [0.28, 0.42, 0.62, 0.74], [32, 0, 0, -24]);

  // Phase 3 (70%–100%): Section Below Header + Pedestal Grid
  const lineupHeaderOpacity = useTransform(smoothProgress, [0.66, 0.82], [0, 1]);
  const lineupHeaderY = useTransform(smoothProgress, [0.66, 0.82], [28, 0]);
  const pedestalsOpacity = useTransform(smoothProgress, [0.68, 0.84], [0, 1]);
  const pedestalsY = useTransform(smoothProgress, [0.68, 0.84], [48, 0]);

  // Stage progress bar
  const progressWidth = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  const scrollToStageFraction = (fraction: number) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const stageTop = window.scrollY + rect.top;
    const scrollable = stageRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: stageTop + scrollable * fraction,
      behavior: 'smooth',
    });
  };

  const handleDeckClick = (deck: DeckProduct, idx: number) => {
    if (isLanded && window.innerWidth < 768) {
      setMobileDeckIdx(idx);
    } else {
      onSelectDeck(deck);
    }
  };

  const mobileActiveDeck = SIGNATURE_DECKS[mobileDeckIdx];

  return (
    <section
      ref={stageRef}
      id="hero-stage"
      className="relative w-full h-[280vh] bg-[#DFDFDC] select-none"
    >
      {/* Sticky Visual Stage */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between"
      >
        {/* z-0: Sunlit raw concrete studio gradient + subtle noise grain */}
        <div className="absolute inset-0 z-0 concrete-studio-bg pointer-events-none">
          <div className="absolute inset-0 concrete-noise" />
          <div
            className="absolute inset-x-0 bottom-0 h-[18%] pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(160,159,153,0.12) 0%, rgba(207,207,203,0.48) 18%, rgba(196,196,191,0.78) 100%)',
            }}
          />
        </div>

        {/* z-30: 100% Transparent Top Navbar */}
        <header className="relative z-30 w-full px-5 sm:px-8 lg:px-12 pt-4 sm:pt-6 flex items-center justify-between bg-transparent">
          <button
            type="button"
            onClick={() => scrollToStageFraction(0)}
            className="cursor-pointer font-display text-xl sm:text-2xl lg:text-[28px] tracking-tight text-[#0D0D0D] hover:opacity-75 transition-opacity"
          >
            KITE SKATE // DECKS
          </button>

          {/* Subtle Live Stage Progress Indicator (Desktop) */}
          <div className="hidden lg:flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-5 font-ui font-bold text-[10px] tracking-[0.14em] uppercase text-[#0D0D0D]/55">
              <button
                type="button"
                onClick={() => scrollToStageFraction(0)}
                className="cursor-pointer hover:text-[#0D0D0D] transition-colors"
              >
                01 HERO
              </button>
              <span>—</span>
              <button
                type="button"
                onClick={() => scrollToStageFraction(0.5)}
                className="cursor-pointer hover:text-[#0D0D0D] transition-colors"
              >
                02 7-PLY SPEC
              </button>
              <span>—</span>
              <button
                type="button"
                onClick={() => scrollToStageFraction(1)}
                className="cursor-pointer hover:text-[#E63B14] transition-colors"
              >
                03 THE LINEUP
              </button>
            </div>
            <div className="w-56 h-[2px] bg-[#0D0D0D]/12 overflow-hidden">
              <motion.div style={{ width: progressWidth }} className="h-full bg-[#E63B14]" />
            </div>
          </div>

          <nav className="flex items-center gap-4 sm:gap-7 font-ui font-bold text-xs sm:text-sm tracking-[0.08em] uppercase text-[#0D0D0D]">
            <button
              type="button"
              onClick={() => scrollToStageFraction(1)}
              className="cursor-pointer hover:text-[#E63B14] transition-colors uppercase font-bold tracking-[0.08em]"
            >
              DECKS
            </button>
            <a href="#craft" className="hover:text-[#E63B14] transition-colors">
              CRAFT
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

        {/* z-10: Hero Giant Headline (0%–35% active, fades out by ~56%) */}
        <motion.div
          style={{ y: headlineY, scale: headlineScale, opacity: headlineOpacity }}
          className="absolute inset-x-0 top-[14vh] sm:top-[13vh] z-10 w-[94vw] mx-auto text-center pointer-events-none"
        >
          <h1 className="font-display text-[#0D0D0D] uppercase leading-[0.86] tracking-[-0.015em] text-[15.2vw] sm:text-[15.4vw] md:text-[15.6vw] whitespace-nowrap">
            BUILT TO SHRED.
          </h1>
        </motion.div>

        {/* z-15: Mid-Scroll 7-Ply Canadian Maple Spec Overlay (35%–70%) */}
        <motion.div
          style={{ opacity: specOpacity, y: specY }}
          className="absolute inset-x-0 top-[12vh] sm:top-[13vh] z-15 max-w-[1200px] mx-auto px-5 sm:px-8 text-center pointer-events-none"
        >
          <p className="font-ui font-bold text-[11px] sm:text-xs tracking-[0.18em] uppercase text-[#E63B14] mb-2">
            WOODSHOP ARCHITECTURE // SINGLE-PRESS MOLD
          </p>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.88] uppercase text-[#0D0D0D] mb-5">
            7-PLY CANADIAN MAPLE.
          </h2>
          <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-4">
            <span className="bg-[#0D0D0D] text-white font-ui font-bold text-[10px] sm:text-xs tracking-[0.12em] uppercase px-3.5 py-2">
              8.0" – 8.5" WIDTHS
            </span>
            <span className="bg-[#E5E5E2]/90 border border-[#0D0D0D]/25 text-[#0D0D0D] font-ui font-bold text-[10px] sm:text-xs tracking-[0.12em] uppercase px-3.5 py-2">
              DEEP CONCAVE
            </span>
            <span className="bg-[#E63B14] text-white font-ui font-bold text-[10px] sm:text-xs tracking-[0.12em] uppercase px-3.5 py-2">
              COLD-PRESSED EPOXY
            </span>
          </div>
        </motion.div>

        {/* Main Center-to-Bottom Stage: Houses the Lineup Header, Pedestal Cards, and the 5 Scrolling Decks */}
        <div
          id="decks"
          className="relative flex-1 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col justify-end pb-5 sm:pb-7"
        >
          {/* Phase 3 Header + Filter Bar (70%–100%) */}
          <motion.div
            style={{ opacity: lineupHeaderOpacity, y: lineupHeaderY }}
            className={`relative z-20 flex flex-col md:flex-row md:items-end justify-between gap-3 mb-4 sm:mb-5 ${
              isLanded ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <div>
              <p className="font-ui font-bold text-[10px] sm:text-xs tracking-[0.14em] uppercase text-[#E63B14] mb-1">
                01 // 2026 PRESSING — 5 SIGNATURE GRAPHICS
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[62px] leading-[0.86] tracking-tight uppercase text-[#0D0D0D]">
                THE LINEUP.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {SIZE_FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`cursor-pointer font-ui font-bold text-[10px] sm:text-xs tracking-[0.08em] uppercase px-3 sm:px-3.5 py-2 border transition-colors ${
                      active
                        ? 'bg-[#0D0D0D] text-white border-[#0D0D0D]'
                        : 'bg-[#E5E5E2]/80 text-[#0D0D0D] border-[#0D0D0D]/25 hover:border-[#0D0D0D]'
                    }`}
                  >
                    {filter === 'ALL' ? 'ALL (5)' : filter}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Pedestal Grid + Aligned 5 Scrolling Decks Overlay */}
          <div className="relative w-full">
            {/* Desktop/Tablet (md+): Full 5 Pedestal Cards */}
            <motion.div
              style={{ opacity: pedestalsOpacity, y: pedestalsY }}
              className={`hidden md:grid grid-cols-5 gap-3 lg:gap-4 xl:gap-5 ${
                isLanded ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              {SIGNATURE_DECKS.map((deck) => {
                const isDimmed =
                  activeFilter !== 'ALL' && deck.defaultSize !== activeFilter;
                return (
                  <PedestalSlot
                    key={deck.id}
                    deck={deck}
                    isHovered={hoveredDeckId === deck.id}
                    isDimmed={isDimmed}
                    onSelectDeck={onSelectDeck}
                    onQuickAdd={onQuickAdd}
                  />
                );
              })}
            </motion.div>

            {/* Mobile (< md): 5 Mini Pedestal Pads */}
            <motion.div
              style={{ opacity: pedestalsOpacity, y: pedestalsY }}
              className={`grid md:hidden grid-cols-5 gap-2 mb-3 ${
                isLanded ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              {SIGNATURE_DECKS.map((deck, idx) => {
                const active = mobileDeckIdx === idx;
                return (
                  <button
                    key={deck.id}
                    type="button"
                    onClick={() => setMobileDeckIdx(idx)}
                    className={`cursor-pointer h-[160px] concrete-studio-bg border transition-colors flex flex-col justify-between p-1.5 ${
                      active ? 'border-[#E63B14] border-2' : 'border-[#0D0D0D]/20'
                    }`}
                  >
                    <span className="font-ui font-bold text-[8px] uppercase text-[#0D0D0D]/70 self-end">
                      {deck.defaultSize}
                    </span>
                    <span className="font-ui font-bold text-[8px] uppercase text-[#0D0D0D] truncate w-full text-center">
                      ${deck.price}
                    </span>
                  </button>
                );
              })}
            </motion.div>

            {/* Mobile Active Deck Action Bar */}
            <motion.div
              style={{ opacity: pedestalsOpacity, y: pedestalsY }}
              className={`md:hidden bg-[#E5E5E2] border border-[#0D0D0D] p-3.5 ${
                isLanded ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <div className="flex items-baseline justify-between mb-2">
                <div>
                  <span className="font-ui font-bold text-[10px] uppercase tracking-[0.1em] text-[#E63B14]">
                    {mobileActiveDeck.proRider} • {mobileActiveDeck.defaultSize}
                  </span>
                  <h3 className="font-display text-2xl uppercase text-[#0D0D0D] leading-none">
                    {mobileActiveDeck.name}
                  </h3>
                </div>
                <span className="font-ui font-bold text-base text-[#0D0D0D]">
                  ${mobileActiveDeck.price}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onSelectDeck(mobileActiveDeck)}
                  className="cursor-pointer font-ui font-bold text-[11px] uppercase py-2.5 border border-[#0D0D0D] text-[#0D0D0D]"
                >
                  CONFIGURE
                </button>
                <button
                  type="button"
                  onClick={() => onQuickAdd(mobileActiveDeck)}
                  className="cursor-pointer font-ui font-bold text-[11px] uppercase py-2.5 bg-[#E63B14] text-white"
                >
                  ADD TO BAG
                </button>
              </div>
            </motion.div>

            {/* THE 5 SCROLLING DECKS:
                Positioned directly over the Pedestal Concrete Stage row!
                On md+, top-[34px] aligns below the Top Meta Strip (~34px) and spans the Pedestal Stage height.
                At scroll = 0.84..1.00, each deck lands dead-center in its pedestal slot. */}
            <div className="pointer-events-none absolute inset-x-0 top-[14px] h-[132px] md:top-[36px] md:h-[220px] sm:md:h-[245px] xl:h-[280px] grid grid-cols-5 gap-2 md:gap-3 lg:gap-4 xl:gap-5 px-0">
              {SIGNATURE_DECKS.map((deck, idx) => {
                const isDimmed =
                  isLanded &&
                  activeFilter !== 'ALL' &&
                  deck.defaultSize !== activeFilter;
                return (
                  <ScrollingDeckItem
                    key={deck.id}
                    deck={deck}
                    config={DECK_CHOREOGRAPHY[idx]}
                    smoothProgress={smoothProgress}
                    smoothMouseX={smoothMouseX}
                    smoothMouseY={smoothMouseY}
                    isDimmed={isDimmed}
                    isLanded={isLanded}
                    isMobileSelected={mobileDeckIdx === idx}
                    onSelectDeck={(d) => handleDeckClick(d, idx)}
                    onHoverChange={setHoveredDeckId}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* z-30: Hero Bottom-Left CTA (fades out as user scrolls into Mid-Scroll) */}
        <motion.div
          style={{ opacity: heroCtaOpacity, y: heroCtaY }}
          className={`absolute inset-x-0 bottom-0 z-30 w-full px-5 sm:px-8 lg:px-12 pb-6 sm:pb-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pointer-events-none`}
        >
          <div
            className={`flex flex-col items-start gap-2.5 ${
              isLanded ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
          >
            <span className="font-ui font-bold text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[#0D0D0D]/80 bg-[#E5E5E2]/70 px-2 py-0.5 sm:bg-transparent sm:px-0">
              7-PLY CANADIAN MAPLE DECKS
            </span>
            <button
              type="button"
              onClick={() => scrollToStageFraction(1)}
              className="cursor-pointer bg-[#E63B14] hover:bg-[#cc310e] active:scale-[0.99] text-white font-ui font-bold text-sm sm:text-base tracking-[0.06em] uppercase px-7 sm:px-9 py-4 rounded-none transition-all shadow-[0_10px_24px_rgba(230,59,20,0.28)]"
            >
              SHOP DECKS →
            </button>
          </div>

          <div className="hidden md:flex items-center gap-6 font-ui font-bold text-xs tracking-[0.1em] uppercase text-[#0D0D0D]/70">
            <span>5 SIGNATURE PRESSINGS</span>
            <span>•</span>
            <span>SCROLL TO LAND IN LINEUP ↓</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { useRef } from 'react';
import {
  MotionValue,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { DeckProduct, SIGNATURE_DECKS } from '../data/products';

interface HeroSectionProps {
  bagCount: number;
  onOpenBag: () => void;
  onShopDecks: () => void;
  onSelectDeck: (deck: DeckProduct) => void;
}

interface DeckChoreography {
  xRange: [string, string];
  yRange: [string, string];
  rotateRange: [number, number];
  scaleRange: [number, number];
  mouseDepth: number;
  zIndex: number;
  enterDelay: number;
}

const DECK_CHOREOGRAPHY: DeckChoreography[] = [
  {
    // 0: Lightning Skull (outer left)
    xRange: ['-148%', '-215%'],
    yRange: ['8%', '-16%'],
    rotateRange: [-11, -20],
    scaleRange: [0.94, 0.98],
    mouseDepth: 0.55,
    zIndex: 21,
    enterDelay: 0.18,
  },
  {
    // 1: Barbed Green (inner left)
    xRange: ['-74%', '-112%'],
    yRange: ['3%', '-26%'],
    rotateRange: [-5.5, -10.5],
    scaleRange: [0.99, 1.04],
    mouseDepth: 0.85,
    zIndex: 23,
    enterDelay: 0.09,
  },
  {
    // 2: Eagle Kite (center flagship)
    xRange: ['0%', '0%'],
    yRange: ['0%', '-36%'],
    rotateRange: [0, 0],
    scaleRange: [1.06, 1.15],
    mouseDepth: 1.25,
    zIndex: 25,
    enterDelay: 0,
  },
  {
    // 3: Tag Gold (inner right)
    xRange: ['74%', '112%'],
    yRange: ['3%', '-23%'],
    rotateRange: [5.5, 10.5],
    scaleRange: [0.99, 1.04],
    mouseDepth: 0.85,
    zIndex: 22,
    enterDelay: 0.09,
  },
  {
    // 4: Punk Checker (outer right)
    xRange: ['148%', '215%'],
    yRange: ['8%', '-14%'],
    rotateRange: [11, 20],
    scaleRange: [0.94, 0.98],
    mouseDepth: 0.55,
    zIndex: 21,
    enterDelay: 0.18,
  },
];

interface HeroDeckLayerProps {
  deck: DeckProduct;
  config: DeckChoreography;
  scrollYProgress: MotionValue<number>;
  smoothMouseX: MotionValue<number>;
  smoothMouseY: MotionValue<number>;
  onSelect: (deck: DeckProduct) => void;
}

function HeroDeckLayer({
  deck,
  config,
  scrollYProgress,
  smoothMouseX,
  smoothMouseY,
  onSelect,
}: HeroDeckLayerProps) {
  const scrollX = useTransform(scrollYProgress, [0, 1], config.xRange);
  const scrollY = useTransform(scrollYProgress, [0, 1], config.yRange);
  const scrollRotate = useTransform(scrollYProgress, [0, 1], config.rotateRange);
  const scrollScale = useTransform(scrollYProgress, [0, 1], config.scaleRange);

  const mouseX = useTransform(smoothMouseX, (v) => v * config.mouseDepth);
  const mouseY = useTransform(smoothMouseY, (v) => v * config.mouseDepth);

  return (
    <motion.div
      style={{
        x: scrollX,
        y: scrollY,
        rotate: scrollRotate,
        scale: scrollScale,
        zIndex: config.zIndex,
      }}
      className="absolute bottom-0 h-full flex items-end justify-center pointer-events-none"
    >
      <motion.button
        type="button"
        onClick={() => onSelect(deck)}
        aria-label={`Configure ${deck.name} deck`}
        initial={{ opacity: 0, y: 70, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          type: 'spring',
          stiffness: 220,
          damping: 24,
          delay: config.enterDelay,
        }}
        whileHover={{ y: -16, scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        style={{ x: mouseX, y: mouseY }}
        className="group relative h-full cursor-pointer pointer-events-auto focus:outline-none"
      >
        <img
          src={deck.image}
          alt={`${deck.name} 7-ply maple skateboard deck`}
          className="h-full w-auto max-w-none object-contain drop-shadow-[0_22px_26px_rgba(0,0,0,0.24)] transition-[filter] duration-300 group-hover:drop-shadow-[0_28px_32px_rgba(0,0,0,0.34)]"
          draggable={false}
        />
        <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#0D0D0D] text-white font-ui font-bold text-[10px] tracking-[0.1em] uppercase px-2.5 py-1 shadow-md">
          {deck.name} // ${deck.price}
        </span>
      </motion.button>
    </motion.div>
  );
}

export function HeroSection({
  bagCount,
  onOpenBag,
  onShopDecks,
  onSelectDeck,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Scroll parallax: headline recedes slightly while the 5 independent decks fan & rise
  const headlineY = useTransform(scrollYProgress, [0, 1], ['0%', '26%']);
  const headlineScale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  // Subtle 60fps mouse parallax shared across the 5 depth layers
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * -26);
    mouseY.set(ny * -14);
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

      {/* Center Stage: z-10 Live HTML Display Typography + z-20 5 Independent Animated Deck Layers */}
      <div className="relative flex-1 flex flex-col items-center justify-center w-full pt-4 pb-10 sm:pb-6">
        {/* z-10: Massive condensed jet-black 'BUILT TO SHRED.' spanning 94vw edge-to-edge */}
        <motion.div
          style={{ y: headlineY, scale: headlineScale, opacity: headlineOpacity }}
          className="relative z-10 w-[94vw] mx-auto text-center pointer-events-none -mt-[16vh] sm:-mt-[20vh] md:-mt-[24vh]"
        >
          <h1 className="font-display text-[#0D0D0D] uppercase leading-[0.86] tracking-[-0.015em] text-[15.2vw] sm:text-[15.4vw] md:text-[15.6vw] whitespace-nowrap">
            BUILT TO SHRED.
          </h1>
        </motion.div>

        {/* z-20: 5 Independent Animated Deck Layers overlapping the lower half of the z-10 typography */}
        <div className="relative z-20 w-full h-[35vh] sm:h-[44vh] md:h-[50vh] lg:h-[54vh] -mt-[5.5vw] sm:-mt-[7vw] md:-mt-[7.8vw] flex items-end justify-center pointer-events-none">
          {SIGNATURE_DECKS.map((deck, idx) => (
            <HeroDeckLayer
              key={deck.id}
              deck={deck}
              config={DECK_CHOREOGRAPHY[idx]}
              scrollYProgress={scrollYProgress}
              smoothMouseX={smoothX}
              smoothMouseY={smoothY}
              onSelect={onSelectDeck}
            />
          ))}
        </div>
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

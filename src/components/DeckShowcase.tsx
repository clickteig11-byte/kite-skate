import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { DeckProduct, SIGNATURE_DECKS } from '../data/products';

interface DeckShowcaseProps {
  onSelectDeck: (deck: DeckProduct) => void;
  onQuickAdd: (deck: DeckProduct) => void;
}

const SIZE_FILTERS = ['ALL', '8.0"', '8.125"', '8.25"', '8.5"'] as const;

export function DeckShowcase({ onSelectDeck, onQuickAdd }: DeckShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<(typeof SIZE_FILTERS)[number]>('ALL');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const stripX = useTransform(scrollYProgress, [0, 1], ['2%', '-2%']);

  const filteredDecks =
    activeFilter === 'ALL'
      ? SIGNATURE_DECKS
      : SIGNATURE_DECKS.filter((d) => d.defaultSize === activeFilter);

  return (
    <section
      id="decks"
      ref={sectionRef}
      className="relative w-full bg-[#DFDFDC] border-t border-[#0D0D0D]/15 py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="font-ui font-bold text-xs tracking-[0.14em] uppercase text-[#E63B14] mb-2">
              01 // 2026 PRESSING — 5 SIGNATURE GRAPHICS
            </p>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-[84px] leading-[0.88] tracking-tight uppercase text-[#0D0D0D]">
              THE LINEUP.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {SIZE_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`cursor-pointer font-ui font-bold text-xs tracking-[0.08em] uppercase px-4 py-2.5 border transition-colors ${
                    active
                      ? 'bg-[#0D0D0D] text-white border-[#0D0D0D]'
                      : 'bg-transparent text-[#0D0D0D] border-[#0D0D0D]/25 hover:border-[#0D0D0D]'
                  }`}
                >
                  {filter === 'ALL' ? 'ALL DECKS (5)' : filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scroll-driven Deck Grid */}
        <motion.div
          style={{ x: stripX }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6"
        >
          {filteredDecks.map((deck, index) => (
            <motion.article
              key={deck.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="group relative flex flex-col bg-[#E5E5E2] border border-[#0D0D0D]/12 hover:border-[#0D0D0D] transition-colors"
            >
              {/* Top Meta Strip */}
              <div className="flex items-center justify-between px-4 pt-4 pb-2 border-b border-[#0D0D0D]/10">
                <span className="font-ui font-bold text-[11px] tracking-[0.1em] uppercase text-[#0D0D0D]/60">
                  {deck.proRider}
                </span>
                <span className="font-ui font-bold text-[11px] tracking-[0.08em] uppercase px-2 py-0.5 bg-[#0D0D0D] text-white">
                  {deck.defaultSize}
                </span>
              </div>

              {/* Deck Image Stage */}
              <button
                type="button"
                onClick={() => onSelectDeck(deck)}
                className="cursor-pointer relative h-[340px] sm:h-[360px] w-full flex items-center justify-center p-5 overflow-hidden concrete-studio-bg"
              >
                <div
                  className="absolute inset-x-8 bottom-4 h-4 rounded-full blur-md opacity-25 transition-opacity group-hover:opacity-40"
                  style={{ backgroundColor: '#0D0D0D' }}
                />
                <img
                  src={deck.image}
                  alt={`${deck.name} ${deck.defaultSize} skateboard deck`}
                  className="relative z-10 max-h-full w-auto object-contain transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-[1.04]"
                />
                <span className="absolute bottom-3 right-3 z-20 font-ui font-bold text-[10px] tracking-[0.12em] uppercase bg-white/90 text-[#0D0D0D] px-2.5 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  QUICK VIEW +
                </span>
              </button>

              {/* Details & Actions */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-4 bg-[#E5E5E2]">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl tracking-tight uppercase text-[#0D0D0D]">
                      {deck.name}
                    </h3>
                    <span className="font-ui font-bold text-base text-[#0D0D0D]">
                      ${deck.price}
                    </span>
                  </div>
                  <p className="font-ui text-xs uppercase tracking-[0.06em] text-[#0D0D0D]/65 mt-1">
                    {deck.concave} Concave • {deck.wheelbase} WB
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectDeck(deck)}
                    className="cursor-pointer font-ui font-bold text-[11px] tracking-[0.08em] uppercase py-3 border border-[#0D0D0D] text-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white transition-colors"
                  >
                    CONFIGURE
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(deck)}
                    className="cursor-pointer font-ui font-bold text-[11px] tracking-[0.08em] uppercase py-3 bg-[#E63B14] hover:bg-[#cc310e] text-white transition-colors"
                  >
                    ADD TO BAG
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

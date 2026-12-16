import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { DeckProduct, GRIP_OPTIONS, GripOption } from '../data/products';

interface DeckQuickViewModalProps {
  deck: DeckProduct | null;
  onClose: () => void;
  onAddToBag: (config: {
    deck: DeckProduct;
    size: string;
    grip: GripOption;
    isComplete: boolean;
    unitPrice: number;
  }) => void;
}

export function DeckQuickViewModal({ deck, onClose, onAddToBag }: DeckQuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState('8.25"');
  const [selectedGrip, setSelectedGrip] = useState<GripOption>(GRIP_OPTIONS[1]);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (deck) {
      setSelectedSize(deck.defaultSize);
      setSelectedGrip(GRIP_OPTIONS[1]);
      setIsComplete(false);
    }
  }, [deck]);

  const totalPrice = deck
    ? deck.price + selectedGrip.priceDelta + (isComplete ? 85 : 0)
    : 0;

  return (
    <AnimatePresence>
      {deck && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-3 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30, mass: 0.8 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#DFDFDC] border-2 border-[#0D0D0D] grid grid-cols-1 md:grid-cols-12"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="cursor-pointer absolute top-4 right-4 z-20 w-10 h-10 bg-[#0D0D0D] text-white flex items-center justify-center hover:bg-[#E63B14] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Deck Visual */}
            <div className="md:col-span-5 concrete-studio-bg p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[#0D0D0D]/15 min-h-[300px]">
              <motion.img
                key={selectedSize + selectedGrip.id + String(isComplete)}
                initial={{ rotate: -3, scale: 0.96 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                src={deck.image}
                alt={deck.name}
                className="max-h-[380px] w-auto object-contain drop-shadow-[0_20px_25px_rgba(0,0,0,0.22)]"
              />
              <div className="mt-4 flex items-center gap-3 font-ui text-[11px] font-bold tracking-[0.1em] uppercase text-[#0D0D0D]/70">
                <span>{deck.length} LENGTH</span>
                <span>•</span>
                <span>{deck.wheelbase} WB</span>
                <span>•</span>
                <span>{deck.concave}</span>
              </div>
            </div>

            {/* Right Configurator */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="font-ui font-bold text-[11px] tracking-[0.14em] uppercase text-[#E63B14] mb-1">
                  {deck.tagline} // PRO: {deck.proRider}
                </p>
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <h3 className="font-display text-4xl sm:text-5xl uppercase text-[#0D0D0D]">
                    {deck.name}
                  </h3>
                  <span className="font-display text-3xl text-[#0D0D0D]">
                    ${totalPrice}
                  </span>
                </div>
                <p className="font-ui text-sm text-[#0D0D0D]/80 leading-relaxed mb-6">
                  {deck.description}
                </p>

                {/* Size Selector */}
                <div className="mb-5">
                  <label className="block font-ui font-bold text-xs tracking-[0.1em] uppercase text-[#0D0D0D] mb-2">
                    1. SELECT DECK WIDTH
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {deck.availableSizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`cursor-pointer py-2.5 font-ui font-bold text-xs tracking-[0.06em] uppercase border transition-colors ${
                            active
                              ? 'bg-[#0D0D0D] text-white border-[#0D0D0D]'
                              : 'bg-[#E5E5E2] text-[#0D0D0D] border-[#0D0D0D]/25 hover:border-[#0D0D0D]'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Grip Tape Selector */}
                <div className="mb-5">
                  <label className="block font-ui font-bold text-xs tracking-[0.1em] uppercase text-[#0D0D0D] mb-2">
                    2. SELECT GRIP TAPE
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {GRIP_OPTIONS.map((grip) => {
                      const active = selectedGrip.id === grip.id;
                      return (
                        <button
                          key={grip.id}
                          type="button"
                          onClick={() => setSelectedGrip(grip)}
                          className={`cursor-pointer flex items-center justify-between px-3 py-2.5 border text-left transition-colors ${
                            active
                              ? 'bg-[#0D0D0D] text-white border-[#0D0D0D]'
                              : 'bg-[#E5E5E2] text-[#0D0D0D] border-[#0D0D0D]/25 hover:border-[#0D0D0D]'
                          }`}
                        >
                          <span className="flex items-center gap-2 font-ui font-bold text-[11px] tracking-[0.05em] uppercase">
                            <span
                              className="w-3.5 h-3.5 border border-black/30 shrink-0"
                              style={{ backgroundColor: grip.swatch }}
                            />
                            {grip.label}
                          </span>
                          {active && <Check className="w-3.5 h-3.5 text-[#E63B14] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Complete Setup Toggle */}
                <div>
                  <label className="block font-ui font-bold text-xs tracking-[0.1em] uppercase text-[#0D0D0D] mb-2">
                    3. BUILD TYPE
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setIsComplete(false)}
                      className={`cursor-pointer py-2.5 px-3 font-ui font-bold text-[11px] tracking-[0.06em] uppercase border transition-colors ${
                        !isComplete
                          ? 'bg-[#0D0D0D] text-white border-[#0D0D0D]'
                          : 'bg-[#E5E5E2] text-[#0D0D0D] border-[#0D0D0D]/25'
                      }`}
                    >
                      DECK ONLY (${deck.price + selectedGrip.priceDelta})
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsComplete(true)}
                      className={`cursor-pointer py-2.5 px-3 font-ui font-bold text-[11px] tracking-[0.06em] uppercase border transition-colors ${
                        isComplete
                          ? 'bg-[#0D0D0D] text-white border-[#0D0D0D]'
                          : 'bg-[#E5E5E2] text-[#0D0D0D] border-[#0D0D0D]/25'
                      }`}
                    >
                      PRO COMPLETE (+$85)
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onAddToBag({
                    deck,
                    size: selectedSize,
                    grip: selectedGrip,
                    isComplete,
                    unitPrice: totalPrice,
                  })
                }
                className="cursor-pointer w-full py-4 bg-[#E63B14] hover:bg-[#cc310e] text-white font-ui font-bold text-sm tracking-[0.1em] uppercase transition-colors"
              >
                ADD TO BAG — ${totalPrice} →
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

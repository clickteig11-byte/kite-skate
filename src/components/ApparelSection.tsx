import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { APPAREL_ITEMS, ApparelProduct } from '../data/products';

interface ApparelSectionProps {
  onAddApparel: (item: ApparelProduct, size: string) => void;
}

interface ApparelTiltCardProps {
  item: ApparelProduct;
  index: number;
  selectedSize: string;
  onSelectSize: (size: string) => void;
  onAdd: () => void;
}

function ApparelTiltCard({
  item,
  index,
  selectedSize,
  onSelectSize,
  onAdd,
}: ApparelTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 240,
    damping: 22,
  });
  const imgX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 240,
    damping: 22,
  });
  const imgY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-8, 8]), {
    stiffness: 240,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      className="group flex flex-col justify-between bg-[#E5E5E2] border border-[#0D0D0D]/15 p-6 hover:border-[#0D0D0D] transition-colors will-change-transform"
    >
      <div>
        <div className="flex items-center justify-between mb-6">
          <span className="font-ui font-bold text-[11px] tracking-[0.1em] uppercase text-[#0D0D0D]/60">
            {item.category}
          </span>
          <span
            className="font-ui font-bold text-[10px] tracking-[0.1em] uppercase px-2.5 py-1 text-white"
            style={{ backgroundColor: item.accent }}
          >
            {item.badge}
          </span>
        </div>

        {/* Real Transparent PNG Product Stage */}
        <div className="relative h-56 concrete-studio-bg border border-[#0D0D0D]/10 flex items-center justify-center mb-6 px-4 overflow-hidden">
          {item.secondaryImage ? (
            <motion.div
              style={{ x: imgX, y: imgY }}
              className="relative w-full h-full flex items-center justify-center"
            >
              <img
                src={item.image}
                alt={item.name}
                className="relative z-10 h-48 w-auto object-contain -rotate-12 -translate-x-5 drop-shadow-[0_14px_18px_rgba(0,0,0,0.22)] transition-transform duration-300 group-hover:scale-105"
                draggable={false}
              />
              <img
                src={item.secondaryImage}
                alt={`${item.name} hardware`}
                className="relative z-20 h-32 w-auto object-contain translate-x-6 translate-y-4 drop-shadow-[0_14px_18px_rgba(0,0,0,0.24)] transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-8"
                draggable={false}
              />
            </motion.div>
          ) : (
            <motion.img
              style={{ x: imgX, y: imgY }}
              src={item.image}
              alt={item.name}
              className="max-h-44 w-auto object-contain drop-shadow-[0_16px_20px_rgba(0,0,0,0.2)] transition-transform duration-300 ease-out group-hover:scale-105"
              draggable={false}
            />
          )}
        </div>

        <div className="flex items-baseline justify-between gap-2 mb-2">
          <h3 className="font-display text-3xl uppercase text-[#0D0D0D]">
            {item.name}
          </h3>
          <span className="font-ui font-bold text-lg text-[#0D0D0D]">
            ${item.price}
          </span>
        </div>

        <p className="font-ui text-sm text-[#0D0D0D]/75 leading-relaxed mb-6">
          {item.description}
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          {item.sizes.map((size) => {
            const active = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => onSelectSize(size)}
                className={`cursor-pointer flex-1 py-2 font-ui font-bold text-xs tracking-[0.06em] uppercase border transition-colors ${
                  active
                    ? 'bg-[#0D0D0D] text-white border-[#0D0D0D]'
                    : 'bg-transparent text-[#0D0D0D] border-[#0D0D0D]/25 hover:border-[#0D0D0D]'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onAdd}
          className="cursor-pointer w-full py-3.5 bg-[#E63B14] hover:bg-[#cc310e] text-white font-ui font-bold text-xs tracking-[0.1em] uppercase transition-colors"
        >
          ADD {selectedSize} TO BAG — ${item.price}
        </button>
      </div>
    </motion.div>
  );
}

export function ApparelSection({ onAddApparel }: ApparelSectionProps) {
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({
    'kite-5panel-cap': 'OSFA',
    'wheels-trucks-kit': '144MM / 53MM',
    'eagle-pro-complete': '8.5"',
  });

  return (
    <section
      id="apparel"
      className="w-full bg-[#DFDFDC] border-t border-[#0D0D0D]/15 py-20 sm:py-24 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-ui font-bold text-xs tracking-[0.14em] uppercase text-[#E63B14] mb-2">
              03 // HARDWARE & HEADWEAR
            </p>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.88] uppercase text-[#0D0D0D]">
              BUILT FOR CONCRETE.
            </h2>
          </div>
          <p className="font-ui text-xs sm:text-sm uppercase tracking-[0.08em] text-[#0D0D0D]/70 max-w-sm">
            12oz canvas 5-panel headwear, hollow-kingpin trucks & 99A street urethane.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {APPAREL_ITEMS.map((item, idx) => {
            const currentSize = selectedSizes[item.id] ?? item.sizes[0];
            return (
              <ApparelTiltCard
                key={item.id}
                item={item}
                index={idx}
                selectedSize={currentSize}
                onSelectSize={(size) =>
                  setSelectedSizes((prev) => ({ ...prev, [item.id]: size }))
                }
                onAdd={() => onAddApparel(item, currentSize)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

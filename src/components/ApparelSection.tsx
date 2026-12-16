import { useState } from 'react';
import { APPAREL_ITEMS, ApparelProduct } from '../data/products';

interface ApparelSectionProps {
  onAddApparel: (item: ApparelProduct, size: string) => void;
}

export function ApparelSection({ onAddApparel }: ApparelSectionProps) {
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({
    'heavy-boxy-tee': 'L',
    'shop-work-jacket': 'L',
    'kite-urethane-wheels': '53MM',
  });

  return (
    <section
      id="apparel"
      className="w-full bg-[#DFDFDC] border-t border-[#0D0D0D]/15 py-20 sm:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-ui font-bold text-xs tracking-[0.14em] uppercase text-[#E63B14] mb-2">
              03 // SOFT GOODS & URETHANE
            </p>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.88] uppercase text-[#0D0D0D]">
              BUILT FOR CONCRETE.
            </h2>
          </div>
          <p className="font-ui text-xs sm:text-sm uppercase tracking-[0.08em] text-[#0D0D0D]/70 max-w-sm">
            Heavyweight shop uniforms & 99A street urethane poured in small batches.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {APPAREL_ITEMS.map((item) => {
            const currentSize = selectedSizes[item.id] ?? item.sizes[0];
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between bg-[#E5E5E2] border border-[#0D0D0D]/15 p-6 hover:border-[#0D0D0D] transition-colors"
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

                  {/* Graphic Minimalist Product Emblem */}
                  <div className="h-36 concrete-studio-bg border border-[#0D0D0D]/10 flex items-center justify-center mb-6 px-4">
                    <span className="font-display text-4xl sm:text-5xl tracking-tight uppercase text-[#0D0D0D]/90 text-center">
                      {item.id === 'kite-urethane-wheels' ? '99A // 53MM' : 'KITE SKATE'}
                    </span>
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
                      const active = currentSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() =>
                            setSelectedSizes((prev) => ({ ...prev, [item.id]: size }))
                          }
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
                    onClick={() => onAddApparel(item, currentSize)}
                    className="cursor-pointer w-full py-3.5 bg-[#E63B14] hover:bg-[#cc310e] text-white font-ui font-bold text-xs tracking-[0.1em] uppercase transition-colors"
                  >
                    ADD {currentSize} TO BAG — ${item.price}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem } from '../data/products';

interface BagDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (uid: string, delta: number) => void;
  onRemove: (uid: string) => void;
  onClearBag: () => void;
}

const FREE_SHIPPING_THRESHOLD = 120;

export function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearBag,
}: BagDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClearBag();
      setCheckedOut(false);
      onClose();
    }, 2200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#DFDFDC] border-l-2 border-[#0D0D0D] flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#0D0D0D]/15">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-[#0D0D0D]" />
                  <h2 className="font-display text-3xl uppercase text-[#0D0D0D]">
                    YOUR BAG ({items.reduce((s, i) => s + i.quantity, 0)})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close bag"
                  className="cursor-pointer w-9 h-9 bg-[#0D0D0D] text-white flex items-center justify-center hover:bg-[#E63B14] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Free Shipping Progress */}
              <div>
                <p className="font-ui font-bold text-[11px] tracking-[0.08em] uppercase text-[#0D0D0D]/80 mb-1.5">
                  {remaining === 0
                    ? 'FREE PRIORITY SKATE SHIPPING UNLOCKED'
                    : `ADD $${remaining} MORE FOR FREE SHIPPING`}
                </p>
                <div className="w-full h-2 bg-[#0D0D0D]/12 overflow-hidden">
                  <div
                    className="h-full bg-[#E63B14] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {checkedOut ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 bg-[#E63B14] text-white flex items-center justify-center font-display text-3xl mb-4">
                    ✓
                  </div>
                  <h3 className="font-display text-4xl uppercase text-[#0D0D0D] mb-2">
                    ORDER CONFIRMED.
                  </h3>
                  <p className="font-ui text-sm text-[#0D0D0D]/75">
                    Packing your 7-ply maple at our LA woodshop now.
                  </p>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p className="font-display text-3xl uppercase text-[#0D0D0D]/50 mb-2">
                    BAG IS EMPTY
                  </p>
                  <p className="font-ui text-xs uppercase tracking-[0.08em] text-[#0D0D0D]/60">
                    Pick a 7-ply signature deck to get rolling.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.uid}
                    className="flex gap-4 bg-[#E5E5E2] border border-[#0D0D0D]/15 p-3.5"
                  >
                    <div className="w-16 h-24 concrete-studio-bg border border-[#0D0D0D]/10 flex items-center justify-center shrink-0 p-1">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="max-h-full w-auto object-contain"
                        />
                      ) : (
                        <span className="font-display text-xs uppercase text-center text-[#0D0D0D]">
                          KITE
                        </span>
                      )}
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-display text-xl uppercase text-[#0D0D0D] leading-none">
                            {item.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() => onRemove(item.uid)}
                            aria-label="Remove item"
                            className="cursor-pointer text-[#0D0D0D]/45 hover:text-[#E63B14] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="font-ui text-[11px] uppercase tracking-[0.06em] text-[#0D0D0D]/70 mt-1">
                          SIZE: {item.size}
                          {item.grip ? ` • ${item.grip}` : ''}
                          {item.isComplete ? ' • PRO COMPLETE' : ''}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-[#0D0D0D]/25 bg-[#DFDFDC]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.uid, -1)}
                            className="cursor-pointer p-1.5 hover:bg-[#0D0D0D] hover:text-white transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 font-ui font-bold text-xs">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.uid, 1)}
                            className="cursor-pointer p-1.5 hover:bg-[#0D0D0D] hover:text-white transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-ui font-bold text-sm text-[#0D0D0D]">
                          ${item.unitPrice * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && !checkedOut && (
              <div className="p-6 border-t border-[#0D0D0D]/15 bg-[#E5E5E2] space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-ui font-bold text-xs tracking-[0.1em] uppercase text-[#0D0D0D]/70">
                    SUBTOTAL
                  </span>
                  <span className="font-display text-3xl text-[#0D0D0D]">
                    ${subtotal}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="cursor-pointer w-full py-4 bg-[#E63B14] hover:bg-[#cc310e] text-white font-ui font-bold text-sm tracking-[0.1em] uppercase transition-colors"
                >
                  CHECKOUT NOW — ${subtotal} →
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

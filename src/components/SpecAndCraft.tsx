import { useState } from 'react';
import { Layers, Ruler, ShieldCheck } from 'lucide-react';

interface SizeSpec {
  width: string;
  truck: string;
  terrain: string;
  streetPct: number;
  transitionPct: number;
  note: string;
}

const SIZE_SPECS: SizeSpec[] = [
  {
    width: '8.0"',
    truck: '139mm (8.0" Axle)',
    terrain: 'TECHNICAL STREET / FLIP TRICKS',
    streetPct: 85,
    transitionPct: 15,
    note: 'Fastest flip rotation and lightest foot feel for ledges, flatground, and technical lines.',
  },
  {
    width: '8.125"',
    truck: '139mm – 144mm',
    terrain: 'ALL-AROUND STREET',
    streetPct: 70,
    transitionPct: 30,
    note: 'The modern street sweet spot—quick flick without sacrificing landing platform.',
  },
  {
    width: '8.25"',
    truck: '144mm (8.25" Axle)',
    terrain: 'STAIRS / RAILS / PARK',
    streetPct: 55,
    transitionPct: 45,
    note: 'Our team favorite. Balanced stability for high-speed gaps, rails, and skatepark flow.',
  },
  {
    width: '8.5"',
    truck: '149mm (8.5" Axle)',
    terrain: 'BOWLS / TRANSITION / CRUISING',
    streetPct: 30,
    transitionPct: 70,
    note: 'Maximum foot real estate and locked-in wheelbite clearance for deep bowls and heavy street.',
  },
];

export function SpecAndCraft() {
  const [selectedIdx, setSelectedIdx] = useState(2); // 8.25" default
  const activeSpec = SIZE_SPECS[selectedIdx];

  return (
    <section className="w-full bg-[#CFCFCB] border-t border-[#0D0D0D]/15 py-20 sm:py-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7-ply Craft Breakdown */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="font-ui font-bold text-xs tracking-[0.14em] uppercase text-[#E63B14] mb-2">
                02 // WOODSHOP ARCHITECTURE
              </p>
              <h2 className="font-display text-5xl sm:text-6xl leading-[0.88] uppercase text-[#0D0D0D]">
                COLD-PRESSED. ZERO DELAM.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#DFDFDC] p-5 border border-[#0D0D0D]/15">
                <Layers className="w-5 h-5 text-[#E63B14] mb-3" />
                <h3 className="font-ui font-bold text-xs tracking-[0.08em] uppercase text-[#0D0D0D] mb-1.5">
                  7-PLY CANADIAN MAPLE
                </h3>
                <p className="font-ui text-xs leading-relaxed text-[#0D0D0D]/75">
                  Single-source Great Lakes hard rock maple pressed with high-tensile epoxy resin.
                </p>
              </div>

              <div className="bg-[#DFDFDC] p-5 border border-[#0D0D0D]/15">
                <Ruler className="w-5 h-5 text-[#E63B14] mb-3" />
                <h3 className="font-ui font-bold text-xs tracking-[0.08em] uppercase text-[#0D0D0D] mb-1.5">
                  SINGLE-PRESS MOLD
                </h3>
                <p className="font-ui text-xs leading-relaxed text-[#0D0D0D]/75">
                  Every deck is pressed individually—never stacked—guaranteeing identical concave.
                </p>
              </div>

              <div className="bg-[#DFDFDC] p-5 border border-[#0D0D0D]/15">
                <ShieldCheck className="w-5 h-5 text-[#E63B14] mb-3" />
                <h3 className="font-ui font-bold text-xs tracking-[0.08em] uppercase text-[#0D0D0D] mb-1.5">
                  FREE MOB GRIP
                </h3>
                <p className="font-ui text-xs leading-relaxed text-[#0D0D0D]/75">
                  Every deck ships with a sheet of perforated Black Mob Grip or optional die-cut Kite grip.
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Size & Truck Matcher */}
          <div className="lg:col-span-6 bg-[#0D0D0D] text-white p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-6">
              <span className="font-ui font-bold text-xs tracking-[0.12em] uppercase text-white/70">
                DECK WIDTH // TRUCK MATCHER
              </span>
              <span className="font-ui font-bold text-xs tracking-[0.1em] uppercase text-[#E63B14]">
                INTERACTIVE SPEC
              </span>
            </div>

            {/* Width Buttons */}
            <div className="grid grid-cols-4 gap-2 mb-6">
              {SIZE_SPECS.map((spec, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={spec.width}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`cursor-pointer font-display text-2xl sm:text-3xl py-3 transition-colors border ${
                      isSelected
                        ? 'bg-[#E63B14] border-[#E63B14] text-white'
                        : 'bg-white/5 border-white/15 text-white/80 hover:border-white/50'
                    }`}
                  >
                    {spec.width}
                  </button>
                );
              })}
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-ui uppercase tracking-[0.08em]">
                <span className="text-white/60">RECOMMENDED TRUCKS</span>
                <span className="font-bold text-white">{activeSpec.truck}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-ui uppercase tracking-[0.08em]">
                <span className="text-white/60">PRIMARY TERRAIN</span>
                <span className="font-bold text-[#E63B14]">{activeSpec.terrain}</span>
              </div>

              {/* Street vs Transition Balance Bar */}
              <div className="pt-2">
                <div className="flex justify-between text-[11px] font-ui font-bold uppercase tracking-[0.08em] text-white/70 mb-1.5">
                  <span>STREET ({activeSpec.streetPct}%)</span>
                  <span>TRANSITION ({activeSpec.transitionPct}%)</span>
                </div>
                <div className="w-full h-2.5 bg-white/15 flex overflow-hidden">
                  <div
                    className="h-full bg-[#E63B14] transition-all duration-300"
                    style={{ width: `${activeSpec.streetPct}%` }}
                  />
                </div>
              </div>

              <p className="font-ui text-sm text-white/80 leading-relaxed pt-2 border-t border-white/15">
                {activeSpec.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

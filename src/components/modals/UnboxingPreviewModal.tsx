import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, RotateCcw, Sparkles, ShieldCheck, Box, LockOpen } from 'lucide-react';
import { useMystixStore } from '../../store/useMystixStore';
import { NeonButton } from '../ui/MystixPrimitives';
import { ProductHardwareVisual } from '../ProductHardwareVisual';

const PREVIEW_STAGES = [
  { step: 1, label: 'Chamber Locked' },
  { step: 2, label: 'Approaching Chest' },
  { step: 3, label: 'Levitation Active' },
  { step: 4, label: 'Seals Illuminating' },
  { step: 5, label: 'Lid Unsealing' },
  { step: 6, label: 'Core Field Emerging' },
  { step: 7, label: 'Projecting Prize Pool' },
  { step: 8, label: 'Value Audit (>= ₹1,999)' },
  { step: 9, label: 'Preview Complete' },
];

export const UnboxingPreviewModal: React.FC = () => {
  const open = useMystixStore((s) => s.unboxingPreviewOpen);
  const setOpen = useMystixStore((s) => s.setUnboxingPreviewOpen);
  const reducedMotion = useMystixStore((s) => s.reducedMotion);
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    if (!open) {
      setStageIndex(0);
      return;
    }
    if (reducedMotion) {
      setStageIndex(8);
      return;
    }
    setStageIndex(0);
    const interval = setInterval(() => {
      setStageIndex((prev) => {
        if (prev >= 8) {
          clearInterval(interval);
          return 8;
        }
        return prev + 1;
      });
    }, 450);

    return () => clearInterval(interval);
  }, [open, reducedMotion]);

  const handleReplay = () => {
    setStageIndex(0);
    if (reducedMotion) {
      setStageIndex(8);
      return;
    }
    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      setStageIndex(current);
      if (current >= 8) clearInterval(timer);
    }, 420);
  };

  if (!open) return null;

  const isLidOpen = stageIndex >= 4;
  const showBeam = stageIndex >= 5;
  const showSilhouettes = stageIndex >= 6;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="unboxing-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-[#05020C]/75 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full max-w-[350px] sm:max-w-[410px] mystix-panel rounded-2xl border border-[#D58B50]/55 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_30px_rgba(19,207,255,0.28)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Minimal Top Header */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#D58B50]/25 bg-[#0C0D1D]">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#13CFFF]" />
            <span
              id="unboxing-preview-title"
              className="font-mono text-[10px] uppercase tracking-wider text-[#F7F8FC] font-bold"
            >
              UNBOXING PREVIEW (DEMO)
            </span>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close unboxing preview"
            className="p-1 rounded-lg text-[#A6AEC8] hover:text-white hover:bg-[#171628]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Compact Visual Chamber */}
        <div className="relative p-4 flex flex-col items-center justify-between bg-gradient-to-b from-[#0C0D1D] via-[#15112B] to-[#0C0D1D] overflow-hidden space-y-3">
          {/* Radial Light Beam */}
          <div
            className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
              showBeam ? 'opacity-100' : 'opacity-20'
            }`}
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(19, 207, 255, 0.22) 0%, rgba(189, 37, 255, 0.16) 40%, rgba(8, 10, 18, 0) 75%)',
            }}
          />

          {/* Compact Stage Progress Pill */}
          <div className="relative z-10 w-full flex items-center justify-between gap-2 pb-2 border-b border-[#37334C]/50">
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#13CFFF] truncate">
              <LockOpen className="w-3 h-3 shrink-0" />
              <span className="truncate">
                {stageIndex + 1}/9 • {PREVIEW_STAGES[stageIndex]?.label}
              </span>
            </div>
            <div className="flex items-center gap-0.5 shrink-0">
              {PREVIEW_STAGES.map((s, idx) => (
                <span
                  key={s.step}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    idx <= stageIndex ? 'w-2.5 bg-[#13CFFF]' : 'w-1 bg-[#252238]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Compact 4-Item Prize Pool Strip */}
          <div
            className={`relative z-10 grid grid-cols-4 gap-1.5 w-full transition-all duration-500 ${
              showSilhouettes
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-25 translate-y-2 scale-95'
            }`}
          >
            {[
              { type: 'controller' as const, cat: 'Gaming', range: '₹1.7k' },
              { type: 'smartwatch' as const, cat: 'Watch', range: '₹1.8k' },
              { type: 'earbuds' as const, cat: 'Audio', range: '₹1.5k' },
              { type: 'powerbank' as const, cat: '65W GaN', range: '₹1.5k' },
            ].map((item) => (
              <div
                key={item.cat}
                className="rounded-lg bg-[#0C0D1D]/90 border border-[#13CFFF]/35 p-1.5 text-center"
              >
                <div className="h-9 w-full">
                  <ProductHardwareVisual type={item.type} compact />
                </div>
                <div className="font-display text-[9px] font-bold text-[#F7F8FC] truncate">
                  {item.cat}
                </div>
                <div className="font-mono text-[8px] text-[#42E8AB]">{item.range}</div>
              </div>
            ))}
          </div>

          {/* Compact Chest Preview Thumbnail */}
          <div className="relative z-10 flex flex-col items-center">
            <div
              className={`relative w-36 sm:w-44 rounded-xl overflow-hidden border transition-all duration-500 ${
                isLidOpen
                  ? 'border-[#13CFFF] shadow-[0_0_20px_rgba(19,207,255,0.4)]'
                  : 'border-[#D58B50]'
              }`}
            >
              <img
                src="/assets/mystix/mystix-chest-reference.jpg"
                alt="MYSTIX Mystery Chest Preview"
                className={`w-full h-auto block transition-all duration-500 ${
                  isLidOpen ? 'scale-105 brightness-115' : 'brightness-100'
                }`}
              />
              <div className="absolute inset-x-0 bottom-1.5 flex justify-center">
                <span className="px-2 py-0.5 rounded-md bg-[#06020E]/90 border border-[#D58B50]/60 font-mono text-[8px] font-bold text-[#F5B96D] uppercase tracking-wider">
                  {isLidOpen ? 'UNSEALED • >= ₹1,999' : 'SEALED VAULT'}
                </span>
              </div>
            </div>
          </div>

          {/* Minimal Disclosure Note */}
          <div className="relative z-10 w-full rounded-lg bg-[#080A12]/90 border border-[#42E8AB]/30 px-2.5 py-2 flex items-center gap-2 text-[10px] text-[#A6AEC8]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#42E8AB] shrink-0" />
            <span className="leading-snug">
              Visual preview only. Shipped boxes contain 2 physical items worth{' '}
              <strong className="text-[#42E8AB]">&gt;= ₹1,999</strong>.
            </span>
          </div>
        </div>

        {/* Minimal Footer */}
        <div className="px-4 py-2.5 border-t border-[#D58B50]/25 bg-[#0C0D1D] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#171628] border border-[#37334C] font-mono text-[10px] text-[#F5B96D] hover:text-white"
          >
            <RotateCcw className="w-3 h-3" />
            <span>REPLAY</span>
          </button>

          <div className="flex items-center gap-2">
            <Link to="/boxes/tech-mystery-box" onClick={() => setOpen(false)}>
              <NeonButton variant="primary" size="sm" icon={<Box className="w-3 h-3" />}>
                BOX DETAILS
              </NeonButton>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-2.5 py-1 rounded-lg bg-[#171628] border border-[#37334C] font-mono text-[10px] text-[#A6AEC8] hover:text-white"
            >
              CLOSE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  ShieldCheck,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { useMystixStore } from '../../store/useMystixStore';
import { ProductHardwareVisual } from '../ProductHardwareVisual';
import { NeonButton } from '../ui/MystixPrimitives';

export const ProductModal: React.FC = () => {
  const product = useMystixStore((s) => s.selectedProductModal);
  const setSelectedProductModal = useMystixStore((s) => s.setSelectedProductModal);

  if (!product) return null;

  const isFutureOnly = product.inclusionStatus === 'FUTURE_COLLECTION_ONLY';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mystix-product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-[#06020E]/75 backdrop-blur-sm"
      onClick={() => setSelectedProductModal(null)}
    >
      <div
        className="relative w-full max-w-[340px] sm:max-w-[385px] mystix-panel rounded-2xl border border-[#D58B50]/55 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_30px_rgba(189,37,255,0.3)] overflow-hidden animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Minimal Top Header */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#D58B50]/25 bg-[#0C0D1D]/95">
          <span
            className={`px-2 py-0.5 rounded-full font-mono text-[9px] uppercase tracking-wider font-semibold inline-flex items-center gap-1 ${
              isFutureOnly
                ? 'bg-[#FF4DD8]/15 text-[#FF4DD8] border border-[#FF4DD8]/40'
                : 'bg-[#42E8AB]/15 text-[#42E8AB] border border-[#42E8AB]/40'
            }`}
          >
            <CheckCircle2 className="w-2.5 h-2.5" />
            <span>{isFutureOnly ? 'FUTURE DROP' : 'DROP 001 PRIZE POOL'}</span>
          </span>

          <button
            type="button"
            onClick={() => setSelectedProductModal(null)}
            aria-label="Close prize popup"
            className="p-1 rounded-lg text-[#A6AEC8] hover:text-white hover:bg-[#171628] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Compact Body */}
        <div className="p-4 space-y-3.5 bg-gradient-to-b from-[#151229] to-[#0C0D1D]">
          {/* Top Row: Thumbnail + Title + Price */}
          <div className="flex items-center gap-3.5">
            <div className="w-20 h-20 shrink-0 rounded-xl bg-[#000000] border border-[#BD25FF]/40 p-1.5 flex items-center justify-center shadow-[inset_0_0_14px_rgba(189,37,255,0.25)] overflow-hidden">
              {product.images?.[0] && !product.images[0].endsWith('.svg') ? (
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              ) : (
                <ProductHardwareVisual
                  type={product.svgIllustrationType}
                  accentColor={product.heroOrbitPosition?.accentColor || '#E54DFF'}
                  compact
                />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="font-mono text-[10px] text-[#F5B96D] uppercase tracking-wider truncate">
                {product.brand} • {product.category}
              </div>
              <h2
                id="mystix-product-modal-title"
                className="font-display text-sm sm:text-base font-bold text-[#F7F8FC] leading-snug line-clamp-2"
              >
                {product.name}
              </h2>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="font-display text-lg font-extrabold text-[#13CFFF]">
                  ₹{product.referenceSellingPriceInr.toLocaleString('en-IN')}
                </span>
                <span className="font-mono text-[9px] text-[#42E8AB] uppercase">
                  Verified Value
                </span>
              </div>
            </div>
          </div>

          {/* Concise 2-Line Summary */}
          <p className="text-[11px] text-[#A6AEC8] leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>

          {/* Minimal 2x2 Key Specs Pills */}
          <div className="grid grid-cols-2 gap-1.5">
            {product.specifications.slice(0, 4).map((spec) => (
              <div
                key={spec.label}
                className="rounded-lg bg-[#080A12]/90 border border-[#37334C]/70 px-2.5 py-1.5"
              >
                <div className="font-mono text-[9px] text-[#A6AEC8] truncate">{spec.label}</div>
                <div className="font-mono text-[10px] text-[#F7F8FC] font-semibold truncate">
                  {spec.value}
                </div>
              </div>
            ))}
          </div>

          {/* Minimal Authenticity Strip */}
          <div className="flex items-center justify-between text-[10px] font-mono text-[#A6AEC8] pt-1 border-t border-[#37334C]/50">
            <span className="inline-flex items-center gap-1 text-[#42E8AB]">
              <ShieldCheck className="w-3 h-3" /> {product.condition.replace(/_/g, ' ')}
            </span>
            <span className="text-[#F5B96D]">12M India Warranty</span>
          </div>
        </div>

        {/* Minimal Footer */}
        <div className="px-4 py-2.5 border-t border-[#D58B50]/25 bg-[#0C0D1D] flex items-center justify-between gap-2">
          <Link
            to={`/products/${product.slug}`}
            onClick={() => setSelectedProductModal(null)}
            className="inline-flex items-center gap-1 text-[11px] font-mono text-[#13CFFF] hover:underline"
          >
            <span>Full Specs</span>
            <ExternalLink className="w-3 h-3" />
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedProductModal(null)}
              className="px-2.5 py-1 rounded-lg bg-[#171628] border border-[#37334C] font-mono text-[10px] text-[#A6AEC8] hover:text-white"
            >
              CLOSE
            </button>
            {!isFutureOnly && (
              <Link
                to="/boxes/tech-mystery-box"
                onClick={() => setSelectedProductModal(null)}
              >
                <NeonButton variant="primary" size="sm">
                  EXPLORE BOX
                </NeonButton>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

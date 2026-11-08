import React, { useState } from 'react';
import {
  Video,
  Camera,
  CheckCircle2,
  ShieldCheck,
  Star,
  Upload,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { useMystixStore } from '../store/useMystixStore';
import { GlowingCard, NeonButton, SectionHeader } from '../components/ui/MystixPrimitives';

export const UnboxingsGalleryPage: React.FC = () => {
  const reviews = useMystixStore((s) => s.reviews);
  const submitReview = useMystixStore((s) => s.submitReview);

  const approvedReviews = reviews.filter((r) => r.status === 'APPROVED_VERIFIED');

  const [orderNumber, setOrderNumber] = useState('MX-DEMO-2026-001');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [receivedItemsSummary, setReceivedItemsSummary] = useState('');
  const [mediaType, setMediaType] = useState<'NONE' | 'PHOTO' | 'VIDEO'>('PHOTO');
  const [mediaLabel, setMediaLabel] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setSubmitStatus({
        ok: false,
        msg: 'Explicit consent for public display is required before submitting your review.',
      });
      return;
    }
    if (body.trim().length < 15) {
      setSubmitStatus({
        ok: false,
        msg: 'Please write at least 15 characters describing your unboxed items.',
      });
      return;
    }
    const res = submitReview({
      orderNumber,
      rating,
      title,
      body,
      receivedItemsSummary,
      mediaType,
      mediaLabel: mediaLabel || 'Verified Customer Unboxing Media',
    });
    setSubmitStatus({ ok: res.ok, msg: res.message });
    if (res.ok) {
      setTitle('');
      setBody('');
      setReceivedItemsSummary('');
      setMediaLabel('');
    }
  };

  return (
    <div className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Pre-Launch Honest State Banner (Required per Section 13) */}
      <div className="mystix-panel rounded-2xl p-6 sm:p-8 border border-[#33D9FF]/45 shadow-neon-cyan">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#33D9FF]/15 border border-[#33D9FF]/40 text-[#33D9FF] font-mono text-xs uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" /> PRE-LAUNCH VERIFICATION GALLERY
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#F7F8FC]">
              Customer Unboxings Coming Soon — Drop 001
            </h1>
            <p className="text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">
              MYSTIX never fabricates customer testimonials, fake purchase feeds, or simulated
              winner notifications. Because Drop 001 is currently in pre-launch mode, the cards
              below are <strong className="text-[#F7F8FC]">clearly labeled Internal QA Prototype Unboxings</strong>{' '}
              demonstrating how verified order reviews and valuation certificates appear once orders
              ship.
            </p>
          </div>
          <div className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.18)] p-4 shrink-0 text-center">
            <div className="font-mono text-[10px] text-[#A6AEC8] uppercase">
              MODERATION POLICY
            </div>
            <div className="font-display text-lg font-bold text-[#42E8AB] mt-1">
              100% Order-Verified
            </div>
            <div className="font-mono text-[10px] text-[#33D9FF] mt-0.5">
              Requires Valid Order ID
            </div>
          </div>
        </div>
      </div>

      {/* Verified QA Prototype & Approved Unboxing Cards */}
      <div className="space-y-6">
        <SectionHeader
          eyebrow="VERIFIED ORDER & PROTOTYPE RECORDS"
          title="UNBOXING & VALUATION AUDIT GALLERY"
          subtitle="Every published unboxing displays the exact order reference, the physical items received, and the verified contemporaneous retail value audited at packing."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {approvedReviews.map((rev) => (
            <GlowingCard key={rev.id} className="flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-[#8656FF]/20 border border-[#8656FF]/45 text-[#33D9FF] font-mono text-[10px] font-semibold">
                    {rev.isDemoSample
                      ? 'LABELED QA PROTOTYPE SAMPLE'
                      : 'VERIFIED ORDER UNBOXING'}
                  </span>
                  <span className="font-mono text-xs text-[#42E8AB] inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Order: {rev.orderNumber}
                  </span>
                </div>

                {/* Prototype Video / Photo Preview Frame */}
                <div className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#171B2C] border border-[#33D9FF]/40 flex items-center justify-center text-[#33D9FF]">
                      {rev.mediaType === 'VIDEO' ? (
                        <Video className="w-5 h-5" />
                      ) : (
                        <Camera className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <div className="font-mono text-xs text-[#F7F8FC] font-semibold">
                        {rev.mediaLabel || 'Prototype Verification Capture'}
                      </div>
                      <div className="font-mono text-[10px] text-[#A6AEC8]">
                        Media Type: {rev.mediaType} • Audited Value: ₹
                        {rev.verifiedBoxValueInr.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 text-[#33D9FF]">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <h3 className="font-display text-lg font-bold text-[#F7F8FC]">{rev.title}</h3>
                <p className="text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">{rev.body}</p>
              </div>

              <div className="pt-3 border-t border-[rgba(160,170,210,0.14)] space-y-2 text-xs">
                <div className="rounded-lg bg-[#080A12] px-3 py-2 font-mono text-[11px] text-[#42E8AB] flex items-center justify-between">
                  <span>Items Unboxed: {rev.receivedItemsSummary}</span>
                  <span className="font-bold">₹{rev.verifiedBoxValueInr}</span>
                </div>
                <div className="flex items-center justify-between font-mono text-[10px] text-[#A6AEC8]">
                  <span>Reviewer: {rev.customerName}</span>
                  <span>{new Date(rev.createdAt).toLocaleDateString('en-IN')}</span>
                </div>
              </div>
            </GlowingCard>
          ))}
        </div>
      </div>

      {/* Submit Verified Unboxing Review Form */}
      <div className="mystix-panel rounded-2xl p-6 sm:p-8 border border-[#8656FF]/45 max-w-3xl mx-auto">
        <div className="flex items-center gap-2 font-mono text-xs text-[#33D9FF] uppercase tracking-wider mb-2">
          <Upload className="w-4 h-4" />
          <span>SUBMIT A VERIFIED ORDER UNBOXING REVIEW</span>
        </div>
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F7F8FC] mb-2">
          Share Your Unboxed Hardware (Requires Valid Order Reference)
        </h2>
        <p className="text-xs text-[#A6AEC8] mb-6 leading-relaxed">
          To prevent fake reviews, submissions are validated against real order numbers (for demo
          testing, use <code className="text-[#33D9FF]">MX-DEMO-2026-001</code> or{' '}
          <code className="text-[#33D9FF]">MX-DEMO-2026-002</code>) and routed to the Admin
          Moderation Queue before publication.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                Verified MYSTIX Order Number *
              </label>
              <input
                type="text"
                required
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                placeholder="MX-DEMO-2026-001"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs font-mono text-[#F7F8FC]"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                Overall Rating (1 to 5 Stars) *
              </label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs font-mono text-[#F7F8FC]"
              >
                <option value={5}>5 Stars — Exceeded Expectations</option>
                <option value={4}>4 Stars — Satisfied with Hardware Value</option>
                <option value={3}>3 Stars — Met Minimum ₹1,999 Guarantee</option>
                <option value={2}>2 Stars — Subpar Experience</option>
                <option value={1}>1 Star — Issue Reported</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                Review Headline *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Unboxed Controller + Macro Pad worth ₹2,498"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                Received Hardware Items *
              </label>
              <input
                type="text"
                required
                value={receivedItemsSummary}
                onChange={(e) => setReceivedItemsSummary(e.target.value)}
                placeholder="e.g., AetherPro Controller + HexaKey Keypad"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                Media Attachment Type
              </label>
              <select
                value={mediaType}
                onChange={(e) => setMediaType(e.target.value as 'NONE' | 'PHOTO' | 'VIDEO')}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs font-mono text-[#F7F8FC]"
              >
                <option value="PHOTO">Unboxing Photo (.jpg / .webp)</option>
                <option value="VIDEO">Unboxing Video (.mp4 / .webm)</option>
                <option value="NONE">Written Review Only</option>
              </select>
            </div>
            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                Media Caption / Filename
              </label>
              <input
                type="text"
                value={mediaLabel}
                onChange={(e) => setMediaLabel(e.target.value)}
                placeholder="unboxing-collector-card-001.webp"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
              Written Unboxing Review (Min 15 Characters) *
            </label>
            <textarea
              rows={3}
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Describe the condition, packaging, valuation certificate, and items received..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-[#A6AEC8] cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 accent-[#8656FF]"
            />
            <span>
              I confirm this review reflects my authentic MYSTIX order and I grant consent for
              public display of my review and uploaded media after moderation.
            </span>
          </label>

          <NeonButton type="submit" variant="primary">
            SUBMIT FOR VERIFICATION & MODERATION
          </NeonButton>

          {submitStatus && (
            <div
              className={`rounded-xl p-3 text-xs font-mono border ${
                submitStatus.ok
                  ? 'bg-[#42E8AB]/15 border-[#42E8AB]/40 text-[#42E8AB]'
                  : 'bg-[#FF4DD8]/15 border-[#FF4DD8]/40 text-[#FF4DD8]'
              }`}
            >
              {submitStatus.msg}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

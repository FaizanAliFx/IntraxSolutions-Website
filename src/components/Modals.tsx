import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ProtectedMedia } from './ProtectedMedia';
import type { CaseStudy, PortfolioItem, VideoReelItem } from '../types';

export const CaseStudyModal: React.FC<{
  studies: CaseStudy[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (idx: number) => void;
}> = ({ studies, activeIndex, onClose, onChangeIndex }) => {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + studies.length) % studies.length);
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % studies.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, studies.length, onClose, onChangeIndex]);

  if (activeIndex === null || !studies[activeIndex]) return null;
  const study = studies[activeIndex];

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-[#080D18]/90 backdrop-blur-md"
      onClick={onClose}
      onContextMenu={(e) => e.preventDefault()}
      role="dialog"
      aria-modal="true"
      aria-label={`${study.title} preview`}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#111C2E] border border-[#25344B] rounded-2xl shadow-2xl p-6 sm:p-8 text-white"
        onClick={(e) => e.stopPropagation()}
        onContextMenu={(e) => e.preventDefault()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#25344B]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
                {study.storyLabel}
                {study.storeName ? ` · ${study.storeName}` : ''}
              </h3>
              <span className="px-3 py-1 rounded-lg bg-[#086CE8] text-white text-xs font-bold tracking-wide">
                {study.badge}
              </span>
            </div>
            <p className="text-xs text-[#64748B] font-semibold mt-1">
              {study.period} · Case {activeIndex + 1} of {studies.length}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-[#17243A] border border-[#25344B] hover:border-[#086CE8] text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <div className="relative bg-[#080D18] rounded-xl border border-[#25344B] overflow-hidden flex items-center justify-center mb-6 min-h-[280px] sm:min-h-[380px]">
          <ProtectedMedia
            src={study.image}
            alt={`Intrax Solutions ${study.title}`}
            className="min-h-[280px] sm:min-h-[380px] flex items-center justify-center"
            imgClassName="w-full h-auto max-h-[65vh] object-contain mx-auto"
            logoSize="lg"
          />
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + studies.length) % studies.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#080D18]/85 hover:bg-[#086CE8] border border-[#25344B] text-white flex items-center justify-center shadow-lg transition-all cursor-pointer"
            aria-label="Previous case study"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % studies.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#080D18]/85 hover:bg-[#086CE8] border border-[#25344B] text-white flex items-center justify-center shadow-lg transition-all cursor-pointer"
            aria-label="Next case study"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">{study.summary}</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {study.metrics.map((m, idx) => (
            <div key={idx} className="bg-[#0D1524] border border-[#25344B] rounded-xl p-4">
              <div className="text-lg sm:text-xl font-display font-bold text-[#0B8FF3] tabular-nums">
                {m.value}
              </div>
              <div className="text-xs text-slate-400 font-medium mt-1">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const PortfolioModal: React.FC<{
  portfolio: PortfolioItem | null;
  activeImageIndex: number;
  onClose: () => void;
  onChangeImageIndex: (idx: number) => void;
}> = ({ portfolio, activeImageIndex, onClose, onChangeImageIndex }) => {
  const images = portfolio?.images || [];
  const safeIndex = images.length > 0 ? activeImageIndex % images.length : 0;

  useEffect(() => {
    if (!portfolio || images.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && images.length > 1) {
        onChangeImageIndex((safeIndex - 1 + images.length) % images.length);
      }
      if (e.key === 'ArrowRight' && images.length > 1) {
        onChangeImageIndex((safeIndex + 1) % images.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [portfolio, images.length, safeIndex, onClose, onChangeImageIndex]);

  if (!portfolio || images.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-[#080D18]/90 backdrop-blur-md"
      onClick={onClose}
      onContextMenu={(e) => e.preventDefault()}
      role="dialog"
      aria-modal="true"
      aria-label={`${portfolio.name} portfolio preview`}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#111C2E] border border-[#25344B] rounded-2xl shadow-2xl p-6 sm:p-8 text-white"
        onClick={(e) => e.stopPropagation()}
        onContextMenu={(e) => e.preventDefault()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#25344B]">
          <div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white uppercase">
              {portfolio.name}
            </h3>
            <p className="text-xs text-[#94A3B8] font-semibold mt-1">
              {portfolio.description ? `${portfolio.description} · ` : ''}Image {safeIndex + 1} of{' '}
              {images.length}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-[#17243A] border border-[#25344B] hover:border-[#086CE8] text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <div className="relative bg-[#080D18] rounded-xl border border-[#25344B] overflow-hidden flex items-center justify-center mb-5 min-h-[300px] sm:min-h-[420px]">
          <ProtectedMedia
            src={images[safeIndex]}
            alt={`Intrax Solutions ${portfolio.name} preview ${safeIndex + 1}`}
            className="min-h-[300px] sm:min-h-[420px] flex items-center justify-center"
            imgClassName="w-full h-auto max-h-[64vh] object-contain mx-auto"
            logoSize="lg"
          />
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChangeImageIndex((safeIndex - 1 + images.length) % images.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#080D18]/85 hover:bg-[#086CE8] border border-[#25344B] text-white flex items-center justify-center shadow-lg transition-all cursor-pointer"
                aria-label={`Previous ${portfolio.name} image`}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={() => onChangeImageIndex((safeIndex + 1) % images.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#080D18]/85 hover:bg-[#086CE8] border border-[#25344B] text-white flex items-center justify-center shadow-lg transition-all cursor-pointer"
                aria-label={`Next ${portfolio.name} image`}
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}
        </div>

        {images.length > 1 && (
          <div className="flex items-center gap-2.5 overflow-x-auto pb-2 mb-6">
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onChangeImageIndex(idx)}
                aria-label={`View image ${idx + 1} of ${portfolio.name}`}
                className={`relative w-20 h-14 shrink-0 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                  idx === safeIndex
                    ? 'border-[#0B8FF3] ring-2 ring-[#086CE8]/40'
                    : 'border-[#25344B] opacity-70 hover:opacity-100'
                }`}
              >
                <ProtectedMedia
                  src={img}
                  alt={`${portfolio.name} thumbnail ${idx + 1}`}
                  imgClassName="w-full h-full object-cover"
                  logoSize="sm"
                  showWordmark={false}
                />
              </button>
            ))}
          </div>
        )}

        {portfolio.stats && portfolio.stats.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {portfolio.stats.map((st, idx) => (
              <div key={idx} className="bg-[#0D1524] border border-[#25344B] rounded-xl p-4">
                <div className="text-lg sm:text-xl font-display font-bold text-[#0B8FF3] tabular-nums">
                  {st.value}
                </div>
                <div className="text-xs text-slate-400 font-medium mt-1">{st.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const PortfolioCarousel: React.FC<{
  images: string[];
  name: string;
  height?: string;
  onViewClick?: (index: number) => void;
}> = ({ images, name, height = 'h-[360px] sm:h-[420px]', onViewClick }) => {
  const [index, setIndex] = useState(0);
  const safeImages = images.length > 0 ? images : [];

  useEffect(() => {
    if (index >= safeImages.length) setIndex(0);
  }, [index, safeImages.length]);

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (safeImages.length <= 1) return;
    setIndex((i) => (i - 1 + safeImages.length) % safeImages.length);
  };

  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (safeImages.length <= 1) return;
    setIndex((i) => (i + 1) % safeImages.length);
  };

  const activeSrc = safeImages[index] || '';

  return (
    <div
      onClick={() => {
        if (onViewClick && safeImages.length > 0) onViewClick(index);
      }}
      onContextMenu={(e) => e.preventDefault()}
      className={`relative group overflow-hidden rounded-2xl shadow-[0_20px_48px_rgba(15,23,42,0.08)] transition-shadow ${height} bg-[#080D18] ${
        onViewClick ? 'cursor-pointer' : ''
      }`}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={`${index}-${activeSrc.slice(0, 32)}`}
          initial={{ opacity: 0.35, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0.35, x: -20 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="absolute inset-0 w-full h-full"
        >
          <ProtectedMedia
            src={activeSrc}
            alt={`Intrax Solutions Portfolio - ${name} - Slide ${index + 1}`}
            imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            logoSize="md"
          />
        </motion.div>
      </AnimatePresence>

      {onViewClick && safeImages.length > 0 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onViewClick(index);
          }}
          aria-label={`Inspect ${name} portfolio`}
          className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-[#0F172A]/85 hover:bg-[#086CE8] border border-white/25 text-white flex items-center justify-center shadow-lg transition-all cursor-pointer"
        >
          <Maximize2 size={18} />
        </button>
      )}

      {safeImages.length > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label={`Previous ${name} image`}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#0F172A]/85 hover:bg-[#086CE8] border border-white/20 text-white flex items-center justify-center shadow-lg transition-all cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label={`Next ${name} image`}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#0F172A]/85 hover:bg-[#086CE8] border border-white/20 text-white flex items-center justify-center shadow-lg transition-all cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-[#0F172A]/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/15">
            {safeImages.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex(i);
                }}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === index ? 'w-5 bg-[#0B8FF3]' : 'w-2 bg-slate-400 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export const VideoModal: React.FC<{
  videos: VideoReelItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (idx: number) => void;
}> = ({ videos, activeIndex, onClose, onChangeIndex }) => {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + videos.length) % videos.length);
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % videos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, videos.length, onClose, onChangeIndex]);

  if (activeIndex === null || !videos[activeIndex]) return null;
  const video = videos[activeIndex];

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-[#080D18]/90 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${video.brand} video reel`}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#111C2E] border border-[#25344B] rounded-2xl shadow-2xl p-6 sm:p-8 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-5 border-b border-[#25344B]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                {video.brand} · {video.title}
              </h3>
              <span className="px-3 py-1 rounded-lg bg-[#086CE8] text-white text-xs font-bold tracking-wide">
                {video.metricBadge}
              </span>
            </div>
            <p className="text-xs text-[#94A3B8] font-semibold mt-1">
              {video.category} · Reel {activeIndex + 1} of {videos.length}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-[#17243A] border border-[#25344B] hover:border-[#086CE8] text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close video modal"
          >
            <X size={20} />
          </button>
        </div>

        <div className="relative bg-[#080D18] rounded-xl border border-[#25344B] overflow-hidden mb-5">
          <video
            key={video.videoUrl}
            src={video.videoUrl}
            poster={video.posterUrl}
            controls
            autoPlay
            loop
            playsInline
            className="w-full max-h-[58vh] object-contain mx-auto bg-black"
          />
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + videos.length) % videos.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#080D18]/85 hover:bg-[#086CE8] border border-[#25344B] text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            aria-label="Previous video"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % videos.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#080D18]/85 hover:bg-[#086CE8] border border-[#25344B] text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            aria-label="Next video"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{video.summary}</p>
      </div>
    </div>
  );
};


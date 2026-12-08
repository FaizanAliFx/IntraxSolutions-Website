import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, Briefcase, Maximize2, Play, Search, TrendingUp, X } from 'lucide-react';
import { AdaptiveVideoFrame } from '../components/AdaptiveVideoFrame';
import { Button } from '../components/Button';
import { CaseStudyModal, PortfolioCarousel, PortfolioModal, VideoModal } from '../components/Modals';
import { BrandMediaFallback, ProtectedMedia } from '../components/ProtectedMedia';
import { fetchCaseStudies, fetchPortfolios, fetchVideoReviews } from '../lib/api';
import type { CaseStudy, PortfolioItem, VideoReelItem } from '../types';

export const CaseStudiesPage: React.FC<{ scrollToSection?: string }> = ({ scrollToSection }) => {
  const location = useLocation();
  const { section } = useParams<{ section?: string }>();
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [portfolios, setPortfolios] = useState<PortfolioItem[]>([]);
  const [videoReviews, setVideoReviews] = useState<VideoReelItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCaseIdx, setActiveCaseIdx] = useState<number | null>(null);
  const [activePortfolio, setActivePortfolio] = useState<PortfolioItem | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeVideoIdx, setActiveVideoIdx] = useState<number | null>(null);
  const [caseQuery, setCaseQuery] = useState('');
  const [caseFilter, setCaseFilter] = useState<'all' | 'roas' | 'scale'>('all');

  const filteredCaseStudies = useMemo(() => {
    const q = caseQuery.trim().toLowerCase();
    return caseStudies.filter((cs) => {
      const textMatch =
        !q ||
        cs.title.toLowerCase().includes(q) ||
        cs.storeName?.toLowerCase().includes(q) ||
        cs.summary.toLowerCase().includes(q) ||
        cs.badge.toLowerCase().includes(q);
      if (!textMatch) return false;
      if (caseFilter === 'roas') {
        return /roas|x\b|roi|return/i.test(`${cs.badge} ${cs.summary}`);
      }
      if (caseFilter === 'scale') {
        return /\$|k\b|m\b|rev|sale|growth|%/i.test(`${cs.badge} ${cs.summary}`);
      }
      return true;
    });
  }, [caseStudies, caseQuery, caseFilter]);

  const loadAll = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const [csData, pfData, vrData] = await Promise.all([
        fetchCaseStudies(),
        fetchPortfolios(),
        fetchVideoReviews(),
      ]);
      setCaseStudies(csData);
      setPortfolios(pfData);
      setVideoReviews(vrData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load records from database.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  useEffect(() => {
    const targetId =
      section || (location.hash ? location.hash.replace('#', '') : '') || scrollToSection;
    if (targetId) {
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [section, location.hash, scrollToSection, portfolios.length]);

  return (
    <div className="bg-[#FFFFFF] text-[#0F172A] font-sans min-h-screen">
      {/* Section 1: Hero */}
      <section className="pt-6 sm:pt-8 pb-5 sm:pb-7 text-center bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="mb-3 inline-flex items-center text-[#64748B] hover:text-[#086CE8] transition-colors font-bold uppercase tracking-widest text-xs group"
          >
            <ArrowLeft size={15} className="mr-2" />
            <span>Back to Home</span>
          </Link>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-[#0F172A] uppercase tracking-tight mb-3 text-balance">
            Case Studies &amp; <span className="text-[#086CE8]">Portfolio</span>
          </h1>
          <p className="text-[#475569] max-w-2xl mx-auto font-medium text-sm sm:text-base mb-5">
            Verified campaign performance, revenue outcomes, and full-scale e-commerce brand
            portfolios engineered by Intrax Solutions across global markets.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                document
                  .getElementById('case-studies')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="px-5 py-2.5 rounded-full bg-[#0F172A] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#086CE8] transition-colors shadow-sm cursor-pointer"
            >
              {isLoading ? 'Case Studies' : `Case Studies (${caseStudies.length})`}
            </button>
            <button
              type="button"
              onClick={() => {
                document
                  .getElementById('portfolio')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="px-5 py-2.5 rounded-full bg-[#F8FAFC] hover:bg-[#086CE8] text-[#0F172A] hover:text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-xs cursor-pointer"
            >
              {isLoading ? 'Portfolio' : `Portfolio (${portfolios.length})`}
            </button>
            <button
              type="button"
              onClick={() => {
                document
                  .getElementById('video-reels')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="px-5 py-2.5 rounded-full bg-[#F0F6FF] hover:bg-[#086CE8] text-[#086CE8] hover:text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              {isLoading ? 'Video Showreels' : `Video Showreels (${videoReviews.length})`}
            </button>
          </div>
        </div>
      </section>

      {/* Section 2: Case Studies */}
      <section
        id="case-studies"
        className="py-6 sm:py-8 bg-[#F8FAFC] text-[#0F172A] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8]">
              Verified Metrics
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#0F172A] mt-1.5 mb-2 uppercase tracking-tight text-balance">
              E-Commerce <span className="text-[#086CE8]">Case Studies</span>
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto text-sm sm:text-base">
              Click any case study dashboard preview below to inspect detailed acquisition metrics.
            </p>
          </div>

          {!isLoading && !error && caseStudies.length > 0 && (
            <div className="mb-6 bg-white rounded-2xl p-3.5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 shadow-xs">
              <div className="relative flex-1 max-w-md">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none"
                />
                <input
                  type="text"
                  value={caseQuery}
                  onChange={(e) => setCaseQuery(e.target.value)}
                  placeholder="Search case studies by brand, metric, or outcome..."
                  aria-label="Search case studies"
                  className="w-full bg-[#F8FAFC] focus:bg-white rounded-xl pl-10 pr-9 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#086CE8] transition-colors"
                />
                {caseQuery && (
                  <button
                    type="button"
                    onClick={() => setCaseQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] p-1 cursor-pointer"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {[
                  { id: 'all', label: `All (${caseStudies.length})` },
                  { id: 'roas', label: 'High ROAS' },
                  { id: 'scale', label: 'Revenue Scale' },
                ].map((tab) => {
                  const isActive = caseFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCaseFilter(tab.id as 'all' | 'roas' | 'scale')}
                      className={`px-4 py-2 rounded-xl text-xs font-display font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#086CE8] text-white shadow-sm'
                          : 'bg-[#F8FAFC] text-[#475569] hover:text-[#086CE8]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-5 flex flex-col justify-between shadow-xs"
                >
                  <div className="space-y-4 mb-4">
                    <div className="flex justify-between items-center gap-3">
                      <div className="h-6 w-36 rounded-lg bg-[#E3EAF3]" />
                      <div className="h-7 w-24 rounded-lg bg-[#E3EAF3]" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-3.5 w-full rounded bg-[#F1F5F9]" />
                      <div className="h-3.5 w-5/6 rounded bg-[#F1F5F9]" />
                    </div>
                  </div>
                  <div className="rounded-xl h-48 overflow-hidden">
                    <BrandMediaFallback size="md" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="max-w-md mx-auto bg-white rounded-2xl p-6 text-center shadow-sm">
              <p className="text-sm text-[#475569] mb-4">{error}</p>
              <Button variant="black" size="sm" onClick={loadAll}>
                Retry Loading
              </Button>
            </div>
          ) : filteredCaseStudies.length === 0 ? (
            <div className="max-w-md mx-auto bg-white rounded-2xl p-6 text-center space-y-4 shadow-sm">
              <p className="text-sm text-[#64748B]">
                {caseStudies.length === 0
                  ? 'No case studies published yet.'
                  : 'No case studies matched your search filter.'}
              </p>
              {caseStudies.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setCaseQuery('');
                    setCaseFilter('all');
                  }}
                >
                  Reset Filters
                </Button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredCaseStudies.map((study, idx) => {
                const realIdx = caseStudies.findIndex((c) => c.id === study.id);
                return (
                  <div
                    key={study.id}
                    className="bg-white rounded-2xl p-4 sm:p-5 shadow-[0_8px_24px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(8,108,232,0.12)] transition-shadow group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-3 mb-2.5">
                        <div>
                          <h3 className="text-xl font-display font-bold text-[#0F172A] group-hover:text-[#086CE8] transition-colors">
                            {study.title}
                          </h3>
                          {study.storeName && (
                            <p className="text-xs font-bold text-[#64748B] mt-0.5">
                              {study.storeName}
                            </p>
                          )}
                        </div>
                        <span className="bg-[#086CE8] text-white px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap">
                          {study.badge}
                        </span>
                      </div>
                      <p className="text-[#475569] font-medium mb-3.5 text-sm leading-relaxed">
                        {study.summary}
                      </p>
                    </div>

                    <div
                      onClick={() => setActiveCaseIdx(realIdx >= 0 ? realIdx : idx)}
                      onContextMenu={(e) => e.preventDefault()}
                      className="relative rounded-xl h-48 overflow-hidden cursor-pointer bg-[#080D18]"
                    >
                      <ProtectedMedia
                        src={study.image}
                        alt={`Intrax Solutions ${study.title}`}
                        imgClassName="w-full h-full object-cover"
                        logoSize="md"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveCaseIdx(realIdx >= 0 ? realIdx : idx);
                        }}
                        aria-label={`Inspect ${study.title}`}
                        className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#0F172A]/85 hover:bg-[#086CE8] text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                      >
                        <Maximize2 size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Section 3: Brand Partnerships / Portfolios */}
      <section
        id="portfolio"
        className="bg-[#FFFFFF] text-[#0F172A] py-6 sm:py-8 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 text-[#086CE8] text-xs font-bold uppercase tracking-[0.2em] mb-1.5">
              <Briefcase size={14} />
              <span>Brand Partnerships</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#0F172A] uppercase tracking-tight mb-1.5">
              Portfolio
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto text-sm sm:text-base">
              Deep-dive growth breakdowns and campaign visuals across ambitious e-commerce labels
              scaled by Intrax Solutions.
            </p>
            {!isLoading && portfolios.length > 0 && (
              <div className="mt-4 flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
                {portfolios.map((pf) => {
                  const targetSlug = pf.slug || pf.name.toLowerCase().replace(/\s+/g, '-');
                  return (
                    <button
                      key={pf.id}
                      type="button"
                      onClick={() => {
                        document
                          .getElementById(targetSlug)
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-[#F8FAFC] hover:bg-[#086CE8] text-xs font-display font-bold text-[#334155] hover:text-white transition-colors cursor-pointer"
                    >
                      {pf.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {isLoading ? (
            <div className="space-y-8">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center pb-6"
                >
                  <div className="w-full lg:w-1/2 space-y-4">
                    <div className="h-4 w-32 rounded bg-[#E3EAF3]" />
                    <div className="h-9 w-60 rounded-lg bg-[#E3EAF3]" />
                    <div className="h-4 w-48 rounded bg-[#F1F5F9]" />
                    <div className="grid grid-cols-2 gap-3.5 pt-2">
                      {Array.from({ length: 4 }).map((_, sIdx) => (
                        <div
                          key={sIdx}
                          className="bg-[#F8FAFC] rounded-2xl p-4 space-y-2"
                        >
                          <div className="h-8 w-20 rounded bg-[#E3EAF3]" />
                          <div className="h-3 w-28 rounded bg-[#F1F5F9]" />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="w-full lg:w-1/2">
                    <div className="rounded-2xl overflow-hidden h-[280px] sm:h-[340px]">
                      <BrandMediaFallback size="lg" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : portfolios.length === 0 ? (
            <div className="max-w-md mx-auto bg-[#F8FAFC] rounded-2xl p-6 text-center">
              <p className="text-sm text-[#64748B]">No portfolio showcases published yet.</p>
            </div>
          ) : (
            <div className="space-y-8">
              {portfolios.map((pf, idx) => (
                <div
                  key={pf.id}
                  id={pf.slug || pf.name.toLowerCase().replace(/\s+/g, '-')}
                  className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center scroll-mt-24 bg-[#F8FAFC] rounded-3xl p-4 sm:p-6"
                >
                  <div className="w-full lg:w-1/2">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#086CE8]">
                      Partner Brand {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-2xl sm:text-4xl font-display font-extrabold text-[#0F172A] mt-1 mb-1 uppercase tracking-tight">
                      {pf.name}
                    </h3>
                    {pf.description && (
                      <p className="text-[#64748B] font-semibold mb-4 uppercase tracking-wider text-xs sm:text-sm">
                        {pf.description}
                      </p>
                    )}
                    <div className="grid grid-cols-2 gap-3.5">
                      {pf.stats.map((st, sIdx) => (
                        <div
                          key={sIdx}
                          className="bg-white rounded-2xl p-4 shadow-xs"
                        >
                          <div className="text-2xl sm:text-3xl font-display font-extrabold text-[#086CE8] mb-1 tabular-nums">
                            {st.value}
                          </div>
                          <div className="text-[#64748B] font-bold text-xs uppercase tracking-wider">
                            {st.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="w-full lg:w-1/2">
                    <PortfolioCarousel
                      images={pf.images}
                      name={pf.name}
                      height="h-[260px] sm:h-[340px]"
                      onViewClick={(imgIdx) => {
                        setActivePortfolio(pf);
                        setActiveImageIdx(imgIdx);
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section 4: Brand Video Showreels (Right-to-Left Horizontal Scrolling) */}
      {(isLoading || videoReviews.length > 0) && (
        <section id="video-reels" className="py-6 sm:py-8 bg-[#F8FAFC] text-[#0F172A] overflow-hidden scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8]">
              Creative &amp; Ad Showreels
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold mt-1.5 mb-2 text-[#0F172A]">
              Campaign <span className="text-[#086CE8]">Video</span> Reels
            </h2>
          </div>

          <div className="overflow-hidden marquee-wrapper py-2">
            {isLoading ? (
              <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-5">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl p-4 h-64" />
                ))}
              </div>
            ) : (
              <div className="marquee-track gap-5 px-4">
                {[...videoReviews, ...videoReviews].map((reel, idx) => {
                  const modIdx = idx % videoReviews.length;
                  return (
                    <div
                      key={`${reel.id}-${idx}`}
                      onClick={() => setActiveVideoIdx(modIdx)}
                      className="w-[300px] sm:w-[350px] shrink-0 bg-white rounded-2xl p-4 shadow-[0_8px_24px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(8,108,232,0.12)] transition-shadow group cursor-pointer flex flex-col justify-between"
                    >
                      <div className="mb-3 flex-1 flex items-center">
                        <AdaptiveVideoFrame
                          videoUrl={reel.videoUrl}
                          posterUrl={reel.posterUrl}
                          frameFit={reel.frameFit || 'adapt'}
                          fixedHeightClass="h-44 w-full"
                          maxAdaptHeightClass="max-h-[300px]"
                          autoPlay
                          muted
                          loop
                        >
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/75 via-transparent to-[#0F172A]/20 pointer-events-none" />
                          <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-lg bg-[#086CE8] text-white text-[11px] font-bold">
                            {reel.metricBadge}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveVideoIdx(modIdx);
                            }}
                            aria-label={`Play ${reel.brand} video reel`}
                            className="absolute inset-0 m-auto w-11 h-11 rounded-full bg-white/95 text-[#086CE8] group-hover:bg-[#086CE8] group-hover:text-white shadow-xl flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Play size={18} className="fill-current ml-0.5" />
                          </button>
                        </AdaptiveVideoFrame>
                      </div>
                      <h3 className="font-display font-bold text-base text-[#0F172A] truncate">
                        {reel.brand} — {reel.title}
                      </h3>
                      <p className="text-xs text-[#64748B] line-clamp-2 mt-0.5">{reel.summary}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Section 5: Bottom CTA */}
      <section className="py-6 sm:py-8 bg-[#FFFFFF] text-center">
        <div className="max-w-3xl mx-auto px-4">
          <div className="inline-flex w-12 h-12 rounded-2xl bg-[#F0F6FF] items-center justify-center mb-3">
            <TrendingUp className="text-[#086CE8]" size={24} />
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold mb-4 text-[#0F172A] uppercase">
            Ready To Be Our Next Case Study?
          </h2>
          <Link to="/contact">
            <Button variant="black" size="lg">
              Book a Discovery Call
            </Button>
          </Link>
        </div>
      </section>

      <CaseStudyModal
        studies={caseStudies}
        activeIndex={activeCaseIdx}
        onClose={() => setActiveCaseIdx(null)}
        onChangeIndex={setActiveCaseIdx}
      />
      <PortfolioModal
        portfolio={activePortfolio}
        activeImageIndex={activeImageIdx}
        onClose={() => setActivePortfolio(null)}
        onChangeImageIndex={setActiveImageIdx}
      />
      <VideoModal
        videos={videoReviews}
        activeIndex={activeVideoIdx}
        onClose={() => setActiveVideoIdx(null)}
        onChangeIndex={setActiveVideoIdx}
      />
    </div>
  );
};

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Quote, Search, Star, TrendingUp, X } from 'lucide-react';
import { Button } from '../components/Button';
import { ProtectedMedia } from '../components/ProtectedMedia';
import { fetchTestimonials } from '../lib/api';
import type { TestimonialItem } from '../types';

export const TestimonialsPage: React.FC = () => {
  const [reviews, setReviews] = useState<TestimonialItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [fiveStarOnly, setFiveStarOnly] = useState(false);

  const filteredReviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reviews.filter((rev) => {
      if (fiveStarOnly && rev.rating < 5) return false;
      if (!q) return true;
      return (
        rev.name.toLowerCase().includes(q) ||
        rev.company?.toLowerCase().includes(q) ||
        rev.role.toLowerCase().includes(q) ||
        rev.text.toLowerCase().includes(q) ||
        rev.outcome?.toLowerCase().includes(q)
      );
    });
  }, [reviews, searchQuery, fiveStarOnly]);

  useEffect(() => {
    let active = true;
    fetchTestimonials()
      .then((data) => {
        if (active) setReviews(data);
      })
      .catch(() => {
        if (active) setReviews([]);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="bg-[#FFFFFF] text-[#0F172A] min-h-screen">
      <section className="pt-6 sm:pt-8 pb-5 sm:pb-7 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#64748B] hover:text-[#086CE8] transition-colors mb-3"
          >
            <ArrowLeft size={15} />
            <span>Back to Home</span>
          </Link>
          <p className="text-[#086CE8] text-xs font-bold uppercase tracking-[0.2em] mb-2">
            Verified Client Reviews
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-[#0F172A] mb-3 text-balance">
            Client <span className="text-[#086CE8]">Testimonials</span>
          </h1>
          <p className="text-[#475569] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Discover how global e-commerce and B2B partners scaled profitably with Intrax Solutions
            across paid acquisition, conversion engineering, and lifecycle growth.
          </p>
        </div>
      </section>

      <section className="py-6 sm:py-8 bg-[#F8FAFC] text-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {!isLoading && reviews.length > 0 && (
            <div className="mb-6 bg-white rounded-2xl p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shadow-xs">
              <div className="relative flex-1 max-w-md">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search reviews by partner, company, or outcome..."
                  aria-label="Search testimonials"
                  className="w-full bg-[#F8FAFC] focus:bg-white rounded-xl pl-10 pr-9 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#086CE8] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] p-1 cursor-pointer"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFiveStarOnly(false)}
                  className={`px-4 py-2 rounded-xl text-xs font-display font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    !fiveStarOnly
                      ? 'bg-[#086CE8] text-white shadow-sm'
                      : 'bg-[#F8FAFC] text-[#475569] hover:text-[#086CE8]'
                  }`}
                >
                  All ({reviews.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFiveStarOnly(true)}
                  className={`px-4 py-2 rounded-xl text-xs font-display font-bold uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    fiveStarOnly
                      ? 'bg-[#086CE8] text-white shadow-sm'
                      : 'bg-[#F8FAFC] text-[#475569] hover:text-[#086CE8]'
                  }`}
                >
                  <Star size={12} className="fill-current" />
                  <span>5-Star Only</span>
                </button>
              </div>
            </div>
          )}

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-5 min-h-[240px] flex flex-col justify-between shadow-xs"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#E3EAF3] shrink-0" />
                      <div className="space-y-2 flex-1">
                        <div className="h-5 w-32 rounded bg-[#E3EAF3]" />
                        <div className="h-3 w-40 rounded bg-[#F1F5F9]" />
                      </div>
                    </div>
                    <div className="space-y-2 pt-2">
                      <div className="h-3.5 w-full rounded bg-[#F1F5F9]" />
                      <div className="h-3.5 w-11/12 rounded bg-[#F1F5F9]" />
                    </div>
                  </div>
                  <div className="h-4 w-32 rounded bg-[#E3EAF3]" />
                </div>
              ))}
            </div>
          ) : filteredReviews.length === 0 ? (
            <div className="max-w-md mx-auto bg-white rounded-2xl p-6 text-center space-y-4 shadow-sm">
              <p className="text-sm text-[#64748B]">
                {reviews.length === 0
                  ? 'No client testimonials published yet.'
                  : 'No testimonials matched your filter.'}
              </p>
              {reviews.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchQuery('');
                    setFiveStarOnly(false);
                  }}
                >
                  Reset Filters
                </Button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredReviews.map((rev) => (
                <article
                  key={rev.id}
                  className="bg-white rounded-2xl p-5 shadow-[0_8px_24px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(8,108,232,0.1)] transition-shadow flex flex-col justify-between min-h-[240px] group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        {rev.profileImage ? (
                          <div className="w-12 h-12 rounded-2xl overflow-hidden shrink-0 shadow-sm">
                            <ProtectedMedia
                              src={rev.profileImage}
                              alt={rev.name}
                              imgClassName="w-full h-full object-cover"
                              logoSize="sm"
                              showWordmark={false}
                            />
                          </div>
                        ) : (
                          <div
                            className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${rev.avatarBg} text-white font-display font-bold text-sm flex items-center justify-center shrink-0 shadow-sm`}
                          >
                            {rev.initials}
                          </div>
                        )}
                        <div className="min-w-0">
                          <h2 className="font-display font-bold text-lg text-[#0F172A] group-hover:text-[#086CE8] transition-colors leading-snug truncate">
                            {rev.name}
                          </h2>
                          <p className="text-xs font-semibold text-[#64748B] mt-0.5 truncate">
                            {rev.role}
                            {rev.company ? ` · ${rev.company}` : ''}
                          </p>
                        </div>
                      </div>
                      <Quote size={22} className="text-[#086CE8]/20 shrink-0" />
                    </div>

                    <div
                      className="flex items-center gap-1 mb-2.5"
                      aria-label={`${rev.rating} out of 5 stars`}
                    >
                      {[...Array(rev.rating)].map((_, sIdx) => (
                        <Star key={sIdx} size={15} className="text-[#086CE8] fill-[#086CE8]" />
                      ))}
                    </div>
                    <p className="text-[#334155] text-sm sm:text-[15px] leading-relaxed font-medium">
                      “{rev.text}”
                    </p>
                  </div>

                  {rev.outcome && (
                    <div className="pt-3 mt-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#086CE8]">
                        <TrendingUp size={14} />
                        <span>{rev.outcome}</span>
                      </span>
                      <span className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
                        Verified Partner
                      </span>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-6 sm:py-8 bg-[#FFFFFF]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0F172A] mb-2">
            Ready to Become Our Next <span className="text-[#086CE8]">Success Story?</span>
          </h2>
          <p className="text-[#475569] text-base sm:text-lg mb-5 max-w-2xl mx-auto">
            Partner with Intrax Solutions for data-backed growth engineering, high-converting digital
            experiences, and accountable campaign execution.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact">
              <Button variant="black" size="lg">
                <span>Book Strategy Call</span>
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button variant="outline" size="lg">
                View Case Studies
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

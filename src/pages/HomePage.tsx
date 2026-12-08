import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Calendar,
  ChevronDown,
  ChevronUp,
  Code2,
  Maximize2,
  MessageCircle,
  Play,
  Share2,
  ShoppingBag,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Video,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AdaptiveVideoFrame } from '../components/AdaptiveVideoFrame';
import { BackgroundEffects } from '../components/BackgroundEffects';
import { Button } from '../components/Button';
import { CalendlyEmbed } from '../components/CalendlyEmbed';
import { Logo } from '../components/Logo';
import { CaseStudyModal, VideoModal } from '../components/Modals';
import { BrandMediaFallback, ProtectedMedia } from '../components/ProtectedMedia';
import { VisionaryFrame } from '../components/VisionaryFrame';
import { useTheme } from '../context/ThemeContext';
import { VISIONARY_DATA } from '../data/siteData';
import {
  fetchCaseStudies,
  fetchPortfolios,
  fetchTestimonials,
  fetchVideoReviews,
} from '../lib/api';
import type { CaseStudy, TestimonialItem, VideoReelItem } from '../types';

export const HomePage: React.FC = () => {
  const { resolvedTheme } = useTheme();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [expandedServices, setExpandedServices] = useState<Record<string, boolean>>({});
  const [activeCaseStudyIdx, setActiveCaseStudyIdx] = useState<number | null>(null);
  const [activeVideoIdx, setActiveVideoIdx] = useState<number | null>(null);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [videoReviews, setVideoReviews] = useState<VideoReelItem[]>([]);
  const [brandNames, setBrandNames] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchTestimonials().catch(() => null),
      fetchCaseStudies().catch(() => null),
      fetchPortfolios().catch(() => null),
      fetchVideoReviews().catch(() => null),
    ])
      .then(([tData, cData, pData, vData]) => {
        if (!active) return;
        if (tData) setTestimonials(tData);
        if (cData) setCaseStudies(cData);
        if (pData && pData.length > 0) setBrandNames(pData.map((p) => p.name));
        if (vData) setVideoReviews(vData);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const toggleService = (id: string) => {
    setExpandedServices((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const services = [
    {
      id: 'paid-social',
      title: 'Paid Social Agency',
      icon: Share2,
      desc: 'Turn social feeds into a predictable acquisition engine. We architect full-funnel paid campaigns backed by audience telemetry and high-retention creative to convert cold prospects into repeat buyers.',
      offerings: [
        {
          title: 'Meta Ads',
          desc: 'Structured Facebook & Instagram funnels combining custom lookalikes and rapid creative testing.',
        },
        {
          title: 'Facebook Ads',
          desc: 'High-intent feed and reel placements tuned for profitable CPA and repeat purchase volume.',
        },
        {
          title: 'TikTok Ads',
          desc: 'Native short-form direct-response video campaigns built for lower CPMs and viral product scale.',
        },
        {
          title: 'Google Ads',
          desc: 'Shopping feeds, high-intent Search, and Performance Max bidding optimized for net ROAS.',
        },
        {
          title: 'Snapchat Ads',
          desc: 'Full-screen mobile story placements targeting impulse and Gen-Z commerce buyers.',
        },
      ],
    },
    {
      id: 'shopify-cro-wordpress',
      title: 'Shopify CRO & WordPress',
      icon: Code2,
      desc: 'Fast, conversion-engineered Shopify storefronts and WordPress websites built to turn existing traffic into higher checkout completions, bigger cart sizes, and stronger average order values.',
      offerings: [
        {
          title: 'Shopify Conversion Rate Optimization',
          desc: 'High-converting product pages, sticky cart drawers, trust architecture, and frictionless checkout flows.',
        },
        {
          title: 'Custom WordPress Development',
          desc: 'Clean, responsive WordPress builds tailored for brand authority, lead capture, and sub-second speed.',
        },
        {
          title: 'Checkout, Bundle & AOV Upgrades',
          desc: 'Quantity breaks, one-click upsells, and streamlined mobile purchase funnels built to lift revenue per visitor.',
        },
        {
          title: 'Speed & Core Web Vitals',
          desc: 'Lightweight theme engineering and script optimization for instant mobile loading across every device.',
        },
      ],
    },
    {
      id: 'ai-ugc-ads',
      title: 'AI UGC Ads',
      icon: Video,
      desc: 'Scale direct-response video production without creator bottlenecks. We engineer ultra-realistic AI UGC ad variations, scroll-stopping hooks, and multilingual creatives built for rapid social testing.',
      offerings: [
        {
          title: 'AI Creator Hook Variations',
          desc: 'Dozens of visual and spoken opening hooks tested rapidly to maximize 3-second thumbstop rates.',
        },
        {
          title: 'Direct-Response Video Scripts',
          desc: 'Problem-agitate-solve product storytelling formatted natively for Meta Reels, TikTok, and Snapchat.',
        },
        {
          title: 'Multilingual Ad Localization',
          desc: 'Launch winning UGC concepts across international English, European, and regional markets in days.',
        },
      ],
    },
    {
      id: 'ecommerce',
      title: 'E-Commerce',
      icon: ShoppingBag,
      desc: 'Complete end-to-end e-commerce growth infrastructure—combining offer positioning, catalog merchandising, retention email flows, and multi-channel scaling built around real unit economics.',
      offerings: [
        {
          title: 'Storefront Scaling Architecture',
          desc: 'Product page clarity, offer structuring, and merchandising built specifically for cold paid traffic.',
        },
        {
          title: 'Lifecycle & Retention Flows',
          desc: 'Automated abandoned cart recovery, post-purchase upsells, and repeat-buyer campaigns to boost LTV.',
        },
        {
          title: 'Unit Economics & MER Diagnostics',
          desc: 'Weekly cohort tracking across contribution margin, AOV, and blended acquisition efficiency.',
        },
      ],
    },
    {
      id: 'performance',
      title: 'Performance Ads',
      icon: TrendingUp,
      desc: 'Disciplined direct-response media buying focused strictly on contribution margin and measurable ROAS—combining rigorous A/B creative testing with algorithmic bid scaling.',
      offerings: [
        {
          title: 'Creative Audits & Hook Strategy',
          desc: 'Eliminating ad fatigue with data-backed thumbstop hooks and clear offer framing.',
        },
        {
          title: 'Iterative A/B Creative Testing',
          desc: 'Structured variable isolation across Meta and TikTok to scale winning concepts fast.',
        },
        {
          title: 'Full-Funnel Retargeting',
          desc: 'Sequential messaging across awareness, consideration, and dynamic cart recovery.',
        },
      ],
    },
  ];

  const featuredReviews = testimonials.slice(0, 6);
  const featuredStudies = caseStudies.slice(0, 6);

  const faqs = [
    {
      q: 'What does an Intrax Solutions brand & digital transformation include?',
      a: 'Our transformation spans technical storefront engineering, brand identity positioning, full-funnel paid acquisition, and conversion rate optimization—aligning every digital touchpoint around profitable growth.',
    },
    {
      q: 'How does Intrax Solutions deliver measurable increases in conversions and revenue?',
      a: 'We combine deep analytics, structured A/B creative testing, page-speed optimization, and checkout funnel diagnostics so more of your existing and paid traffic converts into high-LTV customers.',
    },
    {
      q: 'How precisely do you target ideal buyers across Meta, TikTok, and Google?',
      a: 'We implement server-side attribution, custom audience segmentation, lookalike modeling, and high-intent search keyword matrices to connect your offers with ready-to-buy prospects.',
    },
    {
      q: 'Why choose Intrax Solutions over traditional marketing agencies?',
      a: 'Traditional agencies operate in silos. Intrax Solutions unifies web engineering, creative direction, and performance media under transparent unit-economics KPIs with direct leadership oversight.',
    },
    {
      q: 'How quickly can we onboard and start seeing campaign momentum?',
      a: 'After an initial 30-minute strategy session and full account diagnostic, onboarding completes within days and structured acquisition testing launches immediately with transparent weekly reporting.',
    },
  ];

  return (
    <div className="bg-[#FFFFFF] text-[#0F172A] font-sans selection:bg-[#086CE8] selection:text-white overflow-x-hidden">
      {/* Banner / Hero Section (Animated Banner Area) */}
      <section className="relative pt-6 sm:pt-8 pb-6 sm:pb-8 bg-[#FFFFFF] overflow-hidden">
        <BackgroundEffects mode={resolvedTheme === 'dark' ? 'icons' : 'light-icons'} seed={0} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-5xl mx-auto"
          >
            <p className="text-[#086CE8] text-xs font-bold uppercase tracking-[0.2em] mb-3">
              Intrax Solutions · Digital Technology &amp; Growth Agency
            </p>
            <h1 className="text-4xl sm:text-6xl lg:text-[4.1rem] font-display font-extrabold uppercase leading-[1.04] tracking-tight mb-4 text-[#0F172A] text-balance">
              #1 <span className="text-[#086CE8]">E-Commerce</span> Growth Partner.{' '}
              <br className="hidden sm:block" />
              Scale Your <span className="text-[#086CE8] font-extrabold">Brand.</span>
            </h1>
            <p className="text-[#64748B] text-base sm:text-lg max-w-3xl mx-auto leading-relaxed mb-6 font-medium">
              Intrax Solutions unifies performance media, Shopify &amp; WordPress engineering, and
              conversion architecture to help ambitious brands scale globally with predictable returns.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-left">
              {[
                {
                  text: 'End-to-end Marketing Operations (MOM) engineered to streamline your growth engine.',
                  icon: Zap,
                },
                {
                  text: 'Dedicated performance & technical execution for both B2B and D2C brands.',
                  icon: Briefcase,
                },
                {
                  text: 'Unified integration of paid media and organic acquisition channels for compounding scale.',
                  icon: Sparkles,
                },
                {
                  text: 'Reach high-intent audiences and multiply net revenue through data-backed campaigns.',
                  icon: BarChart3,
                },
              ].map((card, i) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.06 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="glass-surface p-4 rounded-2xl flex flex-col items-start transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(8,108,232,0.1)] group"
                  >
                    <div className="mb-3 w-10 h-10 rounded-xl bg-[#F0F6FF] flex items-center justify-center group-hover:bg-[#086CE8] transition-colors">
                      <Icon
                        className="text-[#086CE8] group-hover:text-white transition-colors"
                        size={20}
                      />
                    </div>
                    <p className="text-sm font-medium text-[#334155] leading-relaxed">{card.text}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Post-Banner CTA Buttons & Partner Brand Marquee */}
      <section className="py-5 sm:py-6 bg-[#FFFFFF]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link to="/contact">
              <Button size="lg" variant="black" className="uppercase tracking-wider">
                Book Your Strategy Call
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button size="lg" variant="outline" className="uppercase tracking-wider">
                Explore Case Studies
              </Button>
            </Link>
          </div>

          {brandNames.length > 0 && (
            <div className="mt-5 pt-2 overflow-hidden relative marquee-wrapper">
              <div className="marquee-track whitespace-nowrap gap-14 items-center">
                {[...brandNames, ...brandNames].map((name, i) => (
                  <span
                    key={i}
                    className="text-lg sm:text-xl font-display font-bold text-[#0F172A]/40 uppercase tracking-wider hover:text-[#086CE8] transition-colors cursor-default"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-6 sm:py-8 bg-[#F8FAFC] text-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8]">
              Core Capabilities
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold uppercase mt-1.5 mb-2 text-[#0F172A] tracking-tight leading-tight text-balance">
              We Design &amp; Deliver{' '}
              <span className="text-[#086CE8]">Performance-Focused</span> Campaigns
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto text-sm sm:text-base">
              Five focused service pillars engineered to turn acquisition spend into predictable,
              profitable growth. Expand any service below to view specific channels and deliverables.
            </p>
          </div>

          <div className="space-y-3.5">
            {services.map((srv, idx) => {
              const Icon = srv.icon;
              const isOpen = !!expandedServices[srv.id];
              return (
                <div
                  key={srv.id}
                  className="group glass-surface rounded-2xl p-4 sm:p-5 transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(8,108,232,0.1)]"
                >
                  <div className="flex flex-col md:flex-row gap-4 items-start">
                    <div className="shrink-0">
                      <div className="w-11 h-11 bg-[#0F172A] rounded-full flex items-center justify-center text-base font-display font-extrabold text-white group-hover:bg-[#086CE8] transition-colors shadow-sm tabular-nums">
                        {idx + 1}
                      </div>
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center gap-3 mb-1.5">
                        <h3 className="text-xl sm:text-2xl font-display font-bold text-[#0F172A] group-hover:text-[#086CE8] transition-colors">
                          {srv.title}
                        </h3>
                        <Icon className="text-[#086CE8] shrink-0" size={20} />
                      </div>
                      <p className="text-[#64748B] leading-relaxed text-sm sm:text-base mb-2.5">
                        {srv.desc}
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleService(srv.id)}
                        aria-expanded={isOpen}
                        className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-widest text-[#086CE8] hover:text-[#0F172A] transition-colors cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#086CE8]"
                      >
                        <span>{isOpen ? 'Read Less' : 'Read More'}</span>
                        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>

                      {isOpen && (
                        <div className="mt-4 pt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {srv.offerings.map((off, oIdx) => (
                            <div
                              key={oIdx}
                              className="bg-[#F8FAFC] rounded-xl p-3.5"
                            >
                              <h4 className="font-display font-bold text-sm text-[#0F172A] mb-1">
                                {off.title}
                              </h4>
                              <p className="text-xs text-[#64748B] leading-relaxed">{off.desc}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Purpose / Mission */}
      <section className="py-6 sm:py-8 bg-[#FFFFFF] text-[#0F172A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8]">
            Our Purpose
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold uppercase mt-1.5 mb-5 text-[#0F172A] text-balance">
            Our <span className="text-[#086CE8]">Mission</span>
          </h2>
          <div className="bg-[#F8FAFC] p-5 sm:p-7 rounded-3xl shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
            <p className="text-lg sm:text-2xl font-display font-bold text-[#0F172A] leading-relaxed mb-4 text-balance">
              “Intrax Solutions represents a forward-looking digital team. Since 2022, we have grown
              into a dedicated force of specialists focused on delivering measurable engineering and
              performance excellence.”
            </p>
            <div className="my-4 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#102B58] to-[#086CE8] flex items-center justify-center shadow-[0_10px_28px_rgba(8,108,232,0.28)]">
                <Target className="text-white" size={28} />
              </div>
            </div>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-medium max-w-3xl mx-auto">
              Our team goes beyond basic campaign execution—we partner closely with you to understand
              the core of your commerce business. From conversion architecture to high-ROI scaling, we
              solve growth bottlenecks systematically.
            </p>
          </div>
        </div>
      </section>

      {/* Meet the Visionary */}
      <section className="py-6 sm:py-8 bg-[#F8FAFC] text-[#0F172A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8] block mb-1.5">
              Leadership
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#0F172A] leading-tight mb-1.5">
              Meet the <span className="text-[#086CE8]">Visionary</span>
            </h2>
            <p className="text-[#64748B] font-semibold text-xs sm:text-sm uppercase tracking-[0.16em]">
              The Mind Behind Intrax Solutions
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[28px] [&_img]:!p-3 [&_img]:!object-cover [&_img]:!object-center">
            <VisionaryFrame
              src={VISIONARY_DATA.image}
              alt={VISIONARY_DATA.name}
              name={VISIONARY_DATA.name}
              role={VISIONARY_DATA.role}
            />
            <div className="mt-6 glass-surface rounded-3xl p-5 sm:p-6 text-left">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 mb-3">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A]">
                    {VISIONARY_DATA.name}
                  </h3>
                  <p className="text-[#086CE8] font-bold text-xs uppercase tracking-widest mt-1">
                    {VISIONARY_DATA.role} · {VISIONARY_DATA.company}
                  </p>
                </div>
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-[#F0F6FF] text-xs font-bold text-[#102B58] w-fit tabular-nums">
                  $10M+ Ad Spend Managed
                </span>
              </div>
              <p className="text-[#475569] leading-relaxed text-sm sm:text-base mb-5">
                {VISIONARY_DATA.shortBio}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href={VISIONARY_DATA.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="black" size="md">
                    <MessageCircle size={18} className="mr-2" />
                    <span>Contact Us on WhatsApp</span>
                  </Button>
                </a>
                <Link to="/visionary">
                  <Button variant="outline" size="md">
                    <span>View More</span>
                    <ArrowRight size={17} className="ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Feedback / Testimonials (Right-to-Left Horizontal Scrolling) */}
      <section className="py-6 sm:py-8 bg-[#FFFFFF] text-[#0F172A] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8]">
            Client Feedback
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#0F172A] mt-1.5 mb-2">
            Our Clients Just <span className="text-[#086CE8]">Loved</span> Working With Us
          </h2>
          <p className="text-[#64748B] font-semibold text-xs sm:text-sm uppercase tracking-widest">
            Will Your Brand Be Our Next Success Story?
          </p>
        </div>

        <div className="overflow-hidden marquee-wrapper py-2">
          {isLoading ? (
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-5">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-[#F8FAFC] rounded-2xl p-5 min-h-[190px] flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#E3EAF3] shrink-0" />
                      <div className="space-y-2 flex-1">
                        <div className="h-4 w-28 rounded bg-[#E3EAF3]" />
                        <div className="h-3 w-36 rounded bg-[#F1F5F9]" />
                      </div>
                    </div>
                    <div className="space-y-2 pt-2">
                      <div className="h-3.5 w-full rounded bg-[#F1F5F9]" />
                      <div className="h-3.5 w-4/5 rounded bg-[#F1F5F9]" />
                    </div>
                  </div>
                  <div className="h-3 w-28 rounded bg-[#E3EAF3]" />
                </div>
              ))}
            </div>
          ) : featuredReviews.length > 0 ? (
            <div className="marquee-track gap-5 px-3">
              {[...featuredReviews, ...featuredReviews].map((rev, i) => (
                <div
                  key={`${rev.id}-${i}`}
                  className="w-[310px] sm:w-[360px] shrink-0 bg-[#F8FAFC] rounded-2xl p-5 transition-shadow hover:shadow-[0_12px_30px_rgba(8,108,232,0.1)] flex flex-col justify-between min-h-[200px]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <div className="flex items-center gap-3 min-w-0">
                        {rev.profileImage ? (
                          <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0">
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
                            className={`w-11 h-11 rounded-xl bg-gradient-to-br ${rev.avatarBg} text-white font-display font-bold text-xs flex items-center justify-center shrink-0`}
                          >
                            {rev.initials}
                          </div>
                        )}
                        <div className="min-w-0">
                          <h3 className="font-display font-bold text-base text-[#0F172A] truncate">
                            {rev.name}
                          </h3>
                          <p className="text-xs font-semibold text-[#64748B] truncate">
                            {rev.role}
                            {rev.company ? `, ${rev.company}` : ''}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1 mb-2">
                      {[...Array(rev.rating)].map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className="text-[#086CE8] fill-[#086CE8]"
                          size={13}
                        />
                      ))}
                    </div>
                    <p className="text-[#334155] text-xs sm:text-sm leading-relaxed line-clamp-3">
                      “{rev.text}”
                    </p>
                  </div>
                  {rev.outcome && (
                    <div className="pt-2.5 mt-2.5 flex items-center justify-between text-xs font-bold text-[#086CE8]">
                      <span>{rev.outcome}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="text-center mt-5 px-4">
          <Link to="/testimonials">
            <Button variant="black" size="lg">
              <span>View More Testimonials</span>
              <ArrowRight size={18} className="ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Verified Performance / Real-Time Results (Right-to-Left Horizontal Scrolling) */}
      <section className="py-6 sm:py-8 bg-[#F8FAFC] text-[#0F172A] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8]">
            Verified Performance
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold mt-1.5 mb-2 text-[#0F172A]">
            Real-Time <span className="text-[#086CE8]">Results</span>
          </h2>
          <p className="text-[#64748B] max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Every strategy is tailored around your brand&apos;s unit economics and executed for
            measurable, repeatable returns. Click any case study preview to inspect full metrics.
          </p>
        </div>

        <div className="overflow-hidden marquee-wrapper py-2">
          {isLoading ? (
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-5 flex flex-col justify-between shadow-sm"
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
                  <div className="rounded-xl h-52 overflow-hidden">
                    <BrandMediaFallback size="md" />
                  </div>
                </div>
              ))}
            </div>
          ) : featuredStudies.length > 0 ? (
            <div className="marquee-track-slow gap-6 px-4">
              {[...featuredStudies, ...featuredStudies].map((study, idx) => {
                const modIdx = idx % featuredStudies.length;
                return (
                  <div
                    key={`${study.id}-${idx}`}
                    className="w-[320px] sm:w-[390px] lg:w-[430px] shrink-0 bg-white rounded-2xl p-4 sm:p-5 shadow-[0_10px_28px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_34px_rgba(8,108,232,0.12)] transition-shadow group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-3 mb-2.5">
                        <div>
                          <h3 className="text-xl font-display font-bold text-[#0F172A] group-hover:text-[#086CE8] transition-colors">
                            {study.storyLabel}
                          </h3>
                          {study.storeName && (
                            <p className="text-xs font-semibold text-[#64748B] mt-0.5">
                              {study.storeName}
                            </p>
                          )}
                        </div>
                        <span className="bg-[#086CE8] text-white px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap">
                          {study.badge}
                        </span>
                      </div>
                      <p className="text-[#475569] text-sm leading-relaxed mb-3.5 line-clamp-3">
                        {study.summary}
                      </p>
                    </div>
                    <div
                      onClick={() => setActiveCaseStudyIdx(modIdx)}
                      onContextMenu={(e) => e.preventDefault()}
                      className="relative rounded-xl h-48 overflow-hidden cursor-pointer bg-[#080D18]"
                    >
                      <ProtectedMedia
                        src={study.image}
                        alt={`Intrax Solutions ${study.storyLabel}`}
                        imgClassName="w-full h-full object-cover"
                        logoSize="md"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveCaseStudyIdx(modIdx);
                        }}
                        aria-label={`Inspect ${study.storyLabel}`}
                        className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#0F172A]/85 hover:bg-[#086CE8] text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                      >
                        <Maximize2 size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : null}
        </div>

        <div className="text-center mt-5 px-4">
          <Link to="/portfolio">
            <Button variant="black" size="lg" className="uppercase tracking-wider">
              <span>View All Case Studies</span>
              <ArrowRight size={18} className="ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Campaign & Ad Video Reels Section (Right-to-Left Horizontal Scrolling) */}
      {(isLoading || videoReviews.length > 0) && (
        <section className="py-6 sm:py-8 bg-[#FFFFFF] text-[#0F172A] overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8]">
              Creative &amp; Ad Showreels
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold mt-1.5 mb-2 text-[#0F172A] text-balance">
              Brand <span className="text-[#086CE8]">Video</span> Showcase
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Direct-response campaign visuals and video reels built across Meta, TikTok, and
              YouTube. Hover to pause or click any reel to watch in full screen.
            </p>
          </div>

          <div className="overflow-hidden marquee-wrapper py-2">
            {isLoading ? (
              <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-5">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="bg-[#F8FAFC] rounded-2xl p-4 h-72" />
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
                      className="w-[310px] sm:w-[360px] shrink-0 bg-[#F8FAFC] rounded-2xl p-4 hover:shadow-[0_14px_34px_rgba(8,108,232,0.1)] transition-shadow group cursor-pointer flex flex-col justify-between"
                    >
                      <div className="mb-3.5 flex-1 flex items-center">
                        <AdaptiveVideoFrame
                          videoUrl={reel.videoUrl}
                          posterUrl={reel.posterUrl}
                          frameFit={reel.frameFit || 'adapt'}
                          fixedHeightClass="h-48 w-full"
                          maxAdaptHeightClass="max-h-[320px]"
                          autoPlay
                          muted
                          loop
                        >
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/75 via-transparent to-[#0F172A]/20 pointer-events-none" />
                          <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-lg bg-[#086CE8] text-white text-[11px] font-bold">
                            {reel.metricBadge}
                          </span>
                          <span className="absolute bottom-3 right-3 z-10 px-2 py-0.5 rounded bg-[#0F172A]/85 text-white text-[11px] font-bold tabular-nums">
                            {reel.duration}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveVideoIdx(modIdx);
                            }}
                            aria-label={`Play ${reel.brand} video reel`}
                            className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-white/95 text-[#086CE8] group-hover:bg-[#086CE8] group-hover:text-white shadow-xl flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Play size={20} className="fill-current ml-0.5" />
                          </button>
                        </AdaptiveVideoFrame>
                      </div>

                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h3 className="font-display font-bold text-lg text-[#0F172A] group-hover:text-[#086CE8] transition-colors truncate">
                            {reel.brand}
                          </h3>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] shrink-0">
                            {reel.category}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-[#334155] mb-1">
                          {reel.title}
                        </p>
                        <p className="text-xs text-[#64748B] leading-relaxed line-clamp-2">
                          {reel.summary}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Process Grid */}
      <section className="py-6 sm:py-8 bg-[#F8FAFC] text-[#0F172A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#0F172A] mb-1.5 text-balance">
              Trust <span className="text-[#086CE8]">Intrax Solutions&apos;</span> Process
            </h2>
            <p className="text-[#64748B] font-bold text-xs sm:text-sm uppercase tracking-widest">
              Certified Growth &amp; Performance Specialists
            </p>
          </div>

          <div className="relative">
            <div className="flex md:hidden justify-center mb-4">
              <div className="w-12 h-12 rounded-2xl bg-white rotate-45 flex items-center justify-center shadow-[0_10px_24px_rgba(8,108,232,0.18)]">
                <div className="-rotate-45">
                  <Logo variant={resolvedTheme === 'dark' ? 'dark' : 'light'} size="sm" showWordmark={false} />
                </div>
              </div>
            </div>
            <div className="hidden md:flex absolute inset-0 items-center justify-center z-20 pointer-events-none">
              <div className="w-16 h-16 rounded-2xl bg-white rotate-45 flex items-center justify-center shadow-[0_12px_32px_rgba(8,108,232,0.2)]">
                <div className="-rotate-45">
                  <Logo variant={resolvedTheme === 'dark' ? 'dark' : 'light'} size="md" showWordmark={false} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 relative z-10">
              {[
                {
                  num: '01',
                  title: 'Flexible Integration',
                  desc: 'Our engineering and marketing teams adapt seamlessly to your business objectives—scaling velocity while maintaining strict efficiency benchmarks.',
                  align: 'md:text-right md:items-end md:pr-10',
                },
                {
                  num: '02',
                  title: 'Advanced Protection',
                  desc: 'We deploy resilient server-side tracking and privacy-first attribution architecture so signal loss never slows down your acquisition performance.',
                  align: 'md:text-left md:items-start md:pl-10',
                },
                {
                  num: '03',
                  title: 'Audience Enhancement',
                  desc: 'Deep customer telemetry and behavioral optimization help you build first-party data equity rather than relying purely on rented ad channels.',
                  align: 'md:text-right md:items-end md:pr-10',
                },
                {
                  num: '04',
                  title: 'Full Transparency',
                  desc: 'Zero black-box reporting. You receive real-time clarity into spend allocation, conversion funnels, creative diagnostics, and net ROI.',
                  align: 'md:text-left md:items-start md:pl-10',
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className={`bg-white p-5 rounded-2xl shadow-[0_8px_24px_rgba(15,23,42,0.045)] flex flex-col ${step.align}`}
                >
                  <span className="text-xs font-bold uppercase tracking-widest text-[#086CE8] mb-1">
                    Step {step.num}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-display font-bold mb-1.5 text-[#0F172A]">
                    {step.title}
                  </h3>
                  <p className="text-[#64748B] leading-relaxed max-w-sm text-sm sm:text-base">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Strategy Consultation / Calendly */}
      <section className="py-6 sm:py-8 bg-[#FFFFFF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-[0_18px_50px_rgba(15,23,42,0.08)] bg-white">
            <div className="p-5 sm:p-8 flex flex-col justify-center bg-[#F8FAFC]">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8] mb-2">
                Strategy Consultation
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold leading-tight text-[#0F172A] mb-3">
                Ready to Scale With <span className="text-[#086CE8]">Intrax Solutions?</span>
              </h2>
              <p className="text-[#475569] text-sm sm:text-base leading-relaxed mb-5">
                Let our dedicated{' '}
                <span className="text-[#086CE8] font-bold">Digital Growth Specialists</span> audit
                your current funnel and map out your highest-leverage growth opportunities.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white shadow-xs flex items-center justify-center text-[#086CE8] shrink-0">
                    <Calendar size={18} />
                  </div>
                  <span className="font-semibold text-sm sm:text-base text-[#0F172A]">
                    30 Minute Strategy Session
                  </span>
                </div>
                <div className="flex items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white shadow-xs flex items-center justify-center text-[#086CE8] shrink-0">
                    <Video size={18} />
                  </div>
                  <span className="font-semibold text-sm sm:text-base text-[#0F172A]">
                    Web conferencing details provided automatically
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-[#F0F6FF] p-4 sm:p-6 flex flex-col justify-center">
              <div className="text-center mb-3">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0F172A]">
                  Select a Date &amp; Time
                </h3>
                <p className="text-xs text-[#086CE8] font-bold uppercase tracking-widest mt-1">
                  30 Minute Strategy Session
                </p>
              </div>
              <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                <CalendlyEmbed url="https://calendly.com/intraxmedia/30min" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Common Questions / FAQ */}
      <section className="py-6 sm:py-8 bg-[#FFFFFF] text-[#0F172A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8]">
              Common Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#0F172A] mt-1.5 mb-2">
              Frequently Asked Questions
            </h2>
            <div className="h-1 w-16 bg-[#086CE8] mx-auto rounded-full" />
          </div>

          <div className="space-y-2.5">
            {faqs.map((faq, idx) => {
              const isFaqOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl overflow-hidden bg-[#F8FAFC] transition-shadow hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isFaqOpen}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#086CE8] transition-colors cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-display font-bold text-[#0F172A] pr-6">
                      {faq.q}
                    </span>
                    {isFaqOpen ? (
                      <ChevronUp className="text-[#086CE8] shrink-0" size={20} />
                    ) : (
                      <ChevronDown className="text-[#64748B] shrink-0" size={20} />
                    )}
                  </button>
                  {isFaqOpen && (
                    <div className="px-4 sm:px-5 pb-4 pt-1 text-[#64748B] text-sm sm:text-base leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center mt-6">
            <Link to="/contact">
              <Button variant="black" size="lg" className="uppercase tracking-wider">
                Book My Strategy Slot
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <CaseStudyModal
        studies={featuredStudies}
        activeIndex={activeCaseStudyIdx}
        onClose={() => setActiveCaseStudyIdx(null)}
        onChangeIndex={setActiveCaseStudyIdx}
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

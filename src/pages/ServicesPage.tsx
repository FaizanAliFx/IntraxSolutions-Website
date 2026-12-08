import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Cpu,
  Layers,
  Share2,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Video,
} from 'lucide-react';
import { Button } from '../components/Button';

export const ServicesPage: React.FC = () => {
  const { section } = useParams<{ section?: string }>();
  const [expandedService, setExpandedService] = useState<string>('paid-social');

  useEffect(() => {
    if (section) {
      const match = document.getElementById(section);
      if (match) {
        setTimeout(() => {
          match.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    }
  }, [section]);

  const servicePillars = [
    {
      id: 'paid-social',
      title: 'Paid Social Agency',
      subtitle: 'Full-Funnel Acquisition Across Social Platforms',
      icon: Share2,
      desc: 'Turn social feeds into a predictable customer acquisition engine. We architect structured campaigns backed by audience telemetry and high-retention creative to convert cold prospects into loyal buyers.',
      deliverables: [
        {
          title: 'Meta Ads (Facebook & Instagram)',
          detail: 'Structured prospecting, lookalike testing, Advantage+ shopping, and dynamic catalog retargeting tuned for net contribution margin.',
        },
        {
          title: 'TikTok & Snapchat Ads',
          detail: 'Native short-form direct-response video funnels engineered for lower CPMs, rapid hook testing, and viral D2C momentum.',
        },
        {
          title: 'Google Search & Shopping',
          detail: 'High-intent Search keyword matrices, Performance Max bidding, and Google Merchant Center feed optimization.',
        },
      ],
    },
    {
      id: 'shopify-cro-wordpress',
      title: 'Shopify CRO & WordPress',
      subtitle: 'High-Converting Storefront & Web Engineering',
      icon: Code2,
      desc: 'Fast, conversion-engineered Shopify storefronts and custom WordPress websites built to turn paid and organic traffic into higher checkout completion rates and larger order values.',
      deliverables: [
        {
          title: 'Shopify Conversion Architecture',
          detail: 'High-converting product pages, sticky slide-out cart drawers, trust proof modules, and friction-free mobile checkouts.',
        },
        {
          title: 'AOV, Bundles & Upsell Flows',
          detail: 'Tiered quantity breaks, post-purchase one-click offers, and smart cross-sells designed to lift revenue per visitor.',
        },
        {
          title: 'Custom WordPress & Core Web Vitals',
          detail: 'Lightweight responsive WordPress engineering with sub-second page speeds and lead-capture integrations.',
        },
      ],
    },
    {
      id: 'ai-ugc-ads',
      title: 'AI UGC Ads',
      subtitle: 'High-Velocity Direct-Response Video Creatives',
      icon: Video,
      desc: 'Scale direct-response video output without creator bottlenecks. We engineer realistic AI UGC ad concepts, scroll-stopping opening hooks, and multilingual variations built for rapid creative testing.',
      deliverables: [
        {
          title: 'Thumbstop Hook Iterations',
          detail: 'Dozens of visual and spoken opening hooks tested every sprint to maximize 3-second hold rates and lower CPA.',
        },
        {
          title: 'Direct-Response Ad Scripting',
          detail: 'Problem-agitate-solve product storytelling formatted natively for Meta Reels, TikTok, and YouTube Shorts.',
        },
        {
          title: 'Multilingual Localization',
          detail: 'Deploy winning ad creatives into US, UK, European, and regional commerce markets within days.',
        },
      ],
    },
    {
      id: 'ecommerce',
      title: 'E-Commerce Scaling',
      subtitle: 'End-to-End D2C & B2B Growth Infrastructure',
      icon: ShoppingBag,
      desc: 'Unified e-commerce scaling combining offer positioning, merchandising strategy, lifecycle email/SMS retention, and multi-channel media scaling built around real unit economics.',
      deliverables: [
        {
          title: 'Merchandising & Offer Framing',
          detail: 'Product positioning, bundle structuring, and landing page clarity designed specifically for cold paid traffic.',
        },
        {
          title: 'Email & Lifecycle Retention',
          detail: 'Automated welcome flows, abandoned cart recovery, post-purchase winbacks, and repeat-buyer LTV sequences.',
        },
        {
          title: 'Unit Economics & MER Diagnostics',
          detail: 'Weekly cohort telemetry monitoring CAC, contribution margin, AOV, and blended marketing efficiency.',
        },
      ],
    },
    {
      id: 'performance',
      title: 'Performance Ads',
      subtitle: 'Profit-Focused Media Buying & Creative Testing',
      icon: TrendingUp,
      desc: 'Disciplined direct-response media buying focused strictly on measurable ROAS and contribution profit—combining structured variable isolation with algorithmic bid scaling.',
      deliverables: [
        {
          title: 'Creative Fatigue Diagnostics',
          detail: 'Weekly ad-level breakdown tracking hook rate, hold rate, CTR, and CPA so winning budgets never stall.',
        },
        {
          title: 'A/B Creative Testing Matrix',
          detail: 'Isolated variable testing across angles, offers, headlines, and creators to uncover breakout scaling winners.',
        },
        {
          title: 'Full-Funnel Retargeting',
          detail: 'Sequential messaging across awareness, consideration, social proof, and dynamic cart recovery.',
        },
      ],
    },
  ];

  const channels = [
    { name: 'Meta & Instagram Ads', tag: 'Paid Social' },
    { name: 'TikTok Performance Ads', tag: 'Short-Form Video' },
    { name: 'Google Shopping & Search', tag: 'High-Intent Search' },
    { name: 'Shopify Plus & CRO', tag: 'Store Engineering' },
    { name: 'WordPress Custom Builds', tag: 'Web Engineering' },
    { name: 'Server-Side CAPI & GA4', tag: 'Attribution' },
  ];

  const sprintSteps = [
    {
      num: '01',
      title: 'Account & Funnel Audit',
      desc: 'We diagnose your ad accounts, storefront conversion leaks, unit economics, and attribution gaps before spending a single dollar.',
    },
    {
      num: '02',
      title: 'Storefront & Tracking Build',
      desc: 'We optimize product pages, speed, AOV bundles, and server-side pixel tracking so every click and conversion is captured cleanly.',
    },
    {
      num: '03',
      title: 'Creative & Campaign Launch',
      desc: 'Structured paid social and AI UGC creative matrices launch across Meta, TikTok, and Google with isolated testing budgets.',
    },
    {
      num: '04',
      title: 'Scale & Transparent Reporting',
      desc: 'Winning angles are scaled with strict MER and contribution-margin targets alongside clear weekly leadership reporting.',
    },
  ];

  return (
    <div className="bg-[#FFFFFF] text-[#0F172A] font-sans overflow-x-hidden">
      {/* Section 1: Services Hero */}
      <section id="services-hero" className="pt-6 sm:pt-8 pb-6 sm:pb-8 bg-[#FFFFFF] text-center">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#086CE8] text-xs font-bold uppercase tracking-[0.2em] mb-2">
            Intrax Solutions Capabilities
          </p>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-[#0F172A] uppercase tracking-tight leading-[1.05] mb-3 text-balance">
            Full-Funnel Growth <span className="text-[#086CE8]">Services</span>
          </h1>
          <p className="text-[#64748B] max-w-2xl mx-auto text-sm sm:text-base leading-relaxed mb-5">
            Performance media buying, conversion-engineered Shopify &amp; WordPress storefronts, and
            AI UGC creative systems unified under one accountable growth team.
          </p>

          <div className="flex flex-wrap justify-center gap-2.5 mb-5">
            {servicePillars.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => {
                  setExpandedService(pillar.id);
                  document.getElementById(pillar.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="px-4 py-2 rounded-full bg-[#F8FAFC] hover:bg-[#086CE8] text-[#334155] hover:text-white text-xs font-display font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
              >
                {pillar.title}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/contact">
              <Button variant="black" size="md" className="uppercase tracking-wider">
                <span>Book Strategy Call</span>
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button variant="outline" size="md" className="uppercase tracking-wider">
                Explore Client Results
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: Core Service Pillars */}
      <section id="service-pillars" className="py-6 sm:py-8 bg-[#F8FAFC] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8]">
              Core Service Pillars
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-[#0F172A] mt-1.5">
              Engineered for <span className="text-[#086CE8]">Profitable Scale</span>
            </h2>
          </div>

          <div className="space-y-4">
            {servicePillars.map((srv, idx) => {
              const Icon = srv.icon;
              const isOpen = expandedService === srv.id;
              return (
                <div
                  key={srv.id}
                  id={srv.id}
                  className="bg-white rounded-2xl p-4 sm:p-6 shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(8,108,232,0.1)] transition-shadow scroll-mt-24"
                >
                  <div className="flex flex-col md:flex-row gap-4 items-start">
                    <div className="w-11 h-11 rounded-xl bg-[#0F172A] text-white flex items-center justify-center font-display font-extrabold text-base shrink-0">
                      0{idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-1.5">
                        <div className="flex items-center gap-2.5">
                          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#0F172A]">
                            {srv.title}
                          </h3>
                          <Icon size={20} className="text-[#086CE8]" />
                        </div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#086CE8] bg-[#F0F6FF] px-3 py-1 rounded-lg">
                          {srv.subtitle}
                        </span>
                      </div>
                      <p className="text-[#64748B] text-sm sm:text-base leading-relaxed mb-3">
                        {srv.desc}
                      </p>
                      <button
                        type="button"
                        onClick={() => setExpandedService(isOpen ? '' : srv.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-widest text-[#086CE8] hover:text-[#0F172A] cursor-pointer"
                      >
                        <span>{isOpen ? 'Hide Deliverables' : 'View Deliverables'}</span>
                        {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                      </button>

                      {isOpen && (
                        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3.5">
                          {srv.deliverables.map((item, dIdx) => (
                            <div key={dIdx} className="bg-[#F8FAFC] rounded-xl p-4">
                              <div className="flex items-center gap-2 mb-1">
                                <CheckCircle2 size={15} className="text-[#086CE8] shrink-0" />
                                <h4 className="font-display font-bold text-sm text-[#0F172A]">
                                  {item.title}
                                </h4>
                              </div>
                              <p className="text-xs text-[#64748B] leading-relaxed">{item.detail}</p>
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

      {/* Section 3: Platforms & Technical Stack */}
      <section id="channels" className="py-6 sm:py-8 bg-[#FFFFFF] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8]">
              Channels &amp; Stack
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-[#0F172A] mt-1.5">
              Platforms &amp; <span className="text-[#086CE8]">Engineering Stack</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {channels.map((ch, idx) => (
              <div
                key={idx}
                className="bg-[#F8FAFC] rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 hover:bg-[#F0F6FF] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white shadow-xs flex items-center justify-center text-[#086CE8] shrink-0">
                    {idx % 3 === 0 ? <BarChart3 size={19} /> : idx % 3 === 1 ? <Cpu size={19} /> : <Layers size={19} />}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-[#0F172A]">
                      {ch.name}
                    </h3>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                      {ch.tag}
                    </p>
                  </div>
                </div>
                <Sparkles size={16} className="text-[#086CE8] shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: 4-Step Delivery Sprint */}
      <section id="delivery-process" className="py-6 sm:py-8 bg-[#F8FAFC] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8]">
              How We Work
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-[#0F172A] mt-1.5">
              Our 4-Step <span className="text-[#086CE8]">Execution Sprint</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {sprintSteps.map((step) => (
              <div
                key={step.num}
                className="bg-white rounded-2xl p-5 shadow-[0_8px_24px_rgba(15,23,42,0.05)]"
              >
                <span className="inline-block px-2.5 py-1 rounded-lg bg-[#F0F6FF] text-[#086CE8] text-xs font-extrabold tabular-nums mb-2.5">
                  Step {step.num}
                </span>
                <h3 className="font-display font-bold text-lg text-[#0F172A] mb-1.5">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Bottom CTA */}
      <section id="services-cta" className="py-6 sm:py-8 bg-[#FFFFFF] text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-[#0F172A] mb-2">
            Ready to Scale Your <span className="text-[#086CE8]">Growth Engine?</span>
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] mb-5">
            Book a 30-minute strategy session to audit your current campaigns, creative velocity,
            and storefront conversion funnel.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/contact">
              <Button variant="black" size="lg" className="uppercase tracking-wider">
                Book Your Strategy Call
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button variant="outline" size="lg" className="uppercase tracking-wider">
                View Case Studies
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

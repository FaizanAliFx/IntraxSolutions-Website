import React, { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Globe,
  Layers,
  MessageCircle,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Users,
  Video,
  XCircle,
} from 'lucide-react';
import { Button } from '../components/Button';
import { ProtectedMedia } from '../components/ProtectedMedia';
import { VisionaryFrame } from '../components/VisionaryFrame';
import { SITE_IMAGES, VISIONARY_DATA } from '../data/siteData';

export const AboutPage: React.FC = () => {
  const location = useLocation();
  const { section } = useParams<{ section?: string }>();

  useEffect(() => {
    if (section) {
      const el = document.getElementById(section);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location, section]);

  const domains = [
    {
      title: 'Paid Social Agency',
      icon: Share2,
      desc: 'Full-funnel Meta Ads, Facebook Ads, TikTok Ads, Google Ads, and Snapchat Ads engineered for scalable customer acquisition.',
    },
    {
      title: 'Shopify CRO & WordPress',
      icon: Code2,
      desc: 'Conversion-focused Shopify optimization and high-speed custom WordPress builds designed for higher checkout completion.',
    },
    {
      title: 'AI UGC Ads',
      icon: Video,
      desc: 'High-velocity AI UGC video creatives, scroll-stopping hooks, and localized ad variations built to outperform creative fatigue.',
    },
    {
      title: 'E-Commerce Scaling',
      icon: ShoppingBag,
      desc: 'Complete D2C growth infrastructure unifying offer merchandising, retention systems, and contribution-margin scaling.',
    },
    {
      title: 'Performance Ads',
      icon: TrendingUp,
      desc: 'Disciplined direct-response media buying backed by structured A/B creative testing, retargeting, and ROAS accountability.',
    },
    {
      title: 'Lead Generation',
      icon: Users,
      desc: 'Consistent B2B and service inbound qualification pipelines integrating targeted paid campaigns with conversion-tuned landing pages.',
    },
  ];

  return (
    <div className="bg-[#FFFFFF] text-[#0F172A] font-sans overflow-x-hidden">
      {/* Section 1: Our Vision Hero */}
      <section
        id="our-vision"
        className="pt-6 sm:pt-8 pb-6 sm:pb-8 bg-[#FFFFFF] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-[#086CE8] text-xs font-bold uppercase tracking-[0.2em] mb-2">
            About Intrax Solutions
          </p>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold mb-6 leading-tight text-[#0F172A] text-balance">
            Creating Powerful Growth <br />
            <span className="text-[#086CE8]">Ecosystems For Brand Excellence</span>
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              'Customer Acquisition\n& Retention',
              'Strategy &\nData Analytics',
              'Creative Direction\n& Branding',
              'Execution &\nGlobal Scaling',
            ].map((label, idx) => (
              <div
                key={idx}
                className="relative bg-[#F8FAFC] text-[#0F172A] rounded-2xl px-5 py-5 font-display font-bold text-base shadow-[0_8px_24px_rgba(15,23,42,0.045)] whitespace-pre-line text-center flex items-center justify-center"
              >
                <span className="absolute -top-2.5 left-4 px-2.5 py-0.5 bg-[#086CE8] rounded-md font-extrabold text-xs text-white shadow-sm tabular-nums">
                  0{idx + 1}
                </span>
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Agency Pillars */}
      <section className="py-6 sm:py-8 bg-[#F8FAFC] text-[#0F172A]">
        <div className="max-w-5xl mx-auto px-4 space-y-4">
          {[
            {
              title: "Our Agency's Vision",
              icon: Globe,
              text: 'At Intrax Solutions, our vision goes beyond conventional marketing. We invest deeply in every partnership, conducting rigorous strategic audits to eliminate conversion bottlenecks and capture market share. We build complete digital growth ecosystems engineered for long-term scalability and category leadership.',
            },
            {
              title: 'Intrax Standards',
              icon: ShieldCheck,
              text: 'The Intrax name stands for unwavering integrity, transparent telemetry, and dependable technical execution. Every strategy we implement is grounded in real unit economics and open communication—measuring our success strictly by the compounding growth our partners achieve.',
            },
            {
              title: 'E-Commerce Consultations & Growth Blueprints',
              icon: Layers,
              text: 'Strategic clarity sits at the core of our methodology. Our dedicated executive consultations and commerce roadmaps translate proven multi-million-dollar frameworks directly into actionable growth execution tailored to your business model.',
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white p-5 sm:p-6 rounded-3xl shadow-[0_8px_24px_rgba(15,23,42,0.05)]"
              >
                <div className="flex items-center gap-3.5 mb-2">
                  <div className="w-10 h-10 bg-[#F0F6FF] rounded-xl flex items-center justify-center text-[#086CE8] shrink-0">
                    <Icon size={20} />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-display font-bold uppercase text-[#0F172A]">
                    {item.title}
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Partner With You */}
      <section className="py-6 sm:py-8 bg-[#FFFFFF] text-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold mb-3 text-[#0F172A] leading-tight">
              We&apos;re Excited To Partner With You And{' '}
              <span className="text-[#086CE8]">Your Business</span>
            </h2>
            <p className="text-[#475569] text-base sm:text-lg mb-5 leading-relaxed">
              Every engagement starts with a clear audit of your current storefront, acquisition
              metrics, and margin goals. We identify immediate revenue leaks and map a structured
              execution plan before launching a single campaign.
            </p>
            <Link to="/contact">
              <Button variant="black" size="lg">
                Schedule A Discovery Call
              </Button>
            </Link>
          </div>
          <div className="relative group">
            <div className="rounded-3xl shadow-[0_18px_48px_rgba(15,23,42,0.1)] overflow-hidden h-[260px] sm:h-[340px]">
              <ProtectedMedia
                src={SITE_IMAGES.analyticsDashboard}
                alt="Intrax Solutions Growth Analytics Dashboard"
                imgClassName="w-full h-full object-cover"
                logoSize="md"
              />
            </div>
            <div className="absolute -bottom-3 right-6 z-20 bg-[#086CE8] text-white px-5 py-2.5 rounded-xl font-display font-bold shadow-lg flex items-center gap-2">
              <TrendingUp size={18} />
              <span>Results Driven</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Our Domain */}
      <section
        id="our-domain"
        className="py-6 sm:py-8 bg-[#F8FAFC] text-[#0F172A] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-6">
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold mb-2 text-[#0F172A]">
              Our Team <span className="text-[#086CE8]">Expertise</span> Across Industries
            </h2>
            <p className="text-[#64748B] font-bold uppercase tracking-wider text-sm">
              Specializing In High-Growth Sectors Worldwide
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {domains.map((dom, idx) => {
              const Icon = dom.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-2xl shadow-[0_8px_24px_rgba(15,23,42,0.05)] flex flex-col"
                >
                  <div className="mb-3 text-[#086CE8] bg-[#F0F6FF] w-11 h-11 rounded-xl flex items-center justify-center">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-display font-bold mb-1.5 text-[#0F172A]">
                    {dom.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#64748B]">{dom.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Blue Gradient Banner */}
      <section className="py-8 bg-gradient-to-r from-[#102B58] to-[#086CE8] text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold mb-2">
            Break Through E-Commerce Growth Barriers
          </h2>
          <p className="text-blue-100 font-bold text-sm sm:text-base mb-5 uppercase tracking-widest">
            Start Your Scaling Journey
          </p>
          <Link to="/contact">
            <Button variant="black" size="lg">
              Book A Discovery Call + Analysis
            </Button>
          </Link>
        </div>
      </section>

      {/* Section 6: Our Story + Meet the Visionary */}
      <section
        id="our-story"
        className="py-6 sm:py-8 bg-[#FFFFFF] text-[#0F172A] scroll-mt-20"
      >
        <div className="max-w-5xl mx-auto px-4 text-center mb-6">
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold mb-3 text-[#0F172A]">
            Our <span className="text-[#086CE8]">Journey</span>
          </h2>
          <div className="space-y-3 text-[#475569] font-medium leading-relaxed max-w-3xl mx-auto text-base sm:text-lg">
            <p>
              Intrax Solutions is led by{' '}
              <span className="text-[#086CE8] font-bold">Faizan Ali</span> (Founder &amp; CEO), a
              performance marketing and commerce strategist dedicated to uniting precision data
              analytics with high-converting brand architecture.
            </p>
            <p>
              At Intrax Solutions, we commit to authentic, measurable outcomes—never empty promises.
              We have generated tens of millions in verified client revenue across D2C and B2B
              ecosystems via strategic Meta, TikTok, and Google Ads alongside conversion-focused
              storefront engineering.
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8] block mb-1.5">
              Leadership
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#0F172A] leading-tight mb-1.5">
              Meet the <span className="text-[#086CE8]">Visionary</span>
            </h2>
            <p className="text-[#64748B] font-bold text-xs sm:text-sm uppercase tracking-widest">
              The Mind Behind Intrax Solutions&apos; Success
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="w-full flex justify-center items-start">
              <div className="w-full max-w-[540px] relative overflow-hidden rounded-[28px] [&_img]:!p-3 [&_img]:!object-cover [&_img]:!object-center">
                <VisionaryFrame
                  src={VISIONARY_DATA.image}
                  alt={VISIONARY_DATA.name}
                  name={VISIONARY_DATA.name}
                  role={VISIONARY_DATA.role}
                />
              </div>
            </div>
            <div className="mt-5 bg-[#F8FAFC] rounded-3xl p-5 sm:p-6 shadow-[0_14px_34px_rgba(15,23,42,0.06)]">
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A]">
                {VISIONARY_DATA.name}
              </h3>
              <p className="text-[#086CE8] font-bold text-xs uppercase tracking-widest mt-1 mb-3">
                {VISIONARY_DATA.role} · {VISIONARY_DATA.company}
              </p>
              <p className="text-[#475569] leading-relaxed text-sm sm:text-base mb-5">
                {VISIONARY_DATA.shortBio}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <a href={VISIONARY_DATA.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="black" size="md">
                    <MessageCircle size={18} className="mr-2" />
                    <span>Contact Us on WhatsApp</span>
                  </Button>
                </a>
                <Link to="/visionary">
                  <Button variant="outline" size="md">
                    <span>View Full Profile</span>
                    <ArrowRight size={17} className="ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Three Core Domains */}
      <section className="py-6 sm:py-8 bg-[#F8FAFC] text-[#0F172A] text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold mb-6 text-[#0F172A]">
            We Strategize, Unify And Excel Across Three Core Domains
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: 'Customer Acquisition & Retention',
                icon: Users,
                text: 'Attract high-intent buyers and compound Customer Lifetime Value through lifecycle email automation and retention systems.',
              },
              {
                title: 'Strategy & Data Analytics',
                icon: BarChart3,
                text: 'Every allocation decision is anchored in attribution telemetry, margin thresholds, and real-time cohort performance.',
              },
              {
                title: 'Creative Direction & Branding',
                icon: Sparkles,
                text: 'High-impact visual identities and thumb-stopping video creative built to differentiate and convert across every placement.',
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className="p-5 sm:p-6 rounded-2xl bg-white shadow-[0_8px_24px_rgba(15,23,42,0.05)] flex flex-col items-center text-center"
                >
                  <div className="mb-3 text-white bg-[#086CE8] w-11 h-11 rounded-xl flex items-center justify-center shadow-md">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-[#0F172A] font-display font-bold text-xl mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-[#64748B] leading-relaxed text-sm sm:text-base">{card.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 8: Why Intrax + Us vs Them + Before/With */}
      <section
        id="why-intrax"
        className="py-6 sm:py-8 bg-[#FFFFFF] text-[#0F172A] scroll-mt-20"
      >
        <div className="max-w-5xl mx-auto px-4 space-y-6 mb-6">
          <div className="text-center">
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#0F172A] mb-2">
              Trust <span className="text-[#086CE8]">Intrax Solutions&apos;</span> Process
            </h2>
            <p className="text-[#475569] text-base sm:text-lg max-w-2xl mx-auto">
              In the first 90 days, we audit your unit economics and execute focused growth
              sprints—with <span className="text-[#086CE8] font-bold">zero bloated agency fluff</span>.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                num: '01',
                text: 'Identify core commercial objectives and resolve immediate conversion bottlenecks first.',
              },
              {
                num: '02',
                text: 'Operate with transparent KPIs and lean pricing directly aligned with net revenue growth.',
              },
              {
                num: '03',
                text: 'Maintain rapid creative iteration and platform adaptation to stay ahead of competitors.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-[#F8FAFC] rounded-2xl p-5"
              >
                <span className="text-2xl font-display font-extrabold text-[#086CE8] block mb-1.5 tabular-nums">
                  {step.num}
                </span>
                <p className="text-[#475569] text-sm sm:text-base leading-relaxed font-medium">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 text-center mb-6">
          <div className="bg-[#F8FAFC] p-5 sm:p-6 rounded-3xl">
            <div className="w-12 h-12 bg-[#086CE8] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md">
              <Clock className="text-white" size={24} />
            </div>
            <p className="text-[#475569] text-base leading-relaxed mb-2">
              Our partnership equips your brand with measurement infrastructure, disciplined ad
              buying, and conversion engineering designed to eliminate guesswork.
            </p>
            <p className="text-[#086CE8] font-display font-bold uppercase tracking-widest text-xs sm:text-sm">
              A Win-Win Partnership Engineered For Compounding Growth
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 mb-6">
          <div className="text-center mb-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8] block mb-1.5">
              Zero Empty Promises
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#0F172A] mb-2">
              Us <span className="text-[#086CE8]">vs.</span> Them
            </h2>
            <p className="text-[#475569] text-sm sm:text-base max-w-2xl mx-auto">
              Too many brands get burned by agencies that promise the world on a sales call, collect
              upfront retainers, miss deadlines, and disappear. Here is exactly how Intrax Solutions
              works differently.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-[#FFF5F5] p-5 sm:p-6 rounded-2xl">
              <div className="flex items-center justify-between gap-3 pb-2.5 mb-3">
                <h3 className="text-xl sm:text-2xl font-display font-bold text-[#991B1B]">
                  Empty-Promise Agencies &amp; Scammers
                </h3>
                <span className="text-xs font-bold uppercase tracking-wider text-[#E5484D]">
                  What to Avoid
                </span>
              </div>
              <ul className="space-y-3 text-sm sm:text-base">
                {[
                  {
                    title: 'Overpromise on Calls, Under-Deliver After Payment',
                    detail:
                      'Sell big guarantees to lock your retainer, then hand off copy-paste templates with zero execution.',
                  },
                  {
                    title: 'Missed Deadlines & Zero Communication',
                    detail:
                      'Take weeks to reply, skip scheduled reviews, and vanish whenever performance drops.',
                  },
                  {
                    title: 'Locked Ad Accounts & Hidden Assets',
                    detail:
                      'Host campaigns inside agency-owned accounts so you lose your pixel data if you leave.',
                  },
                  {
                    title: 'Inflated Vanity Reports',
                    detail:
                      'Hide weak margins behind impressions and clicks instead of tracking net ROAS and real revenue.',
                  },
                  {
                    title: 'No Team Involvement Post-Onboarding',
                    detail:
                      'Assign unvetted juniors with no dedicated hours or structured weekly sprint accountability.',
                  },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <XCircle size={18} className="text-[#E5484D] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-display font-bold text-[#0F172A] text-sm sm:text-base">
                        {item.title}
                      </p>
                      <p className="text-xs sm:text-sm text-[#64748B] mt-0.5 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F0F6FF] p-5 sm:p-6 rounded-2xl shadow-[0_14px_38px_rgba(8,108,232,0.1)]">
              <div className="flex items-center justify-between gap-3 pb-2.5 mb-3">
                <h3 className="text-xl sm:text-2xl font-display font-bold text-[#0F172A]">
                  Intrax Solutions Team
                </h3>
                <span className="text-xs font-bold uppercase tracking-wider text-[#086CE8]">
                  Our Commitment
                </span>
              </div>
              <ul className="space-y-3 text-sm sm:text-base">
                {[
                  {
                    title: '100% Milestone-Backed Delivery',
                    detail:
                      'Every storefront build, creative sprint, and ad campaign is scoped in clear written milestones delivered on schedule.',
                  },
                  {
                    title: 'Dedicated Team Hours & Direct Access',
                    detail:
                      'Work closely with our engineers, strategists, and media buyers through regular WhatsApp/Slack updates and weekly calls.',
                  },
                  {
                    title: 'Full Ownership of Every Asset & Pixel',
                    detail:
                      'Your Shopify store, domains, creatives, and Meta/Google ad accounts stay 100% under your name from day one.',
                  },
                  {
                    title: 'Real Revenue & Contribution Margin KPIs',
                    detail:
                      'Transparent dashboards measuring CAC, MER, and net profit so every dollar of ad spend is accountable.',
                  },
                  {
                    title: 'Long-Term Hands-On Execution',
                    detail:
                      'We stay actively embedded with your team through launch, testing, and scaling—never disappearing after kickoff.',
                  },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#086CE8] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-display font-bold text-[#0F172A] text-sm sm:text-base">
                        {item.title}
                      </p>
                      <p className="text-xs sm:text-sm text-[#475569] mt-0.5 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-[#F8FAFC] p-5 sm:p-6 rounded-2xl">
            <h3 className="text-2xl font-display font-bold mb-3 text-[#64748B]">
              Before Intrax Solutions
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base">
              {[
                'Stagnant revenue plateaus and inconsistent ad results',
                'Rising cost per acquisition with declining ROAS',
                'Unstructured creative testing without data feedback',
                'Slow storefronts with leaky checkout flows',
                'Fragmented attribution and unclear reporting',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[#64748B]">
                  <span className="w-2 h-2 rounded-full bg-slate-400 mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#F0F6FF] p-5 sm:p-6 rounded-2xl shadow-[0_14px_38px_rgba(8,108,232,0.1)]">
            <h3 className="text-2xl font-display font-bold mb-3 text-[#0F172A]">
              With Intrax Solutions
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base">
              {[
                'Clear roadmaps to predictable multi-channel growth',
                'Systematic creative pipelines aligned with unit economics',
                'Conversion-engineered storefronts built for speed',
                'Transparent metrics tracking CAC, MER, and contribution profit',
                'Server-side attribution engineered for modern privacy',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[#0F172A] font-medium">
                  <Check size={18} className="text-[#086CE8] mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { Button } from '../components/Button';
import { VisionaryFrame } from '../components/VisionaryFrame';
import { VISIONARY_DATA } from '../data/siteData';

export const VisionaryPage: React.FC = () => {
  return (
    <div className="bg-[#FFFFFF] text-[#0F172A] min-h-screen">
      <section className="pt-6 sm:pt-8 pb-6 sm:pb-8 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#64748B] hover:text-[#086CE8] transition-colors"
            >
              <ArrowLeft size={15} />
              <span>Back to Home</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="[&_img]:!object-contain [&_img]:!p-3 [&_img]:!box-border">
                <VisionaryFrame
                  src={VISIONARY_DATA.image}
                  alt={`${VISIONARY_DATA.name} - ${VISIONARY_DATA.role} at ${VISIONARY_DATA.company}`}
                  name={VISIONARY_DATA.name}
                  role={VISIONARY_DATA.role}
                  priority
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-[#086CE8] text-xs font-bold uppercase tracking-[0.2em]">
                <Award size={15} />
                <span>Executive Leadership · Intrax Solutions</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-[#0F172A] text-balance">
                {VISIONARY_DATA.name}
              </h1>
              <p className="text-lg sm:text-xl font-bold text-[#086CE8] uppercase tracking-wider">
                {VISIONARY_DATA.role}, {VISIONARY_DATA.company}
              </p>
              <p className="text-[#334155] text-base sm:text-lg leading-relaxed">
                {VISIONARY_DATA.shortBio}
              </p>
              <p className="text-[#64748B] text-base leading-relaxed">
                {VISIONARY_DATA.fullBio}
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a href={VISIONARY_DATA.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="black" size="lg">
                    <MessageCircle size={18} className="mr-2" />
                    <span>Contact on WhatsApp</span>
                  </Button>
                </a>
                <Link to="/contact">
                  <Button variant="outline" size="lg">
                    <span>Schedule Strategy Call</span>
                    <ArrowRight size={18} className="ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-7">
            {VISIONARY_DATA.highlights.map((hl, idx) => (
              <div
                key={idx}
                className="bg-[#F8FAFC] rounded-2xl p-4 sm:p-5 text-center"
              >
                <div className="text-3xl sm:text-4xl font-display font-extrabold text-[#086CE8] tabular-nums">
                  {hl.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#64748B] mt-1 uppercase tracking-wider">
                  {hl.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-6 sm:py-8 bg-[#F8FAFC] text-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8]">
              Track Record &amp; Execution
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#0F172A] mt-1.5 mb-2">
              What Faizan Ali Has Built &amp; Delivered
            </h2>
            <p className="text-[#64748B] text-base sm:text-lg">
              Core systems, growth infrastructure, and commercial initiatives engineered for global
              D2C and B2B organizations.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {VISIONARY_DATA.whatHeHasDone.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 sm:p-6 shadow-[0_8px_24px_rgba(15,23,42,0.05)]"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-xl bg-[#086CE8] text-white flex items-center justify-center font-display font-bold text-sm shrink-0">
                    0{idx + 1}
                  </div>
                  <h3 className="text-xl font-display font-bold text-[#0F172A]">{item.title}</h3>
                </div>
                <p className="text-[#475569] text-sm sm:text-base leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-6 sm:py-8 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8]">
              Partner Portfolio
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#0F172A] mt-1.5 mb-2">
              Brands Worked With &amp; Scaled
            </h2>
            <p className="text-[#64748B] text-base sm:text-lg">
              Direct growth leadership across fashion, wellness, consumer goods, and specialty
              commerce.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VISIONARY_DATA.brandsWorkedWith.map((brand, idx) => (
              <div
                key={idx}
                className="bg-[#F8FAFC] rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#086CE8]">
                    {brand.sector}
                  </span>
                  <h3 className="text-xl font-display font-bold text-[#0F172A] mt-1 mb-2">
                    {brand.name}
                  </h3>
                </div>
                <div className="pt-2.5 flex items-center gap-2 text-xs font-semibold text-[#334155]">
                  <TrendingUp size={14} className="text-[#16A36A] shrink-0" />
                  <span>{brand.result}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-6 sm:py-8 bg-[#F8FAFC] text-[#0F172A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#086CE8]">
              Operational Discipline
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#0F172A] mt-1.5 mb-2">
              Input Given vs. Output Achieved
            </h2>
            <p className="text-[#64748B] text-base sm:text-lg">
              How structured engineering and disciplined ad execution translate directly into
              bottom-line outcomes.
            </p>
          </div>
          <div className="space-y-3.5">
            {VISIONARY_DATA.inputVsOutput.map((row, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center shadow-[0_8px_24px_rgba(15,23,42,0.045)]"
              >
                <div className="lg:col-span-3">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#086CE8] mb-1">
                    <Sparkles size={14} />
                    <span>Pillar 0{idx + 1}</span>
                  </div>
                  <h3 className="text-lg font-display font-bold text-[#0F172A]">{row.category}</h3>
                </div>
                <div className="lg:col-span-4 bg-[#F8FAFC] rounded-xl p-4">
                  <span className="block text-[11px] font-bold uppercase tracking-widest text-[#64748B] mb-1">
                    Input &amp; Methodology
                  </span>
                  <p className="text-sm text-[#0F172A] leading-relaxed font-medium">{row.input}</p>
                </div>
                <div className="lg:col-span-5 bg-[#F0F6FF] text-[#0F172A] rounded-xl p-4">
                  <span className="block text-[11px] font-bold uppercase tracking-widest text-[#086CE8] mb-1">
                    Output &amp; Measured Impact
                  </span>
                  <p className="text-sm text-[#0F172A] leading-relaxed font-semibold">
                    {row.output}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-6 sm:py-8 bg-[#FFFFFF] text-[#0F172A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F8FAFC] rounded-3xl p-5 sm:p-7">
            <div className="flex items-center gap-3 text-[#086CE8] text-xs font-bold uppercase tracking-widest mb-2">
              <Target size={16} />
              <span>What Partners Can Expect</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#0F172A] mb-5">
              Standards &amp; Commitments Under Faizan Ali
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-6">
              {VISIONARY_DATA.expectations.map((exp, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-xs"
                >
                  <CheckCircle2 size={20} className="text-[#086CE8] shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base text-[#334155] leading-relaxed font-medium">
                    {exp}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-3">
              <div>
                <p className="text-lg font-display font-bold text-[#0F172A]">
                  Ready to work directly with Intrax Solutions leadership?
                </p>
                <p className="text-sm text-[#64748B] mt-0.5">
                  Start a conversation via WhatsApp or reserve a 30-minute strategy session.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3.5">
                <a href={VISIONARY_DATA.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="black" size="md">
                    <MessageCircle size={17} className="mr-2" />
                    <span>Contact Us on WhatsApp</span>
                  </Button>
                </a>
                <Link to="/contact">
                  <Button variant="outline" size="md">
                    <span>Book Strategy Call</span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

import React, { useState } from 'react';
import {
  Shield,
  Zap,
  Activity,
  Brain,
  Sparkles,
  Scale,
  HeartPulse,
  ArrowRight,
  FileCheck,
  Clock,
  ZoomIn,
  ChevronRight,
} from 'lucide-react';
import { BENEFITS } from '../data';
import pcsirImg from '../assets/images/pcsir_certificate_report_1786021131619.jpg';
import flatlayImg from '../assets/images/tuneup_bottle_flatlay_1786021147949.jpg';
import labQualityImg from '../assets/images/tuneup_lab_quality_1798655049921.jpg';
import TiltCard3D from './TiltCard3D';

interface BenefitsSectionProps {
  onOrderClick: () => void;
  onInspectCertificate: () => void;
}

const AGE_FILTERS = ['All', '16+ Years', 'Adults', 'Seniors'] as const;

export default function BenefitsSection({
  onOrderClick,
  onInspectCertificate,
}: BenefitsSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');

  const filteredBenefits =
    selectedFilter === 'All'
      ? BENEFITS
      : BENEFITS.filter((b) => b.suitableFor.includes(selectedFilter));

  const renderBenefitIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return <Shield className="w-6 h-6" strokeWidth={1.7} />;
      case 'Zap':
        return <Zap className="w-6 h-6" strokeWidth={1.7} />;
      case 'Activity':
        return <Activity className="w-6 h-6" strokeWidth={1.7} />;
      case 'Brain':
        return <Brain className="w-6 h-6" strokeWidth={1.7} />;
      case 'weight-swelling':
        return <Scale className="w-6 h-6" strokeWidth={1.7} />;
      case 'sugar-control':
        return <HeartPulse className="w-6 h-6" strokeWidth={1.7} />;
      default:
        return <Sparkles className="w-6 h-6" strokeWidth={1.7} />;
    }
  };

  return (
    <section
      id="benefits"
      className="py-16 lg:py-20 bg-gradient-to-b from-[#f3fbf6] via-white to-[#f3fbf6] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Split Story Row — matches reference "Committed to Better Health" & About Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 text-sm font-semibold text-[#0f4c2f]">
              <span className="w-7 h-[1.5px] bg-[#1e7a48]" aria-hidden="true" />
              <span>Herbs of Foods</span>
              <span className="w-7 h-[1.5px] bg-[#1e7a48]" aria-hidden="true" />
            </div>

            <h2
              className="font-display font-bold tracking-tight text-[#0f4c2f] leading-[1.12]"
              style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)' }}
            >
              Ek Capsule —{' '}
              <span className="text-[#e0821e]">Be-Shumar Health Benefits!</span>
            </h2>

            <p className="text-[#4b5c52] text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
              Pao ke naakhun se le kar sar ke baalon tak — Tune-Up+ aapke jism ke tamamm qudrati nizam ko active aur sehat mand rakhne me madad karta hai. Qudrati jari bootiyon se tayyar karda Tune-Up+ capsules aapki aur aapki family ki mukammal sehat aur tawanai ke liye ek behtareen intikhab hain.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs font-semibold text-[#0f4c2f]">
              <span>100% Steroid Free</span>
              <span aria-hidden="true" className="text-[#a9d9b4]">·</span>
              <span>PCSIR Lab Certified</span>
              <span aria-hidden="true" className="text-[#a9d9b4]">·</span>
              <span>Pure Organic Formula</span>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOrderClick}
                className="bg-[#0f4c2f] hover:bg-[#1e7a48] text-white text-sm font-semibold px-6 py-3 rounded-full inline-flex items-center gap-2 transition-colors shadow-md cursor-pointer"
              >
                <span>Abhi Order Karein — Product Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Curved Sage Frame with Generated Bright Lab Photo */}
          <div className="lg:col-span-7 relative flex justify-center lg:justify-end">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute -inset-4 border-[18px] border-[#a9d9b4]/50 rounded-[48px] -rotate-1 pointer-events-none"
            />
            <TiltCard3D
              maxTilt={5}
              onClick={onInspectCertificate}
              className="relative w-full max-w-[660px] rounded-[32px] cursor-pointer"
            >
              <div className="bg-white p-2.5 rounded-[32px] border border-[#dcece1] pharma-card-shadow overflow-hidden">
                <div className="relative aspect-[16/10] rounded-[24px] overflow-hidden bg-[#f2f9f4]">
                  <img
                    src={labQualityImg}
                    alt="Tune-Up+ Quality Testing Laboratory"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </TiltCard3D>
          </div>
        </div>

        {/* 2-Up Horizontal Cards (exact match to Our Mission / Our Vision in reference screenshot 1) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: PCSIR Lab Tested */}
          <button
            type="button"
            onClick={onInspectCertificate}
            className="text-left bg-white rounded-2xl p-4 sm:p-5 border border-[#e3efe7] pharma-card-shadow benefit-card-hover flex items-center gap-4 sm:gap-5 cursor-pointer group"
          >
            <div className="w-24 h-20 sm:w-32 sm:h-24 rounded-xl overflow-hidden bg-[#f5fbf7] border border-[#e3efe7] shrink-0 relative">
              <img
                src={pcsirImg}
                alt="PCSIR Laboratories Complex Lahore Official Test Report"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute bottom-1.5 right-1.5 w-6 h-6 rounded-full bg-white/95 text-[#0f4c2f] flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-110">
                <ZoomIn className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="min-w-0 space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#1e7a48] text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <FileCheck className="w-4 h-4" />
                </span>
                <h3 className="font-display text-lg font-bold text-[#0f4c2f] group-hover:text-[#1e7a48] transition-colors truncate">
                  PCSIR Lab Tested
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#4b5c52] leading-relaxed line-clamp-2">
                Heavy metals (Arsenic, Lead, Cadmium, Mercury) aur bacteria (E. coli, Salmonella) se pak paya gaya.
              </p>
            </div>
          </button>

          {/* Card 2: Istemal Ka Tarika */}
          <div className="group bg-white rounded-2xl p-4 sm:p-5 border border-[#e3efe7] pharma-card-shadow benefit-card-hover flex items-center gap-4 sm:gap-5">
            <div className="w-24 h-20 sm:w-32 sm:h-24 rounded-xl overflow-hidden bg-[#f5fbf7] border border-[#e3efe7] shrink-0 relative">
              <img
                src={flatlayImg}
                alt="Tune-Up+ Bottle and Herbal Capsules Flatlay"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="min-w-0 space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#e0821e] text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <Clock className="w-4 h-4" />
                </span>
                <h3 className="font-display text-lg font-bold text-[#0f4c2f] group-hover:text-[#1e7a48] transition-colors truncate">
                  Istemal Ka Tarika
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#4b5c52] leading-relaxed">
                Rozana 1 capsule subah-nashtey ya raat ke khaney ke baad neem garam doodh ya paani ke sath lijiye. Joron ki zayada takleef me 2 capsules le sakte hain.
              </p>
            </div>
          </div>
        </div>

        {/* 8 Key Benefits Grid with Interactive Filter Tabs */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-3 text-sm font-semibold text-[#0f4c2f]">
              <span className="w-7 h-[1.5px] bg-[#1e7a48]" aria-hidden="true" />
              <span>Tune-Up+ Ke Fawaid</span>
              <span className="w-7 h-[1.5px] bg-[#1e7a48]" aria-hidden="true" />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0f4c2f]">
              Tune-Up+ Ke Key Benefits
            </h3>
            <p className="text-sm text-[#4b5c52]">
              Jism ke tamaam aaza ki hifazat aur behtareen karkardgi ke liye
            </p>

            {/* Functional Age-Group Filter Tabs */}
            <div className="inline-flex flex-wrap items-center justify-center gap-1 p-1 bg-[#eaf4ed] rounded-full mt-2">
              {AGE_FILTERS.map((filter) => {
                const active = selectedFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setSelectedFilter(filter)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0f4c2f] text-white shadow-sm'
                        : 'text-[#33443a] hover:text-[#0f4c2f]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredBenefits.map((benefit, idx) => (
              <TiltCard3D
                key={benefit.id}
                maxTilt={5}
                className="group relative overflow-hidden bg-white rounded-2xl p-6 border border-[#e3efe7] pharma-card-shadow benefit-card-hover flex flex-col justify-between"
              >
                {/* Top accent bar that smoothly reveals on hover */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ${
                    idx % 3 === 1 ? 'bg-[#e0821e]' : 'bg-[#1e7a48]'
                  }`}
                />
                <div className="space-y-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                      idx % 3 === 1
                        ? 'bg-[#fdf1e2] text-[#e0821e] group-hover:bg-[#e0821e] group-hover:text-white'
                        : 'bg-[#e8f5ec] text-[#0f4c2f] group-hover:bg-[#0f4c2f] group-hover:text-white'
                    }`}
                  >
                    {renderBenefitIcon(benefit.iconName)}
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-display text-base font-bold text-[#0f4c2f] group-hover:text-[#1e7a48] transition-colors leading-snug">
                      {benefit.title}
                    </h4>
                    <p
                      dir="rtl"
                      className="text-xs font-semibold text-[#1e7a48]"
                    >
                      {benefit.subtitle}
                    </p>
                    <p className="text-xs text-[#4b5c52] leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
                <p className="mt-4 pt-3 border-t border-[#eef5f0] text-[11px] font-medium text-[#6b7c72] group-hover:border-[#cce6d4] transition-colors">
                  {benefit.suitableFor.join(' · ')}
                </p>
              </TiltCard3D>
            ))}
          </div>
        </div>

        {/* Full Official PCSIR Lab Tested Proof Section */}
        <div id="quality" className="scroll-mt-24 pt-4 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 bg-[#e6f0ea] text-[#0f4c2f] border border-[#cce2d3] text-[11px] font-bold tracking-wide uppercase px-3.5 py-1.5 rounded-full">
              <FileCheck className="w-3.5 h-3.5 text-[#1e7a48]" />
              PCSIR GOVERNMENT APPROVED LAB VERIFIED
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#0f4c2f] flex items-center justify-center gap-2.5">
              <span>PCSIR Lab Tested</span>
            </h3>
            <p className="text-sm sm:text-base text-[#4b5c52] leading-relaxed">
              Tune-Up+ PCSIR Laboratories Lahore mein test shuda. Heavy metals (Arsenic, Lead, Cadmium, Mercury) aur bacteria (E. coli, Salmonella) se pak paya gaya.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-[#dcece1] pharma-card-shadow benefit-card-hover p-3 sm:p-5 space-y-4">
            <button
              type="button"
              onClick={onInspectCertificate}
              className="group relative block w-full overflow-hidden rounded-2xl border border-[#e3efe7] bg-[#f8fbf9] cursor-pointer"
              aria-label="Click to zoom official PCSIR test report"
            >
              <img
                src={pcsirImg}
                alt="PCSIR Laboratories Complex Lahore Official Test Report for Tune-Up+ Herbal Capsules"
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-3 right-3 bg-white/95 text-[#0f4c2f] border border-[#cde0d3] text-xs font-semibold px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-sm transition-transform duration-200 group-hover:scale-105">
                <ZoomIn className="w-3.5 h-3.5 text-[#e0821e]" />
                Zoom Report
              </span>
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-[#eef7f0] border border-[#c8e4cf] rounded-xl px-3.5 py-2.5 text-center transition-transform duration-200 hover:-translate-y-0.5">
                <p className="text-[10px] font-bold tracking-wider text-[#4b5c52] uppercase">
                  Arsenic &amp; Lead
                </p>
                <p className="text-xs sm:text-[13px] font-bold text-[#0f4c2f] mt-0.5">
                  Not Detected (Pass)
                </p>
              </div>
              <div className="bg-[#eef7f0] border border-[#c8e4cf] rounded-xl px-3.5 py-2.5 text-center transition-transform duration-200 hover:-translate-y-0.5">
                <p className="text-[10px] font-bold tracking-wider text-[#4b5c52] uppercase">
                  Mercury &amp; Cadmium
                </p>
                <p className="text-xs sm:text-[13px] font-bold text-[#0f4c2f] mt-0.5">
                  Not Detected (Pass)
                </p>
              </div>
              <div className="bg-[#eef7f0] border border-[#c8e4cf] rounded-xl px-3.5 py-2.5 text-center transition-transform duration-200 hover:-translate-y-0.5">
                <p className="text-[10px] font-bold tracking-wider text-[#4b5c52] uppercase">
                  E. Coli &amp; Salmonella
                </p>
                <p className="text-xs sm:text-[13px] font-bold text-[#0f4c2f] mt-0.5">
                  Absent (100% Safe)
                </p>
              </div>
              <div className="bg-[#fdf6ea] border border-[#ebd4ae] rounded-xl px-3.5 py-2.5 text-center transition-transform duration-200 hover:-translate-y-0.5">
                <p className="text-[10px] font-bold tracking-wider text-[#6e522d] uppercase">
                  Steroid Test
                </p>
                <p className="text-xs sm:text-[13px] font-bold text-[#8a5210] mt-0.5">
                  100% Steroid Free
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={onOrderClick}
              className="group bg-[#0f4c2f] hover:bg-[#1e7a48] text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-xl inline-flex items-center gap-2 shadow-lg cursor-pointer animate-cta-pulse-5s cta-hover"
            >
              <span>Abhi Order Karein (Order Now)</span>
              <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

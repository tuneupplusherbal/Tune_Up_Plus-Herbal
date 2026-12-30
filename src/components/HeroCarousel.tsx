import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Award,
  Leaf,
  Truck,
  Move3d,
} from 'lucide-react';
const heroStudioBottle = '/assets/aistudio/image_7e121caa_8ed9fb5d.jpg';
import sugarControlImg from '../assets/images/sugar_control_patient_1786020736570.jpg';
import jointPainImg from '../assets/images/joint_pain_elderly_1786020752499.jpg';
import memoryStressImg from '../assets/images/memory_stress_student_1786020764403.jpg';
import happyFamilyImg from '../assets/images/happy_family_health_1786020779692.jpg';
import heartCareImg from '../assets/images/heart_care_patient_1786021338944.jpg';
import { TRUST_BADGES, CONTACT_DETAILS } from '../data';
import TiltCard3D from './TiltCard3D';

interface HeroCarouselProps {
  productImage: string;
  onOrderClick: () => void;
  onMoreClick: () => void;
  onInspect3D: (index?: number) => void;
}

export interface CarouselSlide {
  id: number;
  titleTop: string;
  titleAccent: string;
  headingUrdu: string;
  subTextUrdu: string;
  subTextRoman: string;
  buttonTextUrdu: string;
  buttonTextRoman: string;
  buttonType: 'gold' | 'green';
  slideImage: string;
  imageCaption: string;
  taglineLabel: string;
}

const slides: CarouselSlide[] = [
  {
    id: 0,
    titleTop: 'TUNE-UP+',
    titleAccent: 'Herbs of Foods',
    headingUrdu: 'مکمل صحت کا تحفظ',
    subTextUrdu: 'پاؤں کے ناخن سے لے کر سر کے بالوں تک — Tune-Up+ آپ کا اور آپ کی فیملی کا حقیقی ساتھی',
    subTextRoman: 'Steroid-Free, PCSIR Lab Tested 100% Organic Herbal Capsules (60 Capsules — 1 Month Course)',
    buttonTextUrdu: 'آج ہی آرڈر کریں',
    buttonTextRoman: 'Order Now',
    buttonType: 'green',
    slideImage: heroStudioBottle,
    imageCaption: '60 Organic Capsules · 1 Month Course · Rs. 6,900',
    taglineLabel: 'Herbs of Foods',
  },
  {
    id: 1,
    titleTop: 'Sugar Control',
    titleAccent: 'Ka Qudrati Hal',
    headingUrdu: 'شوگر کنٹرول کا قدرتی حل',
    subTextUrdu: 'Tune-Up+ شوگر لیول کو متوازن رکھنے اور قدرتی انسولین فنکشن کو سپورٹ کرنے میں مددگار',
    subTextRoman: 'Tune-Up+ sugar level ko mutawazin rakhne aur qudrati tawanai bahal rakhne mein madadgar',
    buttonTextUrdu: 'مزید جانیں',
    buttonTextRoman: 'Mazeed Janein',
    buttonType: 'gold',
    slideImage: sugarControlImg,
    imageCaption: 'Blood Sugar Monitoring & Natural Regulation · Qudrati Sugar Care',
    taglineLabel: 'Sugar Balance Support',
  },
  {
    id: 2,
    titleTop: 'Joron Ke Dard',
    titleAccent: 'Se Nijaat',
    headingUrdu: 'جوڑوں کے درد سے نجات',
    subTextUrdu: 'Tune-Up+ جوڑوں، پٹھوں اور ہڈیوں کو مضبوط بنائے اور روزمرہ کی حرکت آسان کرے',
    subTextRoman: 'Tune-Up+ joron, pathon aur hadiyon ko mazboot banaye aur harkat me aasani peda kare',
    buttonTextUrdu: 'مزید جانیں',
    buttonTextRoman: 'Mazeed Janein',
    buttonType: 'gold',
    slideImage: jointPainImg,
    imageCaption: 'Joint & Muscle Pain Relief · Joron Aur Pathon Ka Hal',
    taglineLabel: 'Joints & Bone Relief',
  },
  {
    id: 3,
    titleTop: 'Yaaddasht Aur',
    titleAccent: 'Dimaghi Chusti',
    headingUrdu: 'یادداشت اور دماغی چستی',
    subTextUrdu: 'Tune-Up+ دماغی کارکردگی، یادداشت اور ذہنی تناؤ کو بہتر بنانے کے لیے بہترین انتخاب',
    subTextRoman: 'Tune-Up+ dimaghi karkardgi, yaaddasht aur zehni tanao ko kam karne me mufeed',
    buttonTextUrdu: 'مزید جانیں',
    buttonTextRoman: 'Mazeed Janein',
    buttonType: 'gold',
    slideImage: memoryStressImg,
    imageCaption: 'Memory Boost & Stress Relief · Dimaghi Tawanai',
    taglineLabel: 'Brain & Memory Focus',
  },
  {
    id: 4,
    titleTop: 'Dil Ki Sehat',
    titleAccent: 'Aur Heart Care',
    headingUrdu: 'دل کی صحت اور شریانوں کا تحفظ',
    subTextUrdu: 'Tune-Up+ کولیسٹرول، بلڈ پریشر اور دل کے نظام کو مضبوط اور صحت مند بنانے میں معاون',
    subTextRoman: 'Tune-Up+ cholesterol aur blood pressure ko mutawazin rakh kar dil ko taqat de',
    buttonTextUrdu: 'مزید جانیں',
    buttonTextRoman: 'Mazeed Janein',
    buttonType: 'gold',
    slideImage: heartCareImg,
    imageCaption: 'Heart Health & Cholesterol Balance · Dil Ki Rahat',
    taglineLabel: 'Heart & Cholesterol Care',
  },
  {
    id: 5,
    titleTop: 'Mukammal Sehat',
    titleAccent: 'Ka Tahaffuz',
    headingUrdu: 'مکمل صحت کا تحفظ',
    subTextUrdu: 'پاؤں کے ناخن سے لے کر سر کے بالوں تک — Tune-Up+ آپ کا اور آپ کی فیملی کا حقیقی ساتھی',
    subTextRoman: 'Pao ke naakhun se le kar sar ke baalon tak — Tune-Up+ aap ka qudrati sathi',
    buttonTextUrdu: 'آج ہی آرڈر کریں',
    buttonTextRoman: 'Aaj Hi Order Karein',
    buttonType: 'green',
    slideImage: happyFamilyImg,
    imageCaption: 'Complete Family Health & Vitality · 100% Pure Organic',
    taglineLabel: 'Complete Family Sehat',
  },
];

export default function HeroCarousel({
  productImage,
  onOrderClick,
  onMoreClick,
  onInspect3D,
}: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [paused]);

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % slides.length);
  const handlePrev = () =>
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50) handleNext();
    else if (diff < -50) handlePrev();
    touchStartX.current = null;
  };

  const slide = slides[currentIndex];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#f7fcf8] to-[#f1f9f4] pt-8 pb-12 lg:pt-12 lg:pb-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Soft ambient top-right sage glow framing the circular hero showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -top-10 right-6 w-[520px] h-[520px] rounded-full bg-[#e6f5ea]/65 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Asymmetric Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-[430px] lg:min-h-[470px]">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 text-sm font-semibold text-[#0f4c2f]">
              <span className="w-7 h-[1.5px] bg-[#1e7a48]" aria-hidden="true" />
              <span>{slide.taglineLabel}</span>
              <span className="w-7 h-[1.5px] bg-[#1e7a48]" aria-hidden="true" />
            </div>

            <div className="space-y-2">
              <h1
                className="font-display font-bold tracking-tight leading-[1.08] text-[#0f4c2f]"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)' }}
              >
                <span className="block">{slide.titleTop}</span>
                <span className="block text-[#e0821e]">{slide.titleAccent}</span>
              </h1>

              <p
                dir="rtl"
                className="font-urdu text-lg sm:text-xl font-bold text-[#0f4c2f] pt-1"
              >
                {slide.headingUrdu}
              </p>
            </div>

            <div className="space-y-1.5 max-w-xl mx-auto lg:mx-0">
              <p dir="rtl" className="text-sm sm:text-base text-[#33443a] font-medium leading-relaxed">
                {slide.subTextUrdu}
              </p>
              <p className="text-sm text-[#4b5c52] leading-relaxed">
                {slide.subTextRoman}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2 animate-fade-up">
              <button
                type="button"
                onClick={slide.buttonType === 'green' ? onOrderClick : onMoreClick}
                className="group bg-[#0f4c2f] hover:bg-[#1e7a48] text-white text-sm font-semibold px-6 py-3 rounded-full inline-flex items-center gap-2.5 shadow-md cursor-pointer whitespace-nowrap animate-cta-pulse-5s cta-hover"
              >
                <span>{slide.buttonTextRoman}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={slide.buttonType === 'green' ? onMoreClick : onOrderClick}
                className="group bg-white hover:bg-[#e8f5ec] text-[#0f4c2f] border border-[#b9d6c2] hover:border-[#1e7a48] text-sm font-semibold px-6 py-3 rounded-full inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer whitespace-nowrap cta-hover"
              >
                {slide.buttonType === 'green' ? (
                  <>
                    <Leaf className="w-4 h-4 text-[#1e7a48] transition-transform duration-200 group-hover:scale-110" />
                    <span>View Benefits</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-[#e0821e] transition-transform duration-200 group-hover:scale-110" />
                    <span>Order Now</span>
                  </>
                )}
              </button>
            </div>

            {/* Slide Switcher + WhatsApp Contact */}
            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-[#4b5c52]">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous slide"
                  className="w-8 h-8 rounded-full border border-[#d6e6dc] bg-white hover:bg-[#0f4c2f] hover:text-white text-[#0f4c2f] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-1.5 px-1">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === currentIndex
                          ? 'w-6 bg-[#0f4c2f]'
                          : 'w-2 bg-[#b9d6c2] hover:bg-[#1e7a48]'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next slide"
                  className="w-8 h-8 rounded-full border border-[#d6e6dc] bg-white hover:bg-[#0f4c2f] hover:text-white text-[#0f4c2f] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <a
                href={`https://wa.me/${CONTACT_DETAILS.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1e7a48] hover:text-[#0f4c2f] underline underline-offset-4"
              >
                WhatsApp: {CONTACT_DETAILS.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Hero Visual framed inside the signature Sage Circle Arc */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <TiltCard3D
              maxTilt={6}
              onClick={() => onInspect3D(0)}
              className="relative w-full max-w-[440px] sm:max-w-[520px] lg:max-w-[590px] rounded-full cursor-pointer group"
            >
              {/* Concentric Sage Outer Ring replacing the old boxy white frame */}
              <div className="relative p-3 sm:p-4 rounded-full bg-gradient-to-br from-[#9cd3a9]/80 via-[#d8f1de]/65 to-[#8cc89c]/55 shadow-[0_24px_60px_-20px_rgba(15,76,47,0.22)]">
                <div className="relative aspect-[6/5] w-full overflow-hidden rounded-full border-[4px] border-white bg-[#f5fbf7]">
                  <img
                    src={slide.slideImage || productImage}
                    alt={`${slide.titleTop} ${slide.titleAccent}`}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = productImage;
                    }}
                    className="w-full h-full object-cover object-[56%_50%] transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  {/* Subtle curved bottom scrim keeping caption readable without obscuring the bottle */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b2618]/65 via-[#0b2618]/15 to-transparent pt-6 pb-3 sm:pb-5 px-8 sm:px-14 flex items-end justify-center sm:justify-between gap-3">
                    <div className="text-white text-center sm:text-left min-w-0">
                      <p className="hidden sm:block text-[11px] font-medium text-[#d4f0dc]">
                        TUNE-UP+ · Herbs of Foods
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-white truncate whitespace-nowrap">
                        <span className="sm:hidden">{slide.taglineLabel}</span>
                        <span className="hidden sm:inline">{slide.imageCaption}</span>
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex shrink-0 bg-white/95 text-[#0f4c2f] text-xs font-semibold px-3 py-1.5 rounded-full items-center gap-1.5 shadow-sm">
                      <Move3d className="w-3.5 h-3.5 text-[#e0821e]" />
                      Inspect
                    </span>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </div>

        {/* 4 Floating White Trust Cards Row (exact structural match to reference template) */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 animate-fade-up">
          {TRUST_BADGES.map((badge, idx) => {
            const Icon = idx === 0 ? ShieldCheck : idx === 1 ? Award : Leaf;
            return (
              <div
                key={badge.id}
                className="group bg-white rounded-2xl px-5 py-4 border border-[#e3efe7] pharma-card-shadow benefit-card-hover flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-[#e8f5ec] text-[#0f4c2f] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#0f4c2f] group-hover:text-white">
                  <Icon className="w-6 h-6" strokeWidth={1.8} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#0f4c2f] leading-snug group-hover:text-[#1e7a48] transition-colors">
                    {badge.title}
                  </h3>
                  <p dir="rtl" className="text-xs text-[#4b5c52] mt-0.5 truncate">
                    {badge.urduTitle}
                  </p>
                </div>
              </div>
            );
          })}

          <div className="group bg-white rounded-2xl px-5 py-4 border border-[#e3efe7] pharma-card-shadow benefit-card-hover flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#fdf1e2] text-[#e0821e] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#e0821e] group-hover:text-white">
              <Truck className="w-6 h-6" strokeWidth={1.8} />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-[#0f4c2f] leading-snug group-hover:text-[#1e7a48] transition-colors">
                Free Cash on Delivery
              </h3>
              <p className="text-xs text-[#4b5c52] mt-0.5 truncate">
                Across Pakistan · 3–5 Days
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useState, useRef } from 'react';
import {
  CheckCircle,
  Star,
  ShoppingCart,
  ShieldCheck,
  Leaf,
  MessageSquare,
  X,
  Truck,
  Lock,
  ArrowLeft,
  Clock,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  Move3d,
  RotateCw,
  Award,
} from 'lucide-react';
import { CONTACT_DETAILS } from '../data';
import heroStudioBottle from '../assets/images/tuneup_hero_studio_bottle_1798655047785.jpg';
import bottleImg from '../assets/images/tuneup_premium_bottle_1781620630182.jpg';
import flatlayImg from '../assets/images/tuneup_bottle_flatlay_1786021147949.jpg';
import pcsirReportImg from '../assets/images/pcsir_certificate_report_1786021131619.jpg';
import capsulesSpillImg from '../assets/images/tuneup_product_1781618495850.jpg';
import herbsBottleImg from '../assets/images/heart_care_patient_1786021338944.jpg';
import familyImg from '../assets/images/tuneup_family_1781618517187.jpg';
import Medicine3DInspector, { InspectorView } from './Medicine3DInspector';
import PharmaFooter from './PharmaFooter';

interface TuneUpPlusProductPageProps {
  onBackToMain?: () => void;
}

export default function TuneUpPlusProductPage({ onBackToMain }: TuneUpPlusProductPageProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  // Lightweight inline 3D drag/scroll tilt state
  const [rotY, setRotY] = useState(0);
  const [rotX, setRotX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; ry: number; rx: number } | null>(null);

  // Form State
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [nearby, setNearby] = useState('');

  const unitPrice = 6900;
  const totalPrice = quantity * unitPrice;

  const productImages: InspectorView[] = [
    {
      id: 'front-studio',
      src: heroStudioBottle,
      title: 'Studio View (Tune-Up+ Bottle & Capsules)',
      subtitle: '60 Organic Herbal Capsules',
    },
    {
      id: 'front',
      src: bottleImg,
      title: 'Front View (Tune-Up+ Bottle)',
      subtitle: 'Original Packaging',
    },
    {
      id: 'flatlay',
      src: flatlayImg,
      title: 'Flatlay View (Bottle with Herbs & Tea)',
      subtitle: 'Herbs of Foods',
    },
    {
      id: 'pcsir',
      src: pcsirReportImg,
      title: 'PCSIR Lab Test Report (100% Certified)',
      subtitle: 'Lahore Official Lab Report',
    },
    {
      id: 'capsules',
      src: capsulesSpillImg,
      title: 'Capsules View (Spilled with Ingredients)',
      subtitle: '100% Pure Organic',
    },
    {
      id: 'herbs',
      src: herbsBottleImg,
      title: 'Natural Herbs View (Bottle with Fresh Herbs)',
      subtitle: 'Steroid-Free Formula',
    },
    {
      id: 'lifestyle',
      src: familyImg,
      title: 'Lifestyle View (Happy Health)',
      subtitle: 'Whole Family (16+ Yrs)',
    },
  ];

  const handleNextImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSelectedImageIndex((prev) => (prev + 1) % productImages.length);
    setRotX(0);
    setRotY(0);
  };

  const handlePrevImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSelectedImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
    setRotX(0);
    setRotY(0);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, ry: rotY, rx: rotX };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setRotY(Math.max(-22, Math.min(22, dragStartRef.current.ry + dx * 0.2)));
    setRotX(Math.max(-14, Math.min(14, dragStartRef.current.rx - dy * 0.14)));
    if (Math.abs(dx) > 130) {
      if (dx < 0) handleNextImage();
      else handlePrevImage();
      dragStartRef.current = { x: e.clientX, y: e.clientY, ry: 0, rx: 0 };
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) > 20) {
      e.preventDefault();
      if (e.deltaY > 0) handleNextImage();
      else handlePrevImage();
    }
  };

  const handleModalOrderSubmit = (e: React.FormEvent) => {
    if (!name.trim() || !phone.trim() || !city.trim() || !address.trim()) {
      e.preventDefault();
      return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const testCode = urlParams.get('test_event_code');
    const pixelOptions = testCode ? { test_event_code: testCode } : {};

    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq(
        'track',
        'Purchase',
        {
          value: totalPrice,
          currency: 'PKR',
          content_name: 'Tune-Up+ Organic Herbal Capsules',
          content_type: 'product',
          num_items: quantity,
        },
        pixelOptions
      );

      (window as any).fbq(
        'track',
        'Lead',
        {
          content_name: 'Tune-Up+ Order Lead',
          value: totalPrice,
          currency: 'PKR',
        },
        pixelOptions
      );
    }
  };

  return (
    <div className="min-h-screen pharma-canvas text-[#111b15] flex flex-col">
      {/* Clean Sticky Header matching Reference Template */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#e3efe7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {onBackToMain && (
              <button
                type="button"
                onClick={onBackToMain}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f4c2f] hover:text-[#1e7a48] cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Main Website</span>
              </button>
            )}
            <span className="h-5 w-px bg-[#dfece3] hidden sm:inline-block" aria-hidden="true" />
            <span className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap">
              <img
                src="/assets/tuneup-tree-icon.png"
                alt="TUNE-UP+ Herbs of Foods logo"
                width={34}
                height={34}
                decoding="async"
                className="w-[34px] h-[34px] object-contain shrink-0"
              />
              <span className="flex flex-col items-start leading-none">
                <span className="font-display text-lg font-bold text-[#0f4c2f]">
                  TUNE-UP<span className="text-[#d49412]">+</span>
                </span>
                <span className="text-[8.5px] font-semibold tracking-[0.14em] text-[#d49412] mt-0.5">
                  HERBS O FOODS
                </span>
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={`https://wa.me/${CONTACT_DETAILS.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#1e7a48] border border-[#cde0d3] bg-[#f5fbf7] hover:bg-[#e6f4ea] w-9 h-9 sm:w-auto sm:h-auto sm:px-4 sm:py-2 rounded-full transition-colors whitespace-nowrap cta-hover"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{CONTACT_DETAILS.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => setIsOrderModalOpen(true)}
              className="bg-[#0f4c2f] hover:bg-[#1e7a48] text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-full inline-flex items-center gap-1.5 sm:gap-2 shadow-sm cursor-pointer whitespace-nowrap cta-hover"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Order Now</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Product Display & Buy Box */}
      <main className="flex-1">
        <section className="py-10 sm:py-14 lg:py-16 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full border-[26px] border-[#a9d9b4]/35"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative z-10">
            {/* Left: Interactive 3D Product Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#e3efe7] pharma-card-shadow">
                <div
                  onWheel={handleWheel}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerLeave={handlePointerUp}
                  className={`relative aspect-square w-full max-w-[460px] mx-auto rounded-2xl bg-gradient-to-b from-white via-[#f5fbf7] to-[#eaf5ee] flex items-center justify-center p-3 overflow-hidden select-none touch-none ${
                    isDragging ? 'cursor-grabbing' : 'cursor-grab'
                  }`}
                >
                  <div
                    className="w-full h-full preserve-3d flex items-center justify-center"
                    style={{
                      transform: `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
                      transition: isDragging
                        ? 'none'
                        : 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <img
                      src={productImages[selectedImageIndex].src}
                      alt={productImages[selectedImageIndex].title}
                      loading={selectedImageIndex === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      draggable={false}
                      className="w-full h-full object-contain rounded-xl pointer-events-none"
                    />
                  </div>

                  {/* Arrows */}
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Previous Image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 border border-[#dfece3] text-[#0f4c2f] hover:bg-[#0f4c2f] hover:text-white shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Next Image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 border border-[#dfece3] text-[#0f4c2f] hover:bg-[#0f4c2f] hover:text-white shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Top Controls */}
                  <div className="absolute top-3 left-3 bg-white/95 border border-[#dfece3] text-[#0f4c2f] text-[11px] font-semibold px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-sm">
                    <Move3d className="w-3.5 h-3.5 text-[#e0821e]" />
                    <span>Drag or Scroll 3D</span>
                  </div>

                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setRotX(0);
                        setRotY(0);
                      }}
                      aria-label="Reset rotation"
                      className="w-9 h-9 rounded-full bg-white/95 border border-[#dfece3] text-[#0f4c2f] hover:bg-[#e6f4ea] shadow-sm flex items-center justify-center cursor-pointer"
                    >
                      <RotateCw className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(true)}
                      aria-label="Open full 3D view"
                      className="w-9 h-9 rounded-full bg-white/95 border border-[#dfece3] text-[#0f4c2f] hover:bg-[#0f4c2f] hover:text-white shadow-sm flex items-center justify-center cursor-pointer"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Caption */}
                  <div className="absolute bottom-3 inset-x-3 flex justify-center">
                    <span className="bg-white/95 border border-[#dfece3] text-[#0f4c2f] text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm truncate max-w-full">
                      {productImages[selectedImageIndex].title}
                    </span>
                  </div>
                </div>

                {/* Thumbnails */}
                <div className="mt-4 pt-4 border-t border-[#eef5f0]">
                  <p className="text-xs font-medium text-[#4b5c52] mb-2.5 text-center">
                    Select Product Image ({selectedImageIndex + 1} of {productImages.length})
                  </p>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                    {productImages.map((img, idx) => (
                      <button
                        key={img.id}
                        type="button"
                        onClick={() => {
                          setSelectedImageIndex(idx);
                          setRotX(0);
                          setRotY(0);
                        }}
                        className={`aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-[#f5fbf7] ${
                          idx === selectedImageIndex
                            ? 'border-[#0f4c2f] shadow-sm scale-105'
                            : 'border-[#dfece3] opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img.src}
                          alt={img.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Contiguous Purchase Module */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#1e7a48]">
                  TUNE-UP+ · HERBS OF FOODS
                </p>

                <h1
                  className="font-display font-bold tracking-tight text-[#0f4c2f] leading-[1.1]"
                  style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
                >
                  Tune-Up+ Herbal Capsules
                </h1>

                <p className="text-sm sm:text-base text-[#4b5c52] leading-relaxed">
                  60 Capsules — 1 Month Complete Herbal Course · PCSIR Tested &amp; Certified · 100% Steroid-Free
                </p>
              </div>

              {/* 4 Trust Highlights */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white rounded-2xl p-3.5 border border-[#e3efe7] flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#1e7a48] shrink-0" />
                  <span className="text-xs font-semibold text-[#0f4c2f]">Trusted Quality</span>
                </div>
                <div className="bg-white rounded-2xl p-3.5 border border-[#e3efe7] flex items-center gap-3">
                  <Star className="w-5 h-5 text-[#e0821e] shrink-0" />
                  <span className="text-xs font-semibold text-[#0f4c2f]">1000+ Trusted Customers</span>
                </div>
                <div className="bg-white rounded-2xl p-3.5 border border-[#e3efe7] flex items-center gap-3">
                  <Truck className="w-5 h-5 text-[#0f4c2f] shrink-0" />
                  <span className="text-xs font-semibold text-[#0f4c2f]">Free Delivery in Pakistan</span>
                </div>
                <div className="bg-white rounded-2xl p-3.5 border border-[#e3efe7] flex items-center gap-3">
                  <Leaf className="w-5 h-5 text-[#1e7a48] shrink-0" />
                  <span className="text-xs font-semibold text-[#0f4c2f]">100% Herbal Formula</span>
                </div>
              </div>

              {/* Price Card */}
              <div className="bg-white rounded-3xl p-6 border border-[#e3efe7] pharma-card-shadow space-y-3">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-display text-4xl font-bold text-[#0f4c2f] tabular-nums">
                    Rs. 6,900
                  </span>
                  <span className="text-lg text-[#6b7c72] line-through tabular-nums">
                    Rs. 9,900
                  </span>
                  <span className="text-xs font-bold text-[#e0821e]">
                    Save Rs. 3,000 (30% OFF)
                  </span>
                </div>
                <p className="text-xs text-[#4b5c52] pt-2 border-t border-[#eef5f0]">
                  Pakistani Currency (PKR) · Free Delivery Across All Cities · Cash on Delivery
                </p>

                <div className="pt-2 space-y-3">
                  <button
                    type="button"
                    onClick={() => setIsOrderModalOpen(true)}
                    className="w-full bg-[#0f4c2f] hover:bg-[#1e7a48] text-white font-semibold text-base py-4 px-6 rounded-full inline-flex items-center justify-center gap-2.5 shadow-md transition-colors cursor-pointer"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span>Order Now — Cash on Delivery</span>
                  </button>

                  <a
                    href={`https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=Assalam-o-Alaikum%20Tune-Up%2B%20Herbal%20Capsules%20ke%20bare%20me%20rabta%20karna%20hai`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#f5fbf7] hover:bg-[#e6f4ea] text-[#0f4c2f] border border-[#cde0d3] font-semibold text-sm py-3 px-6 rounded-full inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#1e7a48]" />
                    <span>WhatsApp Order ({CONTACT_DETAILS.phoneDisplay})</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4b5c52] pt-2">
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-[#1e7a48]" /> No Advance Payment
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#e0821e]" /> Dispatch Within 24 Hours
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0f4c2f]" /> Safe Private Packaging
                  </span>
                </div>
              </div>

              {/* 3 Core Feature Summary */}
              <div className="grid grid-cols-3 gap-3 text-center text-xs font-semibold text-[#0f4c2f]">
                <div className="bg-[#f5fbf7] border border-[#dfece3] py-3 rounded-2xl">
                  60 Capsules
                </div>
                <div className="bg-[#f5fbf7] border border-[#dfece3] py-3 rounded-2xl">
                  PCSIR Tested
                </div>
                <div className="bg-[#f5fbf7] border border-[#dfece3] py-3 rounded-2xl">
                  Steroid-Free
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Feature Cards Section */}
        <section className="py-12 bg-white border-y border-[#e3efe7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-3 text-sm font-semibold text-[#0f4c2f]">
                <span className="w-7 h-[1.5px] bg-[#1e7a48]" aria-hidden="true" />
                <span>Why Choose TUNE-UP+</span>
                <span className="w-7 h-[1.5px] bg-[#1e7a48]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0f4c2f]">
                Hamari Teen Badi Khususiyaat
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#f8fcf9] p-7 rounded-2xl border border-[#e3efe7] text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#e8f5ec] text-[#0f4c2f] flex items-center justify-center mx-auto">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#0f4c2f]">PCSIR Lab Tested</h3>
                <p className="text-sm text-[#4b5c52] leading-relaxed">
                  Heavy metals aur harmful bacteria se pak. PCSIR Laboratories Lahore se certified aur shuda safe formula.
                </p>
              </div>
              <div className="bg-[#f8fcf9] p-7 rounded-2xl border border-[#e3efe7] text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#e8f5ec] text-[#1e7a48] flex items-center justify-center mx-auto">
                  <Leaf className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#0f4c2f]">100% Natural</h3>
                <p className="text-sm text-[#4b5c52] leading-relaxed">
                  Koi chemical, koi steroid nahi. Khalis jari bootiyon se tayyar karda jo aap ki sehat ka qudrati khayal rakhe.
                </p>
              </div>
              <div className="bg-[#f8fcf9] p-7 rounded-2xl border border-[#e3efe7] text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#fdf1e2] text-[#e0821e] flex items-center justify-center mx-auto">
                  <Star className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#0f4c2f]">1000+ Trusted Customers</h3>
                <p className="text-sm text-[#4b5c52] leading-relaxed">
                  Pakistan bhar mein hazardon khush-haal khandan TUNE-UP+ par aetmad karte hain. Verified result aur positive feedback.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Description + Dosage + WhatsApp Card */}
        <section className="py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-8 border border-[#e3efe7] pharma-card-shadow space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#e0821e]">Product Tafseelat</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0f4c2f] mt-1">
                  TUNE-UP+ Kya Hai Aur Kaise Kam Karta Hai?
                </h2>
              </div>

              <div className="space-y-3 text-sm sm:text-base text-[#4b5c52] leading-relaxed">
                <p className="font-semibold text-[#0f4c2f]">
                  Tune-Up+ qudrati jari bootiyon se bana ek khalis herbal supplement hai.
                </p>
                <p>
                  Ye shugar, dil, jigar, gurday, joron ka dard, bal, jild, tawanai aur yaddasht ke liye mufeed hai.
                </p>
                <p>
                  PCSIR Laboratories Lahore mein test shuda aur steroid-free paya gaya.
                </p>
              </div>

              <div className="bg-[#f5fbf7] border border-[#dfece3] rounded-2xl p-5 space-y-2">
                <h3 className="font-display text-base font-bold text-[#0f4c2f]">
                  Istemal Ka Tariqa (Dosage)
                </h3>
                <ul className="space-y-1.5 text-sm text-[#4b5c52]">
                  <li><strong className="text-[#0f4c2f]">Quantity:</strong> 60 Capsules (1 Month Course)</li>
                  <li><strong className="text-[#0f4c2f]">Tariqa:</strong> Rozana 2 capsules (Ek subah, ek shaam khane ke baad paani ke sath)</li>
                  <li><strong className="text-[#0f4c2f]">Parez:</strong> Koi sakht parez nahi, qudrati khorak ke sath shamil karein.</li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => setIsOrderModalOpen(true)}
                className="w-full sm:w-auto bg-[#e0821e] hover:bg-[#c97217] text-white font-semibold py-3.5 px-7 rounded-full inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Order Now — Cash on Delivery (Rs. 6,900)</span>
              </button>
            </div>

            <div className="lg:col-span-5 bg-[#0f4c2f] text-white rounded-3xl p-7 sm:p-8 flex flex-col justify-between text-center space-y-6">
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-[#1e7a48] flex items-center justify-center mx-auto">
                  <MessageSquare className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    WhatsApp Karein
                  </h3>
                  <p className="text-sm text-emerald-100/85 mt-1">
                    Direct hamari health support team se rabta karein
                  </p>
                </div>
                <div className="bg-white/10 border border-white/15 rounded-2xl p-4">
                  <p className="text-xs text-emerald-100/80">Official Number</p>
                  <p className="font-display text-2xl font-bold text-[#f5c06f] tabular-nums mt-1">
                    {CONTACT_DETAILS.phoneDisplay}
                  </p>
                  <p className="text-xs text-emerald-100/80 mt-1">
                    Available 24/7 for order and support
                  </p>
                </div>
              </div>

              <a
                href={`https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=Assalam-o-Alaikum%20Tune-Up%2B%20Herbal%20Capsules%20ke%20bare%20me%20rabta%20karna%20hai`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#e0821e] hover:bg-[#c97217] text-white font-semibold py-3.5 px-6 rounded-full inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Message Us</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <PharmaFooter onNavigate={() => onBackToMain && onBackToMain()} />

      {/* Responsive Floating WhatsApp Action */}
      <a
        href={`https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=Assalam-o-Alaikum!%20Mujhe%20Tune-Up%2B%20ke%20bare%20mein%20rehnemai%20chahiye.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Support"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 bg-[#1e7a48] hover:bg-[#0f4c2f] text-white px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-full shadow-lg inline-flex items-center gap-2 text-xs sm:text-sm font-semibold animate-bounce-5s cta-hover"
      >
        <MessageSquare className="w-4 h-4 shrink-0" />
        <span>WhatsApp</span>
      </a>

      {/* Full Interactive 3D Modal */}
      <Medicine3DInspector
        views={productImages}
        initialIndex={selectedImageIndex}
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        onAddToCart={() => setIsOrderModalOpen(true)}
      />

      {/* Order Form Popup Modal (preserves exact FormSubmit.co fields) */}
      {isOrderModalOpen && (
        <div
          onClick={() => setIsOrderModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b2417]/65 backdrop-blur-sm animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#dfece3] flex flex-col max-h-[90vh]"
          >
            <div className="bg-[#0f4c2f] text-white px-6 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-[#f09a2b]" />
                <h3 className="font-display text-lg font-bold">
                  Order Form — Cash on Delivery
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsOrderModalOpen(false)}
                aria-label="Close"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <div className="bg-[#f2f9f4] border border-[#dcece1] px-4 py-3 rounded-2xl text-xs font-semibold text-[#0f4c2f] flex items-center justify-between">
                <span>Product: TUNE-UP+ Capsules</span>
                <span>60 Capsules</span>
              </div>

              <form
                action={CONTACT_DETAILS.formSubmitEndpoint}
                method="POST"
                onSubmit={handleModalOrderSubmit}
                className="space-y-3.5"
              >
                <input type="hidden" name="_subject" value="New Order from Tune-Up+ Product Page" />
                <input
                  type="hidden"
                  name="_autoresponse"
                  value="Thank you for your order! We will contact you shortly. - Tune-Up+ Team"
                />
                <input type="hidden" name="_captcha" value="true" />
                <input type="hidden" name="_template" value="box" />
                <input
                  type="hidden"
                  name="Product Name"
                  value="TUNE-UP+ Herbal Capsules (60 Capsules)"
                />
                <input
                  type="hidden"
                  name="Calculated Total Price"
                  value={`Rs. ${totalPrice.toLocaleString()}`}
                />

                <div>
                  <label className="block text-xs font-semibold text-[#0f4c2f] mb-1">
                    Full Name (Naam) *
                  </label>
                  <input
                    type="text"
                    name="Name"
                    required
                    placeholder="Apka poora naam"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#f8fbf9] border border-[#d6e6dc] focus:border-[#0f4c2f] rounded-xl px-4 py-2.5 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0f4c2f] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    name="Phone"
                    required
                    placeholder="0300 1234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#f8fbf9] border border-[#d6e6dc] focus:border-[#0f4c2f] rounded-xl px-4 py-2.5 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0f4c2f] mb-1">
                    City (Shehar) *
                  </label>
                  <input
                    type="text"
                    name="City"
                    required
                    placeholder="Apka shehar (e.g. Lahore, Karachi, Islamabad)"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-[#f8fbf9] border border-[#d6e6dc] focus:border-[#0f4c2f] rounded-xl px-4 py-2.5 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0f4c2f] mb-1">
                    Complete Address (Ghar Ka Pata) *
                  </label>
                  <textarea
                    name="Address"
                    required
                    rows={2}
                    placeholder="Ghar/Dukaan ka number, street, mohalla"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-[#f8fbf9] border border-[#d6e6dc] focus:border-[#0f4c2f] rounded-xl px-4 py-2.5 text-sm outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0f4c2f] mb-1">
                    Near By (Qareebi Mashhoor Jaga)
                  </label>
                  <input
                    type="text"
                    name="Nearby Landmark"
                    placeholder="Ghar/dukaan ke qareeb mashhoor masjid, hospital ya chowk"
                    value={nearby}
                    onChange={(e) => setNearby(e.target.value)}
                    className="w-full bg-[#f8fbf9] border border-[#d6e6dc] focus:border-[#0f4c2f] rounded-xl px-4 py-2.5 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0f4c2f] mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    name="Email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#f8fbf9] border border-[#d6e6dc] focus:border-[#0f4c2f] rounded-xl px-4 py-2.5 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0f4c2f] mb-1">
                    Quantity (Kitne Pack Sets?) *
                  </label>
                  <select
                    name="Quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full bg-[#f8fbf9] border border-[#d6e6dc] focus:border-[#0f4c2f] rounded-xl px-4 py-2.5 text-sm font-semibold text-[#0f4c2f] outline-none cursor-pointer"
                  >
                    <option value={1}>1 Pack (60 Capsules) — Rs. 6,900</option>
                    <option value={2}>2 Packs (120 Capsules) — Rs. 13,800</option>
                    <option value={3}>3 Packs (180 Capsules) — Rs. 20,700</option>
                    <option value={4}>4 Packs (240 Capsules) — Rs. 27,600</option>
                    <option value={5}>5 Packs (300 Capsules) — Rs. 34,500</option>
                  </select>
                </div>

                <div className="bg-[#f2f9f4] border border-[#dcece1] p-4 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-[#4b5c52] block">
                      Total Payable (COD)
                    </span>
                    <span className="text-[11px] text-[#1e7a48]">
                      Free Home Delivery Nationwide
                    </span>
                  </div>
                  <span className="font-display text-2xl font-bold text-[#0f4c2f] tabular-nums">
                    Rs. {totalPrice.toLocaleString()}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#e0821e] hover:bg-[#c97217] text-white font-semibold py-3.5 px-6 rounded-full inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Submit Order (Cash on Delivery)</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

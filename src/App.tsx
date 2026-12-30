import React, { useState, useEffect, useMemo } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  MessageSquare,
  Star,
  CheckCircle,
  Leaf,
  Move3d,
  Plus,
  Users,
  Award,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import {
  INGREDIENTS,
  TESTIMONIALS,
  PRODUCT_PACKAGES,
  FAQS,
  CONTACT_DETAILS,
} from './data';
import { CartItem, Ingredient, ProductPackage } from './types';
import heroStudioBottle from './assets/images/tuneup_hero_studio_bottle_1798655047785.jpg';
import productImage from './assets/images/tuneup_premium_bottle_1781620630182.jpg';
import flatlayImg from './assets/images/tuneup_bottle_flatlay_1786021147949.jpg';
import capsulesSpillImg from './assets/images/tuneup_product_1781618495850.jpg';
import familyImage from './assets/images/tuneup_family_1781618517187.jpg';
import pcsirReportImg from './assets/images/pcsir_certificate_report_1786021131619.jpg';
import PharmaHeader from './components/PharmaHeader';
import PharmaFooter from './components/PharmaFooter';
import HeroCarousel from './components/HeroCarousel';
import BenefitsSection from './components/BenefitsSection';
import OrderContactSection from './components/OrderContactSection';
import TuneUpPlusProductPage from './components/TuneUpPlusProductPage';
import NotFoundPage from './components/NotFoundPage';
import Medicine3DInspector, { InspectorView } from './components/Medicine3DInspector';
import CartDrawer from './components/CartDrawer';
import TiltCard3D from './components/TiltCard3D';

export default function App() {
  const [currentPath, setCurrentPath] = useState(
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [activeSection, setActiveSection] = useState('home');
  const [backToTopVisible, setBackToTopVisible] = useState(false);

  // Interactive UI states
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [inspectorIndex, setInspectorIndex] = useState(0);

  const inspectorViews: InspectorView[] = useMemo(
    () => [
      {
        id: 'hero-studio',
        src: heroStudioBottle,
        title: 'TUNE-UP+ Herbal Capsules (Studio View)',
        subtitle: '60 Organic Capsules · 1 Month Course',
      },
      {
        id: 'front',
        src: productImage,
        title: 'TUNE-UP+ Front Bottle View',
        subtitle: 'Original Packaging · Herbs of Foods',
      },
      {
        id: 'starter',
        src: PRODUCT_PACKAGES[0].image || productImage,
        title: PRODUCT_PACKAGES[0].name,
        subtitle: `${PRODUCT_PACKAGES[0].volume} · Rs. ${PRODUCT_PACKAGES[0].price.toLocaleString()}`,
      },
      {
        id: 'couple',
        src: PRODUCT_PACKAGES[1].image || productImage,
        title: PRODUCT_PACKAGES[1].name,
        subtitle: `${PRODUCT_PACKAGES[1].volume} · Rs. ${PRODUCT_PACKAGES[1].price.toLocaleString()}`,
      },
      {
        id: 'family',
        src: PRODUCT_PACKAGES[2].image || productImage,
        title: PRODUCT_PACKAGES[2].name,
        subtitle: `${PRODUCT_PACKAGES[2].volume} · Rs. ${PRODUCT_PACKAGES[2].price.toLocaleString()}`,
      },
      {
        id: 'flatlay',
        src: flatlayImg,
        title: 'Bottle & Herbs Flatlay',
        subtitle: '100% Food Herbs',
      },
      {
        id: 'capsules',
        src: capsulesSpillImg,
        title: 'Capsules with Natural Ingredients',
        subtitle: 'Zero Chemical Steroids',
      },
      {
        id: 'pcsir',
        src: pcsirReportImg,
        title: 'PCSIR Laboratories Lahore Official Test Report',
        subtitle: '100% Steroid-Free & Heavy Metals Pass',
      },
    ],
    []
  );

  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Trigger Meta Pixel PageView on client-side route changes
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).fbq) {
      const urlParams = new URLSearchParams(window.location.search);
      const testCode = urlParams.get('test_event_code');
      const pixelOptions = testCode ? { test_event_code: testCode } : {};
      (window as any).fbq('track', 'PageView', {}, pixelOptions);
    }
  }, [currentPath]);

  // Scroll spy for header active underline & back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setBackToTopVisible(window.scrollY > 450);

      const sections = ['home', 'product', 'benefits', 'quality', 'testimonials', 'contact'];
      const scrollPos = window.scrollY + 140;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateToProductPage = () => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/tuneupplus/');
      setCurrentPath('/tuneupplus/');
      window.scrollTo(0, 0);

      if ((window as any).fbq) {
        const urlParams = new URLSearchParams(window.location.search);
        const testCode = urlParams.get('test_event_code');
        const pixelOptions = testCode ? { test_event_code: testCode } : {};

        (window as any).fbq(
          'track',
          'InitiateCheckout',
          {
            content_name: 'Tune-Up+ Organic Herbal Capsules',
            currency: 'PKR',
            value: 6900,
          },
          pixelOptions
        );
      }
    }
  };

  const navigateToHome = () => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/');
      setCurrentPath('/');
      window.scrollTo(0, 0);
    }
  };

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.pageYOffset - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleHeaderNavigate = (id: string, isPage?: boolean) => {
    if (isPage) navigateToProductPage();
    else scrollTo(id);
  };

  const handleAddToCart = (pkg: ProductPackage) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.pkg.id === pkg.id);
      if (existing) {
        return prev.map((i) =>
          i.pkg.id === pkg.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { pkg, quantity: 1 }];
    });
    setIsCartOpen(true);

    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'AddToCart', {
        content_name: pkg.name,
        currency: 'PKR',
        value: pkg.price,
      });
    }
  };

  const handleUpdateQty = (packageId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) =>
          i.pkg.id === packageId
            ? { ...i, quantity: Math.max(0, i.quantity + delta) }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveItem = (packageId: string) => {
    setCartItems((prev) => prev.filter((i) => i.pkg.id !== packageId));
  };

  const openInspector = (idx = 0) => {
    setInspectorIndex(idx);
    setInspectorOpen(true);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Route dispatching
  if (currentPath.includes('tuneupplus')) {
    return <TuneUpPlusProductPage onBackToMain={navigateToHome} />;
  }

  const isRootPath =
    currentPath === '/' ||
    currentPath === '' ||
    currentPath === '/index.html' ||
    currentPath.startsWith('/#');
  if (!isRootPath) {
    return (
      <NotFoundPage
        onBackToHome={navigateToHome}
        onGoToProductPage={navigateToProductPage}
      />
    );
  }

  const barColors: Record<string, string> = {
    forest: 'bg-[#0f4c2f]',
    amber: 'bg-[#e0821e]',
    green: 'bg-[#1e7a48]',
    gold: 'bg-[#f09a2b]',
  };

  const barIconColors: Record<string, string> = {
    forest: 'text-[#0f4c2f]',
    amber: 'text-[#e0821e]',
    green: 'text-[#1e7a48]',
    gold: 'text-[#d9841b]',
  };

  return (
    <div className="min-h-screen flex flex-col pharma-canvas text-[#111b15] overflow-x-clip">
      {/* Sticky Reference-Matched Header */}
      <PharmaHeader
        activeId={activeSection}
        cartCount={cartCount}
        onNavigate={handleHeaderNavigate}
        onOpenCart={() => setIsCartOpen(true)}
        onAddToCart={handleAddToCart}
        onInspectProduct={() => openInspector(0)}
      />

      <main className="flex-1">
        {/* 1. Reference-Matched Hero + 4 Floating White Trust Cards */}
        <HeroCarousel
          productImage={productImage}
          onOrderClick={navigateToProductPage}
          onMoreClick={() => scrollTo('benefits')}
          onInspect3D={openInspector}
        />

        {/* 2. Our Products — 4-Column Studio Range Cards with Colored Bottom Bars */}
        <section id="product" className="py-16 lg:py-20 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="space-y-8">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <div className="inline-flex items-center gap-3 text-sm font-semibold text-[#0f4c2f]">
                  <span className="w-7 h-[1.5px] bg-[#1e7a48]" aria-hidden="true" />
                  <span>Kamil Ghiza, Kamil Ilaj</span>
                  <span className="w-7 h-[1.5px] bg-[#1e7a48]" aria-hidden="true" />
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0f4c2f]">
                  Tune-Up+ Herbal Capsules Ki Haqeeqat
                </h2>
                <p className="text-sm sm:text-base text-[#4b5c52]">
                  Hum koi jhuuti dawa nahi bechte! Hamari product jism ke har uzv (organ) ko ash-shifa khubiyan faraham karti hai.
                </p>
              </div>

              {/* Exact 4-Card Row Matching Reference "Comprehensive Range for a Healthier Life" */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {PRODUCT_PACKAGES.map((pkg, idx) => {
                  const colorKey = pkg.barColor || (idx === 0 ? 'forest' : idx === 1 ? 'amber' : 'green');
                  return (
                    <TiltCard3D
                      key={pkg.id}
                      maxTilt={6}
                      className="bg-white rounded-2xl border border-[#e3efe7] pharma-card-shadow hover:pharma-card-shadow-hover transition-shadow overflow-hidden flex flex-col justify-between group"
                    >
                      {/* Clean Studio Image Area */}
                      <button
                        type="button"
                        onClick={() => openInspector(idx + 2)}
                        className="relative w-full aspect-[4/3] bg-white p-4 flex items-center justify-center overflow-hidden cursor-pointer"
                        aria-label={`Inspect ${pkg.name} in 3D`}
                      >
                        <img
                          src={pkg.image || productImage}
                          alt={pkg.name}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-3 right-3 bg-[#f5fbf7] border border-[#dfece3] text-[#0f4c2f] text-[10px] font-semibold px-2 py-1 rounded-full inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Move3d className="w-3 h-3 text-[#e0821e]" />
                          3D
                        </span>
                      </button>

                      {/* Reliable Course & Trust Highlights (full prices shown inside Cart & Order Form) */}
                      <div className="px-4 pb-3 space-y-1 text-center">
                        <p className="text-[11px] font-medium text-[#6b7c72]">
                          {pkg.volume}
                        </p>
                        <p className="font-display text-xl font-bold text-[#0f4c2f]">
                          {pkg.duration}
                        </p>
                        <p className="text-[11px] font-semibold text-[#e0821e]">
                          {pkg.badge || 'Free Cash on Delivery'}
                        </p>
                      </div>

                      {/* Exact Reference Bottom Colored Bar with White Circle Arrow */}
                      <div className="px-3 pb-3 flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleAddToCart(pkg)}
                          className={`flex-1 ${barColors[colorKey]} hover:opacity-95 text-white rounded-full pl-4 pr-1.5 py-1.5 flex items-center justify-between gap-2 text-xs font-semibold transition-opacity cursor-pointer`}
                        >
                          <span className="truncate">{pkg.name}</span>
                          <span
                            className={`w-7 h-7 rounded-full bg-white ${barIconColors[colorKey]} flex items-center justify-center shrink-0`}
                          >
                            <Plus className="w-4 h-4" />
                          </span>
                        </button>
                      </div>
                    </TiltCard3D>
                  );
                })}

                {/* 4th Card: Full Product Page / PCSIR View (completes exact 4-column symmetry) */}
                <TiltCard3D
                  maxTilt={6}
                  onClick={navigateToProductPage}
                  className="bg-white rounded-2xl border border-[#e3efe7] pharma-card-shadow hover:pharma-card-shadow-hover transition-shadow overflow-hidden flex flex-col justify-between group cursor-pointer"
                >
                  <div className="relative w-full aspect-[4/3] bg-white p-4 flex items-center justify-center overflow-hidden">
                    <img
                      src={capsulesSpillImg}
                      alt="TUNE-UP+ Product Gallery"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="px-4 pb-3 space-y-1 text-center">
                    <p className="text-[11px] font-medium text-[#6b7c72]">
                      PCSIR Tested · Steroid-Free
                    </p>
                    <p className="font-display text-xl font-bold text-[#0f4c2f]">
                      3D Gallery
                    </p>
                    <p className="text-[11px] font-semibold text-[#1e7a48]">
                      View All Angles &amp; Report
                    </p>
                  </div>
                  <div className="px-3 pb-3">
                    <div className="w-full bg-[#f09a2b] text-white rounded-full pl-4 pr-1.5 py-1.5 flex items-center justify-between gap-2 text-xs font-semibold">
                      <span className="truncate">Product Page</span>
                      <span className="w-7 h-7 rounded-full bg-white text-[#d9841b] flex items-center justify-center shrink-0">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </TiltCard3D>
              </div>
            </div>

            {/* Specifications + Qudrati Jari Bootiyon (Ingredients) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Specifications Card + Dosage */}
              <div className="lg:col-span-4 space-y-5">
                <div className="bg-white rounded-2xl p-6 border border-[#e3efe7] pharma-card-shadow space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#eef5f0]">
                    <h3 className="font-display text-xl font-bold text-[#0f4c2f] flex items-center gap-2">
                      <Award className="w-5 h-5 text-[#e0821e]" />
                      Specifications
                    </h3>
                    <span className="text-xs font-semibold text-[#1e7a48]">Verified</span>
                  </div>
                  <dl className="space-y-3 text-sm">
                    <div className="flex justify-between gap-3 border-b border-[#f3f8f4] pb-2.5">
                      <dt className="text-[#4b5c52]">Physical Stress</dt>
                      <dd className="font-semibold text-[#0f4c2f] text-right">Instant Adaptogens</dd>
                    </div>
                    <div className="flex justify-between gap-3 border-b border-[#f3f8f4] pb-2.5">
                      <dt className="text-[#4b5c52]">Steroid Content</dt>
                      <dd className="font-semibold text-[#1e7a48] text-right">0% (100% Clean)</dd>
                    </div>
                    <div className="flex justify-between gap-3 border-b border-[#f3f8f4] pb-2.5">
                      <dt className="text-[#4b5c52]">Pack Volume</dt>
                      <dd className="font-semibold text-[#0f4c2f] text-right">60 Organic Capsules</dd>
                    </div>
                    <div className="flex justify-between gap-3 border-b border-[#f3f8f4] pb-2.5">
                      <dt className="text-[#4b5c52]">Lab Testing</dt>
                      <dd className="font-semibold text-[#e0821e] text-right">PCSIR Tested</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#4b5c52]">Target Audience</dt>
                      <dd className="font-semibold text-[#0f4c2f] text-right">Whole Family (16+ Yrs)</dd>
                    </div>
                  </dl>
                </div>

                <div className="bg-[#0f4c2f] text-white rounded-2xl p-6 space-y-2.5">
                  <div className="flex items-center gap-2 text-[#f5c06f] font-semibold text-sm">
                    <Clock className="w-4 h-4" />
                    <span>Istemal Ka Tarika</span>
                  </div>
                  <p className="text-sm text-emerald-50/90 leading-relaxed">
                    Rozana <strong className="text-white">1 capsule</strong> subah-nashtey ya raat ke khaney ke baad neem garam doodh ya paani ke sath lijiye. Joron ki zayada takleef me 2 capsules le sakte hain.
                  </p>
                </div>
              </div>

              {/* Right: All 6 Natural Ingredients (Click to expand) */}
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#0f4c2f]">
                      Qudrati Jari Bootiyon Ki Powers
                    </h3>
                    <p className="text-xs text-[#4b5c52] mt-0.5">
                      Details dekhne ke liye card par click karein:
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#1e7a48]">
                    100% Pure Organic Extracts
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {INGREDIENTS.map((ing) => {
                    const isSelected = selectedIngredient?.id === ing.id;
                    return (
                      <div
                        key={ing.id}
                        onClick={() => setSelectedIngredient(isSelected ? null : ing)}
                        className={`bg-white p-4 rounded-2xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#0f4c2f] pharma-card-shadow-hover'
                            : 'border-[#e3efe7] pharma-card-shadow hover:border-[#a9d9b4]'
                        }`}
                      >
                        <div className="flex gap-3.5 items-start">
                          <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#e3efe7] bg-[#f5fbf7] shrink-0 flex items-center justify-center">
                            {ing.image ? (
                              <img
                                src={ing.image}
                                alt={ing.name}
                                loading="lazy"
                                decoding="async"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <Leaf className="w-7 h-7 text-[#1e7a48]" strokeWidth={1.6} />
                            )}
                          </div>
                          <div className="flex-1 min-w-0 space-y-0.5">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-display text-sm font-bold text-[#0f4c2f] leading-snug">
                                {ing.name}
                              </h4>
                            </div>
                            <p
                              dir="rtl"
                              className="text-xs font-semibold text-[#1e7a48]"
                            >
                              {ing.urduName}
                            </p>
                            <p className="text-[11px] text-[#6b7c72] italic">
                              {ing.scientificName}
                            </p>
                            <p className="text-xs text-[#4b5c52] line-clamp-2 pt-1 leading-relaxed">
                              {ing.description}
                            </p>
                          </div>
                        </div>

                        {isSelected && (
                          <div className="mt-3 pt-3 border-t border-[#eef5f0] space-y-1.5 animate-fadeIn">
                            <p className="text-[11px] font-semibold text-[#0f4c2f]">
                              Key Health Benefits:
                            </p>
                            <ul className="space-y-1 text-xs text-[#4b5c52]">
                              {ing.benefits.map((b, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <CheckCircle className="w-3.5 h-3.5 text-[#1e7a48] shrink-0 mt-0.5" />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Family Wellness Split Feature Banner + Exact Reference 4-Column Stats Bar */}
            <div className="bg-white rounded-3xl border border-[#e3efe7] pharma-card-shadow overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-5">
                  <div className="inline-flex items-center gap-3 text-sm font-semibold text-[#0f4c2f]">
                    <span className="w-7 h-[1.5px] bg-[#1e7a48]" aria-hidden="true" />
                    <span>Pure Khandani Sehat</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0f4c2f] leading-tight">
                    Maa, Baap Aur Bachon Ke Liye{' '}
                    <span className="text-[#e0821e]">Yaksa Mufeed!</span>
                  </h3>
                  <p className="text-sm text-[#4b5c52] leading-relaxed">
                    Tune-Up+ ek mukammal khandaani nuskha hai jo aapke ghar ke har fard ko samajhta hai. Bachon ki nashonuma se lekar buzurgon ki tawanaai tak, hamara 100% qudrati formula aapki sehat ka raaz hai.
                  </p>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-[#0f4c2f]">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#1e7a48]" /> Kids Boost (16+ Years)
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#e0821e]" /> Parents Vitality &amp; Stamina
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle className="w-4 h-4 text-[#0f4c2f]" /> Elderly Pain Relief
                    </span>
                  </div>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={navigateToProductPage}
                      className="bg-[#0f4c2f] hover:bg-[#1e7a48] text-white text-sm font-semibold px-6 py-3 rounded-full inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Abhi Order Karein</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="lg:col-span-6 relative min-h-[280px] overflow-hidden bg-[#f2f9f4]">
                  <img
                    src={familyImage}
                    alt="Happy Pakistani generational family smiling in fresh green garden"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* 4-Column White Metrics Strip (Exact match to reference templates) */}
            <div className="bg-white rounded-2xl border border-[#e3efe7] pharma-card-shadow p-6 sm:p-7">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-[#e3efe7] text-center">
                <div className="lg:px-6 space-y-1">
                  <p className="font-display text-3xl font-bold text-[#0f4c2f] tabular-nums">
                    60
                  </p>
                  <p className="text-xs font-semibold text-[#4b5c52]">
                    Capsules · 1 Month Course
                  </p>
                </div>
                <div className="lg:px-6 space-y-1">
                  <p className="font-display text-3xl font-bold text-[#0f4c2f] tabular-nums">
                    0%
                  </p>
                  <p className="text-xs font-semibold text-[#4b5c52]">
                    Steroid Content
                  </p>
                </div>
                <div className="lg:px-6 space-y-1">
                  <p className="font-display text-3xl font-bold text-[#0f4c2f] tabular-nums">
                    1000+
                  </p>
                  <p className="text-xs font-semibold text-[#4b5c52]">
                    Trusted Customers
                  </p>
                </div>
                <div className="lg:px-6 space-y-1">
                  <p className="font-display text-3xl font-bold text-[#e0821e] tabular-nums">
                    100%
                  </p>
                  <p className="text-xs font-semibold text-[#4b5c52]">
                    Pure Herbal Formula
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Benefits, Lab Quality & Mission/Vision Style Section */}
        <BenefitsSection
          onOrderClick={navigateToProductPage}
          onInspectCertificate={() => openInspector(7)}
        />

        {/* 4. Customer Testimonials (Exact Urdu RTL + English Reviews with Google Icons & Hover Effects) */}
        <section id="testimonials" className="py-16 lg:py-20 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2.5 bg-white border border-[#dcece1] rounded-full px-4 py-1.5 shadow-sm text-sm font-semibold text-[#0f4c2f] cta-hover">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                  />
                </svg>
                <span>Google Verified Reviews · 4.9</span>
                <span className="inline-flex items-center gap-0.5 ml-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 text-[#f09a2b] fill-[#f09a2b]"
                    />
                  ))}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0f4c2f]">
                Hamare Khush-haal Customers
              </h2>
              <p className="text-sm sm:text-base text-[#4b5c52]">
                Lahore, Karachi, Pindi, Peshawar aur KPK se mard o khawateen ke sachy aur verified reviews.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TESTIMONIALS.map((review) => {
                const isUrdu = /[\u0600-\u06FF]/.test(review.text);
                return (
                  <article
                    key={review.id}
                    className="group relative overflow-hidden bg-white rounded-2xl p-6 border border-[#e3efe7] pharma-card-shadow benefit-card-hover flex flex-col justify-between gap-5"
                  >
                    {/* Subtle Google-colored accent bar sweeping across top on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#4285F4] via-[#34A853] to-[#FBBC05] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                    />

                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#eef5f0]">
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 transition-transform duration-200 group-hover:scale-110 ${
                                i < review.rating
                                  ? 'text-[#e0821e] fill-[#e0821e]'
                                  : 'text-[#dceae0]'
                              }`}
                            />
                          ))}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs text-[#6b7c72]">{review.date}</span>
                          <span
                            className="w-7 h-7 rounded-full bg-[#f8fbf9] border border-[#e3efe7] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-xs"
                            title="Google Verified Review"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              className="w-4 h-4"
                              aria-label="Google Review"
                            >
                              <path
                                fill="#4285F4"
                                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                              />
                              <path
                                fill="#34A853"
                                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                              />
                              <path
                                fill="#FBBC05"
                                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                              />
                              <path
                                fill="#EA4335"
                                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                              />
                            </svg>
                          </span>
                        </div>
                      </div>

                      <p
                        dir={isUrdu ? 'rtl' : 'ltr'}
                        className={`text-sm text-[#33443a] leading-relaxed ${
                          isUrdu ? 'font-urdu text-right text-[15px]' : ''
                        }`}
                      >
                        {review.text}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#eef5f0] flex items-center justify-between gap-3 group-hover:border-[#cce6d4] transition-colors">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-[#0f4c2f] group-hover:bg-[#1e7a48] text-white font-display font-bold flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105 ring-2 ring-transparent group-hover:ring-[#a9d9b4]">
                          {review.name.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-sm font-bold text-[#0f4c2f] group-hover:text-[#1e7a48] transition-colors truncate">
                            {review.name}
                          </h4>
                          <p className="text-xs text-[#4b5c52] truncate">
                            {review.relation} · {review.city}
                          </p>
                        </div>
                      </div>
                      <span
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1e7a48] bg-[#eef7f0] px-2.5 py-1 rounded-full shrink-0 transition-transform duration-200 group-hover:scale-105"
                        title="Verified Customer"
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Verified</span>
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Order & Contact Section */}
        <OrderContactSection productImage={productImage} />

        {/* 6. FAQs Accordion Section (All 5 exact Q&As) */}
        <section id="faq" className="py-16 lg:py-20 bg-white border-t border-[#e3efe7] scroll-mt-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-3 text-sm font-semibold text-[#0f4c2f]">
                <span className="w-7 h-[1.5px] bg-[#1e7a48]" aria-hidden="true" />
                <span>Sawaal aur Jawab (FAQs)</span>
                <span className="w-7 h-[1.5px] bg-[#1e7a48]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0f4c2f]">
                Aam Tor Par Poochhe Janay Waley Sawaalat
              </h2>
              <p className="text-sm text-[#4b5c52]">
                TUNE-UP+ Ke Baaray Mein Kuch Zaroori Maloomat Jo Pakistanis Poochte Hain
              </p>
            </div>

            <div className="divide-y divide-[#e3efe7] border border-[#e3efe7] rounded-2xl bg-[#fbfefd] overflow-hidden">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#f2f9f4] transition-colors cursor-pointer"
                    >
                      <span className="font-display text-base font-bold text-[#0f4c2f]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#1e7a48] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-[#4b5c52] leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Reference-Matched Green Wave Footer Banner + Lower Strip */}
      <PharmaFooter onNavigate={scrollTo} />

      {/* Interactive Working Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      {/* Interactive Zero-Lag 3D Medicine Bottle Inspector */}
      <Medicine3DInspector
        views={inspectorViews}
        initialIndex={inspectorIndex}
        isOpen={inspectorOpen}
        onClose={() => setInspectorOpen(false)}
        onAddToCart={() => handleAddToCart(PRODUCT_PACKAGES[0])}
      />

      {/* Responsive Floating WhatsApp Action with gentle 5s bounce */}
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

      {/* Back to Top Button */}
      {backToTopVisible && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-30 w-10 h-10 rounded-full bg-white border border-[#cde0d3] text-[#0f4c2f] hover:bg-[#0f4c2f] hover:text-white shadow-md flex items-center justify-center cta-hover cursor-pointer animate-fade-up"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

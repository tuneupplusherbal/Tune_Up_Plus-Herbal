import React, { useState, useRef, useEffect } from 'react';
import { Search, ShoppingBag, Menu, X, ChevronRight, MessageSquare } from 'lucide-react';
import { INGREDIENTS, BENEFITS, PRODUCT_PACKAGES, FAQS, CONTACT_DETAILS } from '../data';
import { ProductPackage } from '../types';

export interface NavItem {
  id: string;
  label: string;
  isPage?: boolean;
}

interface PharmaHeaderProps {
  activeId: string;
  cartCount: number;
  onNavigate: (id: string, isPage?: boolean) => void;
  onOpenCart: () => void;
  onAddToCart: (pkg: ProductPackage) => void;
  onInspectProduct: () => void;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'product', label: 'Products' },
  { id: 'benefits', label: 'Benefits' },
  { id: 'quality', label: 'Quality' },
  { id: 'testimonials', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
];

export default function PharmaHeader({
  activeId,
  cartCount,
  onNavigate,
  onOpenCart,
  onAddToCart,
  onInspectProduct,
}: PharmaHeaderProps) {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const q = query.trim().toLowerCase();

  const matchedPackages = q
    ? PRODUCT_PACKAGES.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.volume.toLowerCase().includes(q) ||
          p.duration.toLowerCase().includes(q)
      )
    : [];

  const matchedIngredients = q
    ? INGREDIENTS.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.urduName.toLowerCase().includes(q) ||
          i.scientificName.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q)
      )
    : [];

  const matchedBenefits = q
    ? BENEFITS.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.subtitle.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q)
      )
    : [];

  const matchedFaqs = q
    ? FAQS.filter(
        (f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)
      )
    : [];

  const totalMatches =
    matchedPackages.length +
    matchedIngredients.length +
    matchedBenefits.length +
    matchedFaqs.length;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#e3efe7] shadow-[0_4px_20px_-14px_rgba(15,76,47,0.18)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-[68px] sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        {/* Zone 1: Brand wordmark with crisp botanical emblem */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f4c2f] rounded-lg"
          aria-label={CONTACT_DETAILS.brandName}
        >
          <img
            src="/assets/tuneup-tree-icon.png"
            alt="TUNE-UP+ Herbs of Foods logo"
            width={40}
            height={40}
            decoding="async"
            className="w-10 h-10 object-contain shrink-0"
          />
          <span className="flex flex-col items-start leading-none">
            <span className="font-display text-xl font-bold tracking-tight text-[#0f4c2f] whitespace-nowrap shrink-0">
              TUNE-UP<span className="text-[#d49412]">+</span>
            </span>
            <span className="text-[9px] font-semibold tracking-[0.14em] text-[#d49412] whitespace-nowrap mt-0.5">
              HERBS O FOODS
            </span>
          </span>
        </button>

        {/* Zone 2: Concise single-line navigation links with reference bottom underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id, item.isPage)}
                className={`relative py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#0f4c2f]'
                    : 'text-[#33443a] hover:text-[#0f4c2f]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#0f4c2f]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search input + Responsive WhatsApp + Cart Drawer trigger */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div ref={searchContainerRef} className="relative hidden md:block">
            <div className="relative flex items-center">
              <Search
                className="w-4 h-4 text-[#6b7c72] absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="Search"
                aria-label="Search medicines, herbs, benefits, and FAQs"
                className="w-36 lg:w-40 xl:w-52 bg-[#f5f9f6] border border-[#dceae0] focus:border-[#0f4c2f] focus:bg-white rounded-full pl-9 pr-4 py-2 text-sm text-[#111b15] placeholder-[#6b7c72] outline-none transition-all"
              />
            </div>

            {searchOpen && q.length > 0 && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-[#dfece3] shadow-xl overflow-hidden z-50 max-h-96 overflow-y-auto">
                {totalMatches === 0 ? (
                  <div className="p-4 text-center text-sm text-[#4b5c52]">
                    No results found for "{query}"
                  </div>
                ) : (
                  <div className="divide-y divide-[#eef5f0]">
                    {matchedPackages.map((pkg) => (
                      <div
                        key={pkg.id}
                        className="p-3.5 flex items-center justify-between gap-2 hover:bg-[#f5fbf7]"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            setQuery('');
                            onNavigate('product');
                          }}
                          className="text-left min-w-0 cursor-pointer"
                        >
                          <p className="text-xs font-semibold text-[#0f4c2f] truncate">
                            {pkg.name}
                          </p>
                          <p className="text-[11px] text-[#4b5c52] tabular-nums">
                            {pkg.volume} · Rs. {pkg.price.toLocaleString()}
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onAddToCart(pkg);
                            setSearchOpen(false);
                            setQuery('');
                          }}
                          className="text-xs font-semibold text-white bg-[#0f4c2f] hover:bg-[#1e7a48] px-3 py-1.5 rounded-full shrink-0 cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    ))}
                    {matchedIngredients.map((ing) => (
                      <button
                        key={ing.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          setQuery('');
                          onNavigate('product');
                        }}
                        className="w-full p-3.5 text-left hover:bg-[#f5fbf7] flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#0f4c2f] truncate">
                            {ing.name}
                          </p>
                          <p className="text-[11px] text-[#4b5c52] truncate">
                            {ing.scientificName} · Herb
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#6b7c72] shrink-0" />
                      </button>
                    ))}
                    {matchedBenefits.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          setQuery('');
                          onNavigate('benefits');
                        }}
                        className="w-full p-3.5 text-left hover:bg-[#f5fbf7] flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#0f4c2f] truncate">
                            {b.title}
                          </p>
                          <p className="text-[11px] text-[#4b5c52] truncate">
                            Health Benefit
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#6b7c72] shrink-0" />
                      </button>
                    ))}
                    {matchedFaqs.map((f, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          setQuery('');
                          onNavigate('faq');
                        }}
                        className="w-full p-3.5 text-left hover:bg-[#f5fbf7] flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#0f4c2f] truncate">
                            {f.q}
                          </p>
                          <p className="text-[11px] text-[#4b5c52]">FAQ</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#6b7c72] shrink-0" />
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setQuery('');
                        onInspectProduct();
                      }}
                      className="w-full p-3 text-center text-xs font-semibold text-[#e0821e] hover:bg-[#fdf6ec] cursor-pointer"
                    >
                      Inspect TUNE-UP+ in 3D View
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <a
            href={`https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=Assalam-o-Alaikum!%20Mujhe%20Tune-Up%2B%20ke%20bare%20mein%20rehnemai%20chahiye.`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#e6f4ea] hover:bg-[#1e7a48] text-[#1e7a48] hover:text-white border border-[#cde0d3] inline-flex items-center justify-center shrink-0 transition-colors cta-hover"
          >
            <MessageSquare className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart (${cartCount} items)`}
            className="relative h-9 sm:h-10 px-3 sm:px-4 rounded-full bg-[#0f4c2f] hover:bg-[#1e7a48] text-white text-sm font-semibold inline-flex items-center gap-1.5 sm:gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer cta-hover"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="min-w-[20px] h-5 px-1 rounded-full bg-[#e0821e] text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden w-10 h-10 rounded-full border border-[#dceae0] bg-[#f5f9f6] text-[#0f4c2f] flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#e3efe7] bg-white px-4 py-4 space-y-3 shadow-lg">
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-[#6b7c72] absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, herbs, benefits..."
              className="w-full bg-[#f5f9f6] border border-[#dceae0] rounded-full pl-9 pr-4 py-2.5 text-sm text-[#111b15] outline-none"
            />
          </div>
          {q.length > 0 && matchedPackages.length > 0 && (
            <div className="space-y-1.5 border-b border-[#eef5f0] pb-2">
              {matchedPackages.map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => {
                    onAddToCart(pkg);
                    setQuery('');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex justify-between items-center p-2.5 rounded-xl bg-[#f5fbf7] text-left text-xs font-semibold text-[#0f4c2f]"
                >
                  <span>{pkg.name}</span>
                  <span className="tabular-nums">Rs. {pkg.price.toLocaleString()}</span>
                </button>
              ))}
            </div>
          )}
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id, item.isPage);
                  setMobileMenuOpen(false);
                }}
                className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold text-left transition-colors ${
                  activeId === item.id
                    ? 'bg-[#e6f4ea] text-[#0f4c2f]'
                    : 'text-[#33443a] hover:bg-[#f5fbf7]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

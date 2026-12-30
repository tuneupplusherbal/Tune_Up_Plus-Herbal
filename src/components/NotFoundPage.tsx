import React from 'react';
import { Home, ShoppingBag, MessageSquare, ShieldCheck } from 'lucide-react';
import { CONTACT_DETAILS } from '../data';

interface NotFoundPageProps {
  onBackToHome: () => void;
  onGoToProductPage: () => void;
}

export default function NotFoundPage({
  onBackToHome,
  onGoToProductPage,
}: NotFoundPageProps) {
  const whatsappUrl = `https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=Assalam-o-Alaikum!%20Mujhe%20Tune-Up%2B%20ke%20bare%20mein%20rehnemai%20chahiye.`;

  return (
    <div className="min-h-screen pharma-canvas text-[#111b15] flex flex-col justify-between">
      <header className="bg-white border-b border-[#e3efe7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
          <button
            type="button"
            onClick={onBackToHome}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <img
              src="/assets/tuneup-tree-icon.png"
              alt="TUNE-UP+ Herbs of Foods logo"
              width={36}
              height={36}
              decoding="async"
              className="w-9 h-9 object-contain shrink-0"
            />
            <span className="flex flex-col items-start leading-none">
              <span className="font-display text-xl font-bold text-[#0f4c2f]">
                TUNE-UP<span className="text-[#d49412]">+</span>
              </span>
              <span className="text-[8.5px] font-semibold tracking-[0.14em] text-[#d49412] mt-0.5">
                HERBS O FOODS
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={onGoToProductPage}
            className="bg-[#0f4c2f] hover:bg-[#1e7a48] text-white px-5 py-2.5 rounded-full text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Product Page</span>
          </button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl w-full text-center space-y-6 bg-white p-8 sm:p-12 rounded-3xl border border-[#e3efe7] pharma-card-shadow">
          <p className="text-xs font-semibold text-[#e0821e]">
            Error 404 — Page Not Found
          </p>

          <h1 className="font-display text-7xl sm:text-8xl font-bold text-[#0f4c2f] tracking-tight tabular-nums">
            404
          </h1>

          <p className="text-sm font-semibold text-[#1e7a48]">
            Aap Ka Matlooba Page Nahi Mila
          </p>

          <div className="space-y-2 max-w-md mx-auto">
            <h2 className="text-lg sm:text-xl font-bold text-[#0f4c2f]">
              Maazrat! Yeh page maujood nahi hai ya remove ho chuka hai.
            </h2>
            <p className="text-sm text-[#4b5c52] leading-relaxed">
              Looks like you followed a broken link or typed an incorrect URL. Aap hamarey home page par ja sakte hain ya hamaray herbal product ki tafseelat dekh sakte hain.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={onBackToHome}
              className="w-full sm:w-auto bg-[#0f4c2f] hover:bg-[#1e7a48] text-white px-6 py-3 rounded-full font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>Home Page Par Wapas Jayein</span>
            </button>
            <button
              type="button"
              onClick={onGoToProductPage}
              className="w-full sm:w-auto bg-[#e0821e] hover:bg-[#c97217] text-white px-6 py-3 rounded-full font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Tune-Up+ Product Page</span>
            </button>
          </div>

          <div className="pt-5 border-t border-[#eef5f0] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#4b5c52]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#0f4c2f]">
              <ShieldCheck className="w-4 h-4 text-[#1e7a48]" />
              100% Herbal &amp; PCSIR Certified Product
            </span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#1e7a48] hover:text-[#0f4c2f]"
            >
              <MessageSquare className="w-4 h-4" />
              Need help? Chat on WhatsApp
            </a>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-[#e3efe7] py-5 px-4 text-center text-xs text-[#4b5c52]">
        © {new Date().getFullYear()} Tune-Up+ ({CONTACT_DETAILS.tagline}). All rights reserved.
      </footer>
    </div>
  );
}

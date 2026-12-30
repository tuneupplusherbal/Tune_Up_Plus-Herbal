import React, { useState } from 'react';
import { Mail, Phone, MessageSquare, Globe, CheckCircle } from 'lucide-react';
import { CONTACT_DETAILS } from '../data';

interface PharmaFooterProps {
  onNavigate: (id: string) => void;
}

export default function PharmaFooter({ onNavigate }: PharmaFooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSending(true);
    try {
      await fetch(CONTACT_DETAILS.formSubmitAjaxEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email,
          _replyto: email,
          _subject: `Tune-Up+ Newsletter Subscription (${email})`,
          Message: 'Customer subscribed for Tune-Up+ updates via footer form.',
        }),
      });
    } catch {
      // Allow graceful confirmation state
    }
    setSending(false);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="mt-16 bg-white">
      {/* Dark Forest Green Curved Wave Banner (exact match to reference footer) */}
      <div className="relative bg-[#0f4c2f] text-white overflow-hidden">
        {/* Soft top curved wave edge */}
        <svg
          viewBox="0 0 1440 48"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="w-full h-7 sm:h-10 block -mt-px text-[#eef7f1]"
        >
          <path
            d="M0 0H1440V20C1200 50 940 50 720 26C480 2 240 2 0 28V0Z"
            fill="currentColor"
          />
        </svg>

        {/* Subtle botanical leaf ornament right side */}
        <svg
          viewBox="0 0 240 160"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 w-48 h-32 opacity-20"
        >
          <path
            d="M170 160C170 100 205 55 240 40C240 95 210 140 170 160Z"
            fill="#6fb96d"
          />
          <path
            d="M120 160C125 118 152 88 188 78C185 122 158 148 120 160Z"
            fill="#a9d9b4"
          />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="hidden sm:flex w-12 h-12 rounded-xl border border-white/25 items-center justify-center shrink-0">
              <Mail className="w-6 h-6 text-[#a9d9b4]" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white leading-tight">
                Stay Updated
              </h3>
              <p className="text-sm text-emerald-100/85 mt-0.5">
                Tune-Up+ · {CONTACT_DETAILS.tagline} — PCSIR Lab Tested · {CONTACT_DETAILS.phoneDisplay}
              </p>
            </div>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-5 py-2.5 text-sm font-medium text-white">
              <CheckCircle className="w-4 h-4 text-[#a9d9b4]" />
              <span>Shukriya! Aap update list mein shamil ho gaye hain.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="w-full max-w-md bg-white rounded-full p-1.5 flex items-center shadow-lg"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email Address"
                aria-label="Your Email Address"
                className="flex-1 min-w-0 bg-transparent px-4 py-2 text-sm text-[#111b15] placeholder-[#6b7c72] outline-none"
              />
              <button
                type="submit"
                disabled={sending}
                className="bg-[#e0821e] hover:bg-[#c97217] text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                {sending ? 'Sending...' : 'Subscribe'}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* White Lower Footer Strip (exact match to reference footer) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 border-b border-[#e8f1eb]">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <img
              src="/assets/tuneup-tree-icon.png"
              alt="TUNE-UP+ Herbs of Foods logo"
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="w-9 h-9 object-contain shrink-0"
            />
            <span className="flex flex-col items-start leading-none">
              <span className="font-display text-lg font-bold text-[#0f4c2f] whitespace-nowrap">
                TUNE-UP<span className="text-[#d49412]">+</span>
              </span>
              <span className="text-[8.5px] font-semibold tracking-[0.14em] text-[#d49412] whitespace-nowrap mt-0.5">
                HERBS O FOODS
              </span>
            </span>
          </button>

          {/* Center Nav Mirror */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-[#33443a]">
            <button onClick={() => onNavigate('home')} className="hover:text-[#0f4c2f] cursor-pointer">
              Home
            </button>
            <button onClick={() => onNavigate('product')} className="hover:text-[#0f4c2f] cursor-pointer">
              Products
            </button>
            <button onClick={() => onNavigate('benefits')} className="hover:text-[#0f4c2f] cursor-pointer">
              Benefits
            </button>
            <button onClick={() => onNavigate('quality')} className="hover:text-[#0f4c2f] cursor-pointer">
              Quality
            </button>
            <button onClick={() => onNavigate('testimonials')} className="hover:text-[#0f4c2f] cursor-pointer">
              Reviews
            </button>
            <button onClick={() => onNavigate('contact')} className="hover:text-[#0f4c2f] cursor-pointer">
              Contact
            </button>
          </div>

          {/* Right Contact Icon Buttons */}
          <div className="flex items-center gap-2.5">
            <a
              href={CONTACT_DETAILS.phoneHref}
              aria-label="Call +92 304 2351501"
              className="w-9 h-9 rounded-full bg-[#12261c] hover:bg-[#0f4c2f] text-white flex items-center justify-center transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href={`https://wa.me/${CONTACT_DETAILS.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-9 h-9 rounded-full bg-[#12261c] hover:bg-[#1e7a48] text-white flex items-center justify-center transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${CONTACT_DETAILS.email}`}
              aria-label="Email tune.up.plus.herbal@gmail.com"
              className="w-9 h-9 rounded-full bg-[#12261c] hover:bg-[#e0821e] text-white flex items-center justify-center transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_DETAILS.websiteHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Website www.tuneupplus.com"
              className="w-9 h-9 rounded-full bg-[#12261c] hover:bg-[#0f4c2f] text-white flex items-center justify-center transition-colors"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Exact Copyright Bar */}
      <div className="py-5 px-4 text-center text-xs text-[#4b5c52] bg-[#f7fbf8] space-y-1">
        <p>
          Copyright © {new Date().getFullYear()} TUNE-UP+ Pakistan. All Rights Reserved. Co-operating matching "Herbs of Foods" trademark bounds.
        </p>
        <p>
          <a href={CONTACT_DETAILS.phoneHref} className="hover:text-[#0f4c2f] font-semibold">
            {CONTACT_DETAILS.phoneDisplay}
          </a>{' '}
          ·{' '}
          <a href={`mailto:${CONTACT_DETAILS.email}`} className="hover:text-[#0f4c2f]">
            {CONTACT_DETAILS.email}
          </a>{' '}
          ·{' '}
          <a
            href={CONTACT_DETAILS.websiteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0f4c2f]"
          >
            {CONTACT_DETAILS.website}
          </a>
        </p>
      </div>
    </footer>
  );
}

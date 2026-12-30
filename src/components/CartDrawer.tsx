import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  CheckCircle,
  MessageSquare,
  ArrowRight,
  Truck,
} from 'lucide-react';
import { CartItem } from '../types';
import { CONTACT_DETAILS } from '../data';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (packageId: string, delta: number) => void;
  onRemoveItem: (packageId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'done'>('cart');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [nearby, setNearby] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.pkg.price * item.quantity, 0);
  const totalSaved = items.reduce(
    (sum, item) => sum + item.pkg.savedAmount * item.quantity,
    0
  );
  const totalBottles = items.reduce((sum, item) => {
    const perPack = item.pkg.id === 'starter' ? 1 : item.pkg.id === 'couple' ? 2 : 4;
    return sum + perPack * item.quantity;
  }, 0);
  const totalCapsules = items.reduce(
    (sum, item) => sum + item.pkg.capsuleCount * item.quantity,
    0
  );

  const buildSummaryText = () =>
    items
      .map(
        (i) =>
          `${i.pkg.name} (${i.pkg.volume}) x ${i.quantity} = Rs. ${(
            i.pkg.price * i.quantity
          ).toLocaleString()}`
      )
      .join(' | ');

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !city.trim() || !address.trim()) {
      return;
    }

    setSubmitting(true);

    // Track Meta Pixel Purchase & Lead events
    if (typeof window !== 'undefined' && (window as any).fbq) {
      const urlParams = new URLSearchParams(window.location.search);
      const testCode = urlParams.get('test_event_code');
      const pixelOptions = testCode ? { test_event_code: testCode } : {};

      (window as any).fbq(
        'track',
        'Purchase',
        {
          value: subtotal,
          currency: 'PKR',
          content_name: 'Tune-Up+ Organic Herbal Capsules',
          content_type: 'product',
          num_items: totalBottles,
        },
        pixelOptions
      );
      (window as any).fbq(
        'track',
        'Lead',
        {
          content_name: 'Tune-Up+ Cart Order Lead',
          value: subtotal,
          currency: 'PKR',
        },
        pixelOptions
      );
    }

    try {
      await fetch(CONTACT_DETAILS.formSubmitAjaxEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          Name: name,
          Phone: phone,
          City: city,
          Address: address,
          'Nearby Landmark': nearby || 'N/A',
          email: email || 'N/A',
          _replyto: email || undefined,
          'Order Items': buildSummaryText(),
          'Total Bottles': totalBottles,
          'Total Capsules': totalCapsules,
          'Total Price': `Rs. ${subtotal.toLocaleString()}`,
          _subject: `New Cart Order from Tune-Up+ - Rs. ${subtotal.toLocaleString()} (${name})`,
          _template: 'box',
        }),
      });
    } catch {
      // Fallback to WhatsApp order summary cleanly
    }

    setSubmitting(false);
    setStep('done');
  };

  const whatsappMessage = `Assalam-o-Alaikum! Mene website par Tune-Up+ Order place kiya hai:\n\nNaam: ${name}\nPhone: ${phone}\nCity: ${city}\nEmail: ${email || 'N/A'}\nAddress: ${address}${nearby ? `\nNear By: ${nearby}` : ''}\nItems: ${buildSummaryText()}\nTotal Price: Rs. ${subtotal.toLocaleString()}`;
  const waUrl = `https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const handleClose = () => {
    if (step === 'done') {
      onClearCart();
      setStep('cart');
      setName('');
      setPhone('');
      setCity('');
      setAddress('');
      setNearby('');
      setEmail('');
    }
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      onClick={handleClose}
      className="fixed inset-0 z-50 bg-[#0b2417]/55 backdrop-blur-[2px] flex justify-end animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-[#dfece3]"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#dfece3] flex items-center justify-between bg-[#f7fbf8]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#0f4c2f]" />
            <h2 className="text-lg font-bold text-[#0f4c2f]">
              {step === 'cart'
                ? 'Your Order Cart'
                : step === 'checkout'
                ? 'Cash on Delivery Checkout'
                : 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Cart"
            className="w-9 h-9 rounded-full bg-white border border-[#dfece3] text-[#0f4c2f] hover:bg-[#0f4c2f] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'done' ? (
            <div className="py-10 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#e6f4ea] text-[#0f4c2f] flex items-center justify-center mx-auto">
                <CheckCircle className="w-9 h-9" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-[#0f4c2f]">
                  Aapka Order Confirmed!
                </h3>
                <p className="text-sm text-[#4b5c52] leading-relaxed">
                  Shukriya <strong className="text-[#0f4c2f]">{name}</strong>! Hamari team jald hi aapko confirmation call karegi.
                </p>
              </div>

              <div className="bg-[#f5fbf7] border border-[#dfece3] rounded-2xl p-4 text-left text-sm space-y-2">
                <p className="text-[#4b5c52]">
                  <strong className="text-[#0f4c2f]">City:</strong> {city}
                </p>
                <p className="text-[#4b5c52]">
                  <strong className="text-[#0f4c2f]">Address:</strong> {address}
                </p>
                {nearby && (
                  <p className="text-[#4b5c52]">
                    <strong className="text-[#0f4c2f]">Near By:</strong> {nearby}
                  </p>
                )}
                <p className="text-[#4b5c52]">
                  <strong className="text-[#0f4c2f]">Total Bottles:</strong> {totalBottles} ({totalCapsules} Capsules)
                </p>
                <p className="text-[#4b5c52] pt-2 border-t border-[#dfece3] flex justify-between font-bold">
                  <span className="text-[#0f4c2f]">Total Payable (COD)</span>
                  <span className="text-[#e0821e] tabular-nums">
                    Rs. {subtotal.toLocaleString()}
                  </span>
                </p>
              </div>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#1e7a48] hover:bg-[#0f4c2f] text-white font-semibold py-3.5 px-5 rounded-full inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send Confirmation on WhatsApp</span>
              </a>
            </div>
          ) : step === 'checkout' ? (
            <form id="cart-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div className="bg-[#f5fbf7] border border-[#dfece3] rounded-2xl p-3.5 text-xs text-[#4b5c52] flex items-center justify-between">
                <span>
                  {totalBottles} Bottle(s) · {totalCapsules} Capsules
                </span>
                <span className="font-bold text-[#0f4c2f] tabular-nums">
                  Rs. {subtotal.toLocaleString()}
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0f4c2f] mb-1">
                  Full Name (Naam) *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Apka poora naam"
                  className="w-full border border-[#d6e6dc] rounded-xl px-3.5 py-2.5 text-sm text-[#111b15] focus:outline-none focus:border-[#0f4c2f]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0f4c2f] mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0300 1234567"
                  className="w-full border border-[#d6e6dc] rounded-xl px-3.5 py-2.5 text-sm text-[#111b15] focus:outline-none focus:border-[#0f4c2f]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0f4c2f] mb-1">
                  City (Shehar) *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Apka shehar (e.g. Lahore, Karachi, Islamabad)"
                  className="w-full border border-[#d6e6dc] rounded-xl px-3.5 py-2.5 text-sm text-[#111b15] focus:outline-none focus:border-[#0f4c2f]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0f4c2f] mb-1">
                  Address (Ghar Ka Pata) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ghar/Dukaan ka number, street, mohalla"
                  className="w-full border border-[#d6e6dc] rounded-xl px-3.5 py-2.5 text-sm text-[#111b15] focus:outline-none focus:border-[#0f4c2f] resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0f4c2f] mb-1">
                  Near By (Qareebi Mashhoor Jaga)
                </label>
                <input
                  type="text"
                  value={nearby}
                  onChange={(e) => setNearby(e.target.value)}
                  placeholder="Ghar/dukaan ke qareeb mashhoor masjid, hospital ya chowk"
                  className="w-full border border-[#d6e6dc] rounded-xl px-3.5 py-2.5 text-sm text-[#111b15] focus:outline-none focus:border-[#0f4c2f]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0f4c2f] mb-1">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full border border-[#d6e6dc] rounded-xl px-3.5 py-2.5 text-sm text-[#111b15] focus:outline-none focus:border-[#0f4c2f]"
                />
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#f2f9f4] text-[#0f4c2f] flex items-center justify-center mx-auto">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-bold text-[#0f4c2f]">Your cart is empty</p>
                <p className="text-sm text-[#4b5c52]">
                  Select a TUNE-UP+ package to add it for Free Cash on Delivery.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 bg-[#0f4c2f] text-white text-sm font-semibold px-5 py-2.5 rounded-full cursor-pointer"
              >
                Browse Packages
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.pkg.id}
                  className="flex gap-3.5 p-3.5 rounded-2xl border border-[#e3efe7] bg-[#fbfefd]"
                >
                  <div className="w-20 h-20 rounded-xl bg-white border border-[#e3efe7] overflow-hidden shrink-0 flex items-center justify-center p-1">
                    {item.pkg.image && (
                      <img
                        src={item.pkg.image}
                        alt={item.pkg.name}
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="text-sm font-bold text-[#0f4c2f] truncate">
                          {item.pkg.name}
                        </h4>
                        <p className="text-xs text-[#4b5c52] mt-0.5">
                          {item.pkg.volume} · {item.pkg.duration}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.pkg.id)}
                        aria-label={`Remove ${item.pkg.name}`}
                        className="text-[#6b7c72] hover:text-red-600 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#d6e6dc] rounded-full bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.pkg.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#0f4c2f] hover:bg-[#e6f4ea] rounded-full cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.pkg.id, 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#0f4c2f] hover:bg-[#e6f4ea] rounded-full cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-[#0f4c2f] tabular-nums">
                          Rs. {(item.pkg.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && step !== 'done' && (
          <div className="px-6 py-4 border-t border-[#dfece3] bg-[#f7fbf8] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#4b5c52]">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#1e7a48]" />
                  Delivery Across Pakistan
                </span>
                <span className="font-semibold text-[#1e7a48]">FREE (COD)</span>
              </div>
              <div className="flex justify-between text-[#4b5c52]">
                <span>Total Savings</span>
                <span className="font-semibold text-[#e0821e] tabular-nums">
                  Rs. {totalSaved.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#0f4c2f] pt-2 border-t border-[#dfece3]">
                <span>Total Payable</span>
                <span className="tabular-nums">Rs. {subtotal.toLocaleString()}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full bg-[#0f4c2f] hover:bg-[#1e7a48] text-white font-semibold py-3.5 px-5 rounded-full inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Proceed to Order (COD)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="px-4 py-3 rounded-full border border-[#d6e6dc] bg-white text-sm font-semibold text-[#0f4c2f] hover:bg-[#e6f4ea] cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="cart-checkout-form"
                  disabled={submitting}
                  className="flex-1 bg-[#e0821e] hover:bg-[#c97217] text-white font-semibold py-3 px-5 rounded-full transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submitting ? 'Confirming...' : 'Confirm Order (COD)'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

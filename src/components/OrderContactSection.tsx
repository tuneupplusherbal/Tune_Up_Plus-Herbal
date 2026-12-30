import React, { useState } from 'react';
import {
  Mail,
  Globe,
  MessageSquare,
  ShoppingCart,
  CheckCircle,
  Phone,
  Truck,
  ShieldCheck,
  Leaf,
} from 'lucide-react';
import { CONTACT_DETAILS } from '../data';

interface OrderContactSectionProps {
  productImage: string;
}

export default function OrderContactSection({ productImage }: OrderContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [nearby, setNearby] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const unitPrice = 6900;
  const totalPrice = quantity * unitPrice;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !city.trim() || !address.trim()) {
      return;
    }

    setIsSubmitting(true);

    // Track Meta Pixel Purchase / Lead Event
    if (typeof window !== 'undefined' && (window as any).fbq) {
      const urlParams = new URLSearchParams(window.location.search);
      const testCode = urlParams.get('test_event_code');
      const pixelOptions = testCode ? { test_event_code: testCode } : {};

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
          email: email || 'N/A',
          _replyto: email || undefined,
          Address: address,
          'Nearby Landmark': nearby || 'N/A',
          Quantity: `${quantity} Pack(s)`,
          'Total Price': `Rs. ${totalPrice.toLocaleString()}`,
          _subject: `New Order from Tune-Up+ - Rs. ${totalPrice.toLocaleString()} (${name})`,
          _template: 'box',
        }),
      });
    } catch {
      // Fallback confirmation & WhatsApp summary below
    }

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const whatsappMessage = `Assalam-o-Alaikum! Mene website par Tune-Up+ Order place kiya hai:\n\nNaam: ${name}\nPhone: ${phone}\nCity: ${city}\nEmail: ${email || 'N/A'}\nAddress: ${address}${nearby ? `\nNear By: ${nearby}` : ''}\nQuantity: ${quantity} Pack(s)\nTotal Price: Rs. ${totalPrice.toLocaleString()}`;
  const waConfirmUrl = `https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section
      id="contact"
      className="py-16 lg:py-20 bg-gradient-to-b from-white via-[#f4fbf6] to-[#edf7f1] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-3 text-sm font-semibold text-[#0f4c2f]">
            <span className="w-7 h-[1.5px] bg-[#1e7a48]" aria-hidden="true" />
            <span>Cash On Delivery In Pakistan</span>
            <span className="w-7 h-[1.5px] bg-[#1e7a48]" aria-hidden="true" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0f4c2f]">
            Order Karein &amp; Rabta Karein
          </h2>
          <p className="text-sm sm:text-base text-[#4b5c52]">
            Karachi, Lahore, Pindi, Faisalabad ya kisi bhi gaon me — parcel milne par hi cash ada karein!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Clean White Order Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#e3efe7] pharma-card-shadow">
            <div className="mb-6">
              <h3 className="font-display text-2xl font-bold text-[#0f4c2f]">
                Order Karein
              </h3>
              <p className="text-sm text-[#4b5c52] mt-1">
                Apni sehat ka pehla qadam rakhein
              </p>
            </div>

            {isSubmitted ? (
              <div className="py-8 text-center space-y-5 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-[#e6f4ea] text-[#0f4c2f] flex items-center justify-center mx-auto">
                  <CheckCircle className="w-9 h-9" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-display text-xl font-bold text-[#0f4c2f]">
                    Aapka Order Confirmed!
                  </h4>
                  <p className="text-sm text-[#4b5c52]">
                    Shukriya <strong className="text-[#0f4c2f]">{name}</strong>! Aapka order receive ho chuka hai.
                  </p>
                </div>

                <div className="bg-[#f5fbf7] border border-[#dfece3] rounded-2xl p-4 text-left text-sm space-y-1.5 max-w-md mx-auto">
                  <p className="text-[#4b5c52]">
                    <strong className="text-[#0f4c2f]">Quantity:</strong> {quantity} Pack(s)
                  </p>
                  <p className="text-[#4b5c52]">
                    <strong className="text-[#0f4c2f]">Total Bill:</strong>{' '}
                    <span className="text-[#e0821e] font-bold tabular-nums">
                      Rs. {totalPrice.toLocaleString()}
                    </span>
                  </p>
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
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <a
                    href={waConfirmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#1e7a48] hover:bg-[#0f4c2f] text-white font-semibold px-6 py-3 rounded-full inline-flex items-center justify-center gap-2 text-sm transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Confirm on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setName('');
                      setPhone('');
                      setCity('');
                      setEmail('');
                      setAddress('');
                      setNearby('');
                      setQuantity(1);
                    }}
                    className="bg-[#f2f9f4] hover:bg-[#e3efe7] text-[#0f4c2f] font-semibold px-6 py-3 rounded-full text-sm transition-colors cursor-pointer"
                  >
                    Ek Aur Order Place Karein
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-[#0f4c2f]">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Apka naam likhein"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#f8fbf9] border border-[#d6e6dc] focus:border-[#0f4c2f] focus:bg-white rounded-xl px-4 py-2.5 text-sm text-[#111b15] outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-[#0f4c2f]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0300 1234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#f8fbf9] border border-[#d6e6dc] focus:border-[#0f4c2f] focus:bg-white rounded-xl px-4 py-2.5 text-sm text-[#111b15] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-[#0f4c2f]">
                      City (Shehar) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Apka shehar (e.g. Lahore, Karachi, Islamabad)"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-[#f8fbf9] border border-[#d6e6dc] focus:border-[#0f4c2f] focus:bg-white rounded-xl px-4 py-2.5 text-sm text-[#111b15] outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-[#0f4c2f]">
                      Near By (Qareebi Mashhoor Jaga)
                    </label>
                    <input
                      type="text"
                      placeholder="Ghar/Dukaan ke qareeb mashhoor masjid, hospital ya chowk"
                      value={nearby}
                      onChange={(e) => setNearby(e.target.value)}
                      className="w-full bg-[#f8fbf9] border border-[#d6e6dc] focus:border-[#0f4c2f] focus:bg-white rounded-xl px-4 py-2.5 text-sm text-[#111b15] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[#0f4c2f]">
                    Address (Ghar Ka Pata) *
                  </label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Ghar/Dukaan ka number, street, mohalla"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-[#f8fbf9] border border-[#d6e6dc] focus:border-[#0f4c2f] focus:bg-white rounded-xl px-4 py-2.5 text-sm text-[#111b15] outline-none transition-colors resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-[#0f4c2f]">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#f8fbf9] border border-[#d6e6dc] focus:border-[#0f4c2f] focus:bg-white rounded-xl px-4 py-2.5 text-sm text-[#111b15] outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-[#0f4c2f]">
                      Quantity *
                    </label>
                    <select
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="w-full bg-[#f8fbf9] border border-[#d6e6dc] focus:border-[#0f4c2f] focus:bg-white rounded-xl px-4 py-2.5 text-sm font-semibold text-[#0f4c2f] outline-none cursor-pointer"
                    >
                      <option value={1}>1 Pack - Rs. 6,900</option>
                      <option value={2}>2 Packs - Rs. 13,800</option>
                      <option value={3}>3 Packs - Rs. 20,700</option>
                      <option value={4}>4 Packs - Rs. 27,600</option>
                      <option value={5}>5 Packs - Rs. 34,500</option>
                    </select>
                  </div>
                </div>

                <div className="bg-[#f2f9f4] border border-[#dcece1] rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#4b5c52]">Total Price (COD)</p>
                    <p className="text-xs text-[#1e7a48] font-medium">
                      Free Delivery Across Pakistan
                    </p>
                  </div>
                  <span className="font-display text-2xl font-bold text-[#0f4c2f] tabular-nums">
                    Rs. {totalPrice.toLocaleString()}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#0f4c2f] hover:bg-[#1e7a48] text-white font-semibold py-3.5 px-6 rounded-full inline-flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-60 animate-cta-pulse-5s cta-hover"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>{isSubmitting ? 'Processing...' : 'Order Now'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Clean Support & Direct Contact Column */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-3xl p-6 sm:p-8 border border-[#e3efe7] pharma-card-shadow space-y-6">
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#e3efe7] bg-[#f5fbf7] shrink-0">
                  <img
                    src={productImage}
                    alt="Tune-Up+ Bottle"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#0f4c2f]">
                    Rabta Karein
                  </h3>
                  <p className="text-sm text-[#4b5c52]">
                    Hum aapse rabte ke liye hamesha tayyar hain
                  </p>
                </div>
              </div>

              <div className="divide-y divide-[#eef5f0]">
                <a
                  href={CONTACT_DETAILS.phoneHref}
                  className="py-3.5 flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-full bg-[#e8f5ec] text-[#0f4c2f] group-hover:bg-[#0f4c2f] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#6b7c72] font-medium">
                      Helpline &amp; Direct Call
                    </p>
                    <p className="text-base font-bold text-[#0f4c2f] tabular-nums">
                      {CONTACT_DETAILS.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=Assalam-o-Alaikum%20Tune-Up%2B%20Team%2C%20mujhe%20Tune-Up%2B%20capsules%20ke%20bare%20me%20rabta%20karna%20hai`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-full bg-[#e8f5ec] text-[#1e7a48] group-hover:bg-[#1e7a48] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#6b7c72] font-medium">
                      WhatsApp Support (24/7)
                    </p>
                    <p className="text-base font-bold text-[#0f4c2f] tabular-nums">
                      {CONTACT_DETAILS.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="py-3.5 flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-full bg-[#fdf1e2] text-[#e0821e] group-hover:bg-[#e0821e] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#6b7c72] font-medium">Official Email</p>
                    <p className="text-sm font-bold text-[#0f4c2f] break-all">
                      {CONTACT_DETAILS.email}
                    </p>
                  </div>
                </a>

                <a
                  href={CONTACT_DETAILS.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-full bg-[#e8f5ec] text-[#0f4c2f] group-hover:bg-[#0f4c2f] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#6b7c72] font-medium">
                      Official Website
                    </p>
                    <p className="text-sm font-bold text-[#0f4c2f]">
                      {CONTACT_DETAILS.website}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <a
                href={`https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=Assalam-o-Alaikum%20Tune-Up%2B%20Team%2C%20mujhe%20Tune-Up%2B%20capsules%20ke%20bare%20me%20rabta%20karna%20hai`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#1e7a48] hover:bg-[#0f4c2f] text-white font-semibold py-3.5 px-5 rounded-full inline-flex items-center justify-center gap-2 shadow-sm cta-hover"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp ({CONTACT_DETAILS.phoneDisplay})</span>
              </a>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#eef5f0] text-center text-[11px] font-semibold text-[#4b5c52]">
                <span className="flex flex-col items-center gap-1">
                  <Truck className="w-4 h-4 text-[#0f4c2f]" />
                  Free Delivery
                </span>
                <span className="flex flex-col items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-[#e0821e]" />
                  Cash on Delivery
                </span>
                <span className="flex flex-col items-center gap-1">
                  <Leaf className="w-4 h-4 text-[#1e7a48]" />
                  100% Organic
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

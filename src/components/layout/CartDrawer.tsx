import { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { WHATSAPP_NUMBER } from '../../data/catalog';
import type { WhatsAppOrder } from '../../types/store';
import { buildWhatsAppOrderMessage, buildWhatsAppUrl } from '../../utils/cart';
import { formatINR } from '../../utils/catalog';
import { BotanicalImage } from '../ui/BotanicalImage';

export function CartDrawer() {
  const {
    isCartOpen,
    setCartOpen,
    cartLines,
    cartSubtotal,
    setItemQuantity,
    clearCart,
    recordOrder,
    navigate,
    showToast,
  } = useStore();

  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<WhatsAppOrder | null>(null);
  const [formattedMessage, setFormattedMessage] = useState('');

  if (!isCartOpen) return null;

  const handleClose = () => {
    setCartOpen(false);
    if (step === 'confirmed') {
      setStep('bag');
      setConfirmedOrder(null);
    }
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !locality.trim() || !address.trim()) {
      setError('Please fill in your name, phone number, Bengaluru locality, and delivery address.');
      return;
    }
    if (cartLines.length === 0) {
      setError('Your shopping bag is currently empty.');
      return;
    }

    setError('');
    const order = recordOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      locality: locality.trim(),
      address: address.trim(),
      notes: notes.trim(),
      items: cartLines.map((l) => ({
        productId: l.productId,
        name: l.name,
        variantLabel: l.variantLabel,
        unitPrice: l.unitPrice,
        quantity: l.quantity,
      })),
      subtotal: cartSubtotal,
    });

    const msg = buildWhatsAppOrderMessage({
      orderNumber: order.orderNumber,
      customerName: order.customerName,
      phone: order.phone,
      locality: order.locality,
      address: order.address,
      notes: order.notes,
      lines: cartLines,
      subtotal: cartSubtotal,
    });

    setConfirmedOrder(order);
    setFormattedMessage(msg);
    clearCart();
    setStep('confirmed');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      showToast('Copied order summary for WhatsApp');
    } catch {
      showToast('Select and copy the message text below');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-charcoal/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag and WhatsApp checkout"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md bg-soft-white h-full flex flex-col shadow-2xl border-l border-charcoal/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-charcoal/10 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              {step === 'bag'
                ? 'Your Botanical Bag'
                : step === 'checkout'
                  ? 'WhatsApp Order Details'
                  : 'Order Ready on WhatsApp'}
            </h2>
            <p className="text-xs text-charcoal/60 mt-0.5">
              {step === 'confirmed'
                ? 'Confirmed with IDEN Bengaluru Studio'
                : 'Hand-delivered across Bengaluru'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-full bg-ivory hover:bg-warm-beige/60 flex items-center justify-center text-charcoal cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="space-y-5">
              <div className="bg-ivory rounded-2xl p-5 space-y-2 border border-forest/15">
                <div className="flex items-center gap-2 text-forest">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Order Recorded · {confirmedOrder.orderNumber}
                  </span>
                </div>
                <p className="text-sm text-charcoal/80 leading-relaxed">
                  Thank you, <strong>{confirmedOrder.customerName}</strong>. Send the pre-filled
                  WhatsApp message below to confirm delivery timing and payment with our Bengaluru
                  team.
                </p>
                <p className="text-sm font-semibold text-charcoal tabular-nums pt-1">
                  Total: {formatINR(confirmedOrder.subtotal)}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-charcoal/70">WhatsApp Order Summary</p>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:underline cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy text</span>
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-xs bg-ivory border border-charcoal/10 rounded-xl p-4 text-charcoal/85 leading-relaxed">
                  {formattedMessage}
                </pre>
              </div>

              <a
                href={buildWhatsAppUrl(WHATSAPP_NUMBER, formattedMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-forest text-soft-white text-sm font-semibold hover:bg-forest/90 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send Confirmation on WhatsApp</span>
              </a>
            </div>
          ) : cartLines.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-charcoal/30 mb-3" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold text-charcoal mb-1">
                Your bag is empty
              </h3>
              <p className="text-sm text-charcoal/65 max-w-xs mb-6">
                Explore indoor plants, ready-made balcony collections, and handcrafted planters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  navigate('/shop');
                }}
                className="px-6 py-3 rounded-full bg-forest text-soft-white text-xs font-semibold cursor-pointer hover:bg-forest/90"
              >
                Explore Collections
              </button>
            </div>
          ) : step === 'bag' ? (
            <ul className="space-y-4">
              {cartLines.map((line) => (
                <li
                  key={`${line.productId}-${line.variantId}`}
                  className="flex gap-3.5 pb-4 border-b border-charcoal/8"
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-warm-beige/30 shrink-0">
                    <BotanicalImage src={line.image} alt={line.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-charcoal leading-snug">
                        {line.name}
                      </h3>
                      <button
                        type="button"
                        aria-label={`Remove ${line.name}`}
                        onClick={() => setItemQuantity(line.productId, line.variantId, 0)}
                        className="text-charcoal/45 hover:text-terracotta transition-colors cursor-pointer p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-charcoal/60 mt-0.5">{line.variantLabel}</p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center rounded-full border border-charcoal/15 bg-ivory">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${line.name}`}
                          onClick={() =>
                            setItemQuantity(line.productId, line.variantId, line.quantity - 1)
                          }
                          className="w-7 h-7 flex items-center justify-center text-charcoal hover:text-forest cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${line.name}`}
                          onClick={() =>
                            setItemQuantity(line.productId, line.variantId, line.quantity + 1)
                          }
                          className="w-7 h-7 flex items-center justify-center text-charcoal hover:text-forest cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-charcoal tabular-nums">
                        {formatINR(line.lineTotal)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <form id="whatsapp-checkout-form" onSubmit={handleConfirmOrder} className="space-y-4" noValidate>
              {error && (
                <p role="alert" className="text-xs font-medium text-terracotta bg-terracotta/10 px-3.5 py-2.5 rounded-xl">
                  {error}
                </p>
              )}
              <div>
                <label htmlFor="wa-name" className="block text-xs font-semibold text-charcoal mb-1.5">
                  Full Name *
                </label>
                <input
                  id="wa-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
                />
              </div>
              <div>
                <label htmlFor="wa-phone" className="block text-xs font-semibold text-charcoal mb-1.5">
                  WhatsApp Phone Number *
                </label>
                <input
                  id="wa-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98450 00000"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
                />
              </div>
              <div>
                <label htmlFor="wa-locality" className="block text-xs font-semibold text-charcoal mb-1.5">
                  Bengaluru Locality *
                </label>
                <input
                  id="wa-locality"
                  type="text"
                  required
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  placeholder="e.g. Indiranagar, HSR Layout, Whitefield"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
                />
              </div>
              <div>
                <label htmlFor="wa-address" className="block text-xs font-semibold text-charcoal mb-1.5">
                  Apartment & Street Address *
                </label>
                <textarea
                  id="wa-address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Flat no., apartment name, landmark"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
                />
              </div>
              <div>
                <label htmlFor="wa-notes" className="block text-xs font-semibold text-charcoal mb-1.5">
                  Delivery Window or Care Notes (Optional)
                </label>
                <input
                  id="wa-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Prefer weekend morning delivery"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
                />
              </div>
            </form>
          )}
        </div>

        {/* Footer Actions */}
        {step !== 'confirmed' && cartLines.length > 0 && (
          <div className="px-6 py-5 border-t border-charcoal/10 bg-ivory/60 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-charcoal/70">Estimated Subtotal</span>
              <span className="text-lg font-semibold text-charcoal tabular-nums">
                {formatINR(cartSubtotal)}
              </span>
            </div>
            <p className="text-[11px] text-charcoal/60 leading-relaxed">
              Orders are confirmed personally via WhatsApp with delivery slot scheduling across
              Bengaluru.
            </p>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-terracotta text-soft-white text-sm font-semibold hover:bg-terracotta/90 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Proceed to WhatsApp Confirmation</span>
              </button>
            ) : (
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-4 py-3.5 rounded-full border border-charcoal/20 text-xs font-semibold text-charcoal cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="whatsapp-checkout-form"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-forest text-soft-white text-sm font-semibold hover:bg-forest/90 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Confirm Order via WhatsApp</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { IMAGES, WHATSAPP_NUMBER } from '../data/catalog';
import type { BalconyInquiry } from '../types/store';
import {
  getPublishedBalconyGardens,
} from '../utils/balconyGardens';
import { buildWhatsAppUrl } from '../utils/cart';
import { BotanicalImage } from '../components/ui/BotanicalImage';

export function BalconyGardensPage() {
  const { balconyGardens, navigate, submitBalconyInquiry } = useStore();
  const publishedGardens = getPublishedBalconyGardens(balconyGardens);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState('');
  const [balconySize, setBalconySize] = useState('40–70 sq. ft.');
  const [sunlightExposure, setSunlightExposure] =
    useState<BalconyInquiry['sunlightExposure']>('Morning Sun (East)');
  const [preferredCollection, setPreferredCollection] = useState(
    publishedGardens[0]?.name ?? 'Minimalist Balcony Garden'
  );
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedInquiry, setSubmittedInquiry] = useState<BalconyInquiry | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !locality.trim()) {
      setError(
        'Please enter your name, phone number, and locality to request a consultation.'
      );
      return;
    }
    setError('');
    const created = submitBalconyInquiry({
      customerName: customerName.trim(),
      phone: phone.trim(),
      locality: locality.trim(),
      balconySize,
      sunlightExposure,
      preferredCollection,
      notes: notes.trim(),
    });
    setSubmittedInquiry(created);
    setCustomerName('');
    setPhone('');
    setLocality('');
    setNotes('');
  };

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-10 pb-12 space-y-20">
      {/* Editorial Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-soft-white rounded-[28px] border border-charcoal/8 p-7 sm:p-12">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase">
            Complete Garden Design & Setup
          </p>
          <h1
            className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] font-semibold text-charcoal"
            style={{ textWrap: 'balance' }}
          >
            From Everyday Spaces to Green Retreats.
          </h1>
          <p className="text-sm sm:text-base text-charcoal/75 leading-relaxed">
            Whether you are transforming an apartment balcony, an indoor corner, a sunlit terrace,
            a vertical wall, or an outdoor garden, we curate light-matched foliage, breathable
            stoneware and terracotta planters, and complete doorstep setup for your home.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#gardens-collection"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-terracotta text-soft-white text-sm font-semibold hover:bg-terracotta/90 transition-colors"
            >
              <span>Explore Garden Styles</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#garden-consultation"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-charcoal/20 text-charcoal text-sm font-semibold hover:border-forest hover:text-forest transition-colors"
            >
              <span>Book a Consultation</span>
            </a>
          </div>
        </div>
        <div className="lg:col-span-6 aspect-[16/10] rounded-2xl overflow-hidden bg-warm-beige/30">
          <BotanicalImage
            src={IMAGES.balconyEscape}
            alt="Curated garden setup with layered palms, flowering plants, terracotta planters and warm timber seating"
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Spaces We Design For */}
      <section aria-label="Garden types we design">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {[
            { label: 'Balcony Gardens', desc: 'Compact to wide retreats' },
            { label: 'Indoor Gardens', desc: 'Calm living room corners' },
            { label: 'Terrace Gardens', desc: 'Expansive rooftop escapes' },
            { label: 'Vertical Gardens', desc: 'Lush living feature walls' },
            { label: 'Outdoor Gardens', desc: 'Patios & courtyard greenery' },
            { label: 'Custom Garden Designs', desc: 'Tailored to your space' },
          ].map((space) => (
            <a
              key={space.label}
              href="#garden-consultation"
              onClick={() => setPreferredCollection(space.label)}
              className="rounded-2xl bg-soft-white border border-charcoal/8 px-4 py-4 hover:border-forest/35 transition-colors flex flex-col justify-between"
            >
              <p className="text-sm font-semibold text-charcoal leading-snug">{space.label}</p>
              <p className="text-xs text-charcoal/60 mt-1.5">{space.desc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Curated Gardens Grid */}
      <section id="gardens-collection" aria-labelledby="gardens-heading">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase mb-2">
            Curated Garden Styles
          </p>
          <h2
            id="gardens-heading"
            className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal"
          >
            Gardens
          </h2>
          <p className="text-sm sm:text-base text-charcoal/75 mt-3 leading-relaxed">
            Every space has the potential to become a beautiful green retreat. Explore our
            thoughtfully curated garden styles, designed to bring nature into modern homes and
            everyday living.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {publishedGardens.map((garden) => (
              <article
                key={garden.id}
                className="group bg-soft-white rounded-[24px] border border-charcoal/8 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(37,35,31,0.07)]"
              >
                <a
                  href={`/gardens/${garden.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/gardens/${garden.slug}`);
                  }}
                  aria-label={`Explore ${garden.name}`}
                  className="block aspect-[4/3] overflow-hidden bg-warm-beige/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-inset"
                >
                  <BotanicalImage
                    src={garden.mainImage}
                    alt={garden.name}
                    objectPosition={garden.mainImagePosition ?? 'center center'}
                    className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${garden.mainImageClass ?? ''}`}
                  />
                </a>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-charcoal/60 mb-2">
                    <span className="font-medium text-forest">
                      {garden.maintenanceDifficulty} care
                    </span>
                  </div>

                  <h3 className="font-serif text-[28px] leading-snug font-semibold text-charcoal mb-2">
                    <a
                      href={`/gardens/${garden.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/gardens/${garden.slug}`);
                      }}
                      className="hover:text-forest transition-colors focus-visible:outline-none focus-visible:underline"
                    >
                      {garden.name}
                    </a>
                  </h3>

                  <p className="text-sm text-charcoal/75 leading-relaxed flex-1 mb-6 line-clamp-3">
                    {garden.shortDescription}
                  </p>

                  <div className="flex items-center justify-end gap-4 pt-4 border-t border-charcoal/8">
                    <button
                      type="button"
                      onClick={() => navigate(`/gardens/${garden.slug}`)}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-forest text-soft-white text-xs font-semibold hover:bg-forest/90 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                    >
                      <span>View Garden</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
          ))}
        </div>
      </section>

      {/* Consultation Request Form */}
      <section
        id="garden-consultation"
        className="bg-warm-beige/45 rounded-[28px] p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10"
      >
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-semibold tracking-[0.14em] text-forest uppercase">
            Step 01 · Start Your Setup
          </p>
          <h2 className="font-serif text-4xl font-semibold text-charcoal leading-tight">
            Tell Us About Your Space.
          </h2>
          <p className="text-sm text-charcoal/80 leading-relaxed">
            Share a few quick details about your balcony, indoor corner, terrace, vertical wall, or
            outdoor garden. Our botanical designers will respond on WhatsApp with a tailored plant
            palette, planter suggestions, and transparent setup estimate.
          </p>
          <div className="pt-3 space-y-2 text-xs text-charcoal/75">
            <p>· Tailored for balconies, interiors, terraces, walls, and outdoor gardens</p>
            <p>· Zero obligation consultation — share space photos on WhatsApp next</p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-soft-white rounded-2xl border border-charcoal/8 p-6 sm:p-8">
          {submittedInquiry ? (
            <div className="space-y-4 py-4">
              <CheckCircle2 className="w-10 h-10 text-forest" aria-hidden="true" />
              <h3 className="font-serif text-3xl font-semibold text-charcoal">
                Consultation Request Received
              </h3>
              <p className="text-sm text-charcoal/75 leading-relaxed">
                Thank you, <strong>{submittedInquiry.customerName}</strong>. Your inquiry for a{' '}
                <strong>{submittedInquiry.preferredCollection}</strong> setup in{' '}
                <strong>{submittedInquiry.locality}</strong> has been logged with our studio
                team.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    WHATSAPP_NUMBER,
                    `Hello IDEN, I just submitted a Garden Consultation request for ${submittedInquiry.preferredCollection} in ${submittedInquiry.locality} (${submittedInquiry.balconySize}, ${submittedInquiry.sunlightExposure}). Name: ${submittedInquiry.customerName}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-forest text-soft-white text-xs font-semibold hover:bg-forest/90"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Share Space Photos on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedInquiry(null)}
                  className="px-5 py-3 rounded-full border border-charcoal/20 text-xs font-semibold text-charcoal cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <p
                  role="alert"
                  className="text-xs font-medium text-terracotta bg-terracotta/10 px-4 py-2.5 rounded-xl"
                >
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="block text-xs font-semibold text-charcoal mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Kavya Shetty"
                    className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq-phone"
                    className="block text-xs font-semibold text-charcoal mb-1.5"
                  >
                    WhatsApp Number *
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 98450 12345"
                    className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inq-locality"
                    className="block text-xs font-semibold text-charcoal mb-1.5"
                  >
                    Locality / Area *
                  </label>
                  <input
                    id="inq-locality"
                    type="text"
                    required
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    placeholder="Your neighbourhood or area"
                    className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq-size"
                    className="block text-xs font-semibold text-charcoal mb-1.5"
                  >
                    Approximate Space Size
                  </label>
                  <select
                    id="inq-size"
                    value={balconySize}
                    onChange={(e) => setBalconySize(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
                  >
                    <option value="25–40 sq. ft. (Compact)">25–40 sq. ft. (Compact)</option>
                    <option value="40–70 sq. ft.">40–70 sq. ft. (Medium)</option>
                    <option value="70–110 sq. ft.">70–110 sq. ft. (Large)</option>
                    <option value="110+ sq. ft. (Terrace)">110+ sq. ft. (Terrace)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inq-sun"
                    className="block text-xs font-semibold text-charcoal mb-1.5"
                  >
                    Sunlight Direction
                  </label>
                  <select
                    id="inq-sun"
                    value={sunlightExposure}
                    onChange={(e) =>
                      setSunlightExposure(e.target.value as BalconyInquiry['sunlightExposure'])
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
                  >
                    <option value="Morning Sun (East)">Morning Sun (East)</option>
                    <option value="Afternoon Sun (West)">Afternoon Sun (West)</option>
                    <option value="Bright Indirect (North/Shaded)">
                      Bright Indirect (North/Shaded)
                    </option>
                    <option value="Full Sun (South/Open)">Full Sun (South/Open)</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="inq-pkg"
                    className="block text-xs font-semibold text-charcoal mb-1.5"
                  >
                    Preferred Garden Style
                  </label>
                  <select
                    id="inq-pkg"
                    value={preferredCollection}
                    onChange={(e) => setPreferredCollection(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
                  >
                    {publishedGardens.map((g) => (
                      <option key={g.id} value={g.name}>
                        {g.name}
                      </option>
                    ))}
                    <option value="Balcony Gardens">Balcony Gardens</option>
                    <option value="Indoor Gardens">Indoor Gardens</option>
                    <option value="Terrace Gardens">Terrace Gardens</option>
                    <option value="Vertical Gardens">Vertical Gardens</option>
                    <option value="Outdoor Gardens">Outdoor Gardens</option>
                    <option value="Custom Garden Designs">Custom Garden Designs</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="inq-notes"
                  className="block text-xs font-semibold text-charcoal mb-1.5"
                >
                  Notes or Preferences (Optional)
                </label>
                <textarea
                  id="inq-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us if you have pets, want seating included, or prefer low-maintenance plants..."
                  className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-forest text-soft-white text-sm font-semibold hover:bg-forest/90 transition-colors cursor-pointer"
              >
                Request Garden Consultation
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

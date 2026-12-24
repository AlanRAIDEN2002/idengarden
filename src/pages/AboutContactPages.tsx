import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, MapPin, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { IMAGES, WHATSAPP_NUMBER } from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/cart';
import { BotanicalImage } from '../components/ui/BotanicalImage';

export function AboutPage() {
  const { navigate } = useStore();

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-10 pb-12 space-y-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase">
            About IDEN
          </p>
          <h1
            className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] font-semibold text-charcoal"
            style={{ textWrap: 'balance' }}
          >
            Bring Nature Closer to Home.
          </h1>
          <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
            IDEN is a Bengaluru-born botanical studio built around a simple conviction: living with
            plants should feel effortless, architectural, and restorative—never overwhelming.
          </p>
          <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
            Rather than leaving you to guess between nursery grow bags and mismatched pots, we pair
            acclimatised indoor and balcony plants with breathable stoneware, raw terracotta, airy
            potting mixes, and clear seasonal guidance suited to Bengaluru’s light and weather.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/balcony-gardens')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-forest text-soft-white text-sm font-semibold cursor-pointer hover:bg-forest/90"
            >
              <span>Explore Balcony Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="px-6 py-3.5 rounded-full border border-charcoal/20 text-sm font-semibold text-charcoal cursor-pointer hover:border-forest"
            >
              Browse Catalogue
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 aspect-[4/3] rounded-[28px] overflow-hidden bg-warm-beige/30 border border-charcoal/8">
          <BotanicalImage
            src={IMAGES.heroLiving}
            alt="IDEN indoor botanical arrangement in warm stoneware and terracotta planters"
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: 'Designed for Real Schedules',
            body: 'We select resilient foliage, self-draining breathable planters, and aerated mixes so busy professionals and families can enjoy lush greenery with ten minutes of weekly care.',
          },
          {
            title: 'Bengaluru Light & Climate First',
            body: 'Every recommendation accounts for your apartment’s actual orientation—morning east glare, warm west balconies, sheltered north corners, and monsoon drainage.',
          },
          {
            title: 'Honest Guidance Beyond Delivery',
            body: 'From our open Plant Journal to WhatsApp care check-ins, we stay reachable long after your planters are set up.',
          },
        ].map((pillar) => (
          <div
            key={pillar.title}
            className="bg-soft-white rounded-2xl border border-charcoal/8 p-7 space-y-2.5"
          >
            <h2 className="font-serif text-2xl font-semibold text-charcoal">{pillar.title}</h2>
            <p className="text-sm text-charcoal/75 leading-relaxed">{pillar.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export function ContactPage() {
  const { submitBalconyInquiry } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError('Please complete your name, WhatsApp number, and message.');
      return;
    }
    setError('');
    submitBalconyInquiry({
      customerName: name.trim(),
      phone: phone.trim(),
      locality: locality.trim() || 'Bengaluru',
      balconySize: 'General Inquiry',
      sunlightExposure: 'Bright Indirect (North/Shaded)',
      preferredCollection: 'General Contact / Custom Request',
      notes: message.trim(),
    });
    setSent(true);
    setName('');
    setPhone('');
    setLocality('');
    setMessage('');
  };

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-10 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase mb-2">
              Get in Touch
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal">
              Speak With Our Bengaluru Studio.
            </h1>
            <p className="text-sm sm:text-base text-charcoal/75 mt-3 leading-relaxed">
              Questions about choosing the right plant for a shaded living room, custom planter
              pairings, or scheduling a balcony setup? Reach out directly on WhatsApp or leave us a
              note.
            </p>
          </div>

          <div className="bg-soft-white rounded-2xl border border-charcoal/8 p-6 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-forest shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="font-semibold text-charcoal">Studio & Delivery Coverage</p>
                <p className="text-charcoal/70">Indiranagar & across Bengaluru, Karnataka</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-forest shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="font-semibold text-charcoal">Studio Hours</p>
                <p className="text-charcoal/70">Tuesday – Sunday, 9:30 AM – 7:00 PM IST</p>
              </div>
            </div>
            <a
              href={buildWhatsAppUrl(
                WHATSAPP_NUMBER,
                'Hello IDEN Bengaluru, I have a question about plants and balcony setups.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-forest text-soft-white text-xs font-semibold hover:bg-forest/90 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Message IDEN on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 bg-soft-white rounded-[28px] border border-charcoal/8 p-7 sm:p-10">
          {sent ? (
            <div className="space-y-4 py-6">
              <CheckCircle2 className="w-10 h-10 text-forest" aria-hidden="true" />
              <h2 className="font-serif text-3xl font-semibold text-charcoal">Message Received</h2>
              <p className="text-sm text-charcoal/75 leading-relaxed">
                Thank you for writing to IDEN. Our Bengaluru plant specialists have received your
                note and will reach out shortly via WhatsApp or phone.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="px-5 py-2.5 rounded-full border border-charcoal/20 text-xs font-semibold text-charcoal cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <h2 className="font-serif text-3xl font-semibold text-charcoal mb-1">
                Send a Note
              </h2>
              {error && (
                <p role="alert" className="text-xs font-medium text-terracotta bg-terracotta/10 px-4 py-2.5 rounded-xl">
                  {error}
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-charcoal mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold text-charcoal mb-1.5">
                    WhatsApp / Phone *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91"
                    className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-locality" className="block text-xs font-semibold text-charcoal mb-1.5">
                  Bengaluru Locality
                </label>
                <input
                  id="contact-locality"
                  type="text"
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  placeholder="e.g. Koramangala, Indiranagar, Whitefield"
                  className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-charcoal mb-1.5">
                  How can we help? *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your room, balcony, or plant questions..."
                  className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
                />
              </div>
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full bg-terracotta text-soft-white text-sm font-semibold hover:bg-terracotta/90 transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

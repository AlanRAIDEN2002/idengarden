import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCheck, X } from 'lucide-react';
import {
  WHATSAPP_WIDGET_CONFIG,
  type WhatsAppWidgetConfig,
} from '../../config/whatsapp';
import { buildWidgetWhatsAppUrl, formatMessageTimestamp } from '../../utils/whatsapp';

interface WhatsAppWidgetProps {
  config?: WhatsAppWidgetConfig;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34a9.98 9.98 0 0 0 4.92 1.29h.01c5.52 0 10.02-4.49 10.02-10.02A9.97 9.97 0 0 0 12.04 2Zm5.86 14.17c-.25.7-1.45 1.35-2.01 1.43-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38.2 0 .4 0 .58.01.18.01.43-.07.67.51.25.6.84 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.78 1.28 1.67 2.07 1.15 1.02 2.11 1.34 2.41 1.49.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.28.1 1.75.82 2.05.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
    </svg>
  );
}

function IdenBrandMark() {
  return (
    <span className="relative block w-8 h-8 rounded-full overflow-hidden shrink-0">
      <img
        src="/assets/aistudio/Botanical_Green_Swirl_Emblem__1__af62aa61.png"
        alt=""
        aria-hidden="true"
        className="absolute max-w-none w-[210%] h-[210%] -left-[54.8%] -top-[50.3%] pointer-events-none select-none"
      />
    </span>
  );
}

export function WhatsAppWidget({ config = WHATSAPP_WIDGET_CONFIG }: WhatsAppWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [timestamp, setTimestamp] = useState<string>(() => formatMessageTimestamp());

  const containerRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const dialogId = useId();
  const titleId = useId();
  const descId = useId();

  const whatsappUrl = buildWidgetWhatsAppUrl(config.phoneNumber, config.prefilledMessage);
  const paragraphs = config.welcomeMessage.split('\n\n');

  const handleToggle = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        setTimestamp(formatMessageTimestamp());
      }
      return next;
    });
  };

  const handleClose = () => {
    setIsOpen(false);
    launcherRef.current?.focus();
  };

  useEffect(() => {
    if (!isOpen) return;

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex flex-col items-end max-w-[calc(100vw-2rem)]"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.section
            id={dialogId}
            role="dialog"
            aria-modal="false"
            aria-labelledby={titleId}
            aria-describedby={descId}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'bottom right' }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[372px] max-w-[372px] rounded-[24px] overflow-hidden bg-soft-white border border-charcoal/10 shadow-[0_20px_50px_rgba(37,35,31,0.18)]"
          >
            {/* Header */}
            <div className="bg-forest text-soft-white px-5 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-11 h-11 rounded-full bg-ivory flex items-center justify-center shrink-0 ring-2 ring-soft-white/20">
                  <IdenBrandMark />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#25D366] ring-2 ring-forest"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2
                      id={titleId}
                      className="font-serif text-[21px] leading-tight font-semibold tracking-[0.06em] text-soft-white truncate"
                    >
                      {config.businessName}
                    </h2>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ivory/90 shrink-0">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]"
                      />
                      <span>{config.onlineLabel}</span>
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-ivory/80 leading-snug truncate mt-0.5">
                    {config.subtitle}
                  </p>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                aria-label={`Close ${config.businessName} WhatsApp chat`}
                className="w-8 h-8 rounded-full flex items-center justify-center text-ivory/85 hover:text-soft-white hover:bg-soft-white/12 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="bg-ivory px-4 sm:px-5 py-5 space-y-4 max-h-[min(58vh,360px)] overflow-y-auto">
              <div className="flex justify-center">
                <span className="px-3 py-1 rounded-full bg-warm-beige/65 text-[11px] font-medium text-charcoal/75">
                  {config.dateLabel}
                </span>
              </div>

              <div className="flex items-end gap-2">
                <div
                  id={descId}
                  className="relative max-w-[92%] rounded-2xl rounded-tl-md bg-soft-white border border-charcoal/8 px-4 py-3.5 shadow-[0_2px_10px_rgba(37,35,31,0.05)]"
                >
                  <div className="space-y-2.5 text-[13.5px] leading-relaxed text-charcoal/90 font-sans">
                    {paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="mt-2.5 flex items-center justify-end gap-1 text-[10.5px] text-charcoal/50 tabular-nums">
                    <span>{timestamp}</span>
                    <CheckCheck
                      className="w-3.5 h-3.5 text-[#1B8746]"
                      aria-label="Message read"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-soft-white border-t border-charcoal/8 px-5 py-4 text-center space-y-2">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full bg-[#198042] hover:bg-[#146B37] text-soft-white text-sm font-semibold transition-colors shadow-[0_6px_18px_rgba(25,128,66,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>{config.ctaLabel}</span>
                </a>
              ) : (
                <p
                  role="status"
                  className="text-xs font-medium text-charcoal/75 bg-warm-beige/45 rounded-xl px-3.5 py-2.5"
                >
                  {config.unconfiguredNotice}
                </p>
              )}

              <p className="text-[11.5px] text-charcoal/65">
                {config.footerSubtitle}
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <div className="relative flex items-center justify-center">
        {!isOpen && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0.45, scale: 1 }}
            animate={{ opacity: 0, scale: 1.48 }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              repeatDelay: 1.2,
              ease: 'easeOut',
            }}
            className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
          />
        )}
        <button
          ref={launcherRef}
          type="button"
          onClick={handleToggle}
          aria-expanded={isOpen}
          aria-controls={dialogId}
          aria-label={
            isOpen
              ? `Close ${config.businessName} WhatsApp chat`
              : `Open ${config.businessName} WhatsApp chat`
          }
          className="relative w-14 h-14 rounded-full bg-[#198042] hover:bg-[#146B37] text-soft-white shadow-[0_10px_28px_rgba(25,128,66,0.38)] hover:shadow-[0_14px_34px_rgba(25,128,66,0.46)] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
        >
          {isOpen ? (
            <X className="w-6 h-6" aria-hidden="true" />
          ) : (
            <WhatsAppIcon className="w-7 h-7" />
          )}
        </button>
      </div>
    </div>
  );
}

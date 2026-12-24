import { WHATSAPP_NUMBER } from '../data/catalog';

export interface WhatsAppWidgetConfig {
  /** Official WhatsApp business number in international digits-only format (no + or spaces). Leave empty if not yet configured. */
  phoneNumber: string;
  businessName: string;
  subtitle: string;
  onlineLabel: string;
  dateLabel: string;
  welcomeMessage: string;
  prefilledMessage: string;
  ctaLabel: string;
  footerSubtitle: string;
  unconfiguredNotice: string;
}

/**
 * Central configuration for the IDEN TERRA floating WhatsApp widget.
 * To update the phone number across the entire site, edit WHATSAPP_NUMBER in src/data/catalog.ts.
 */
export const WHATSAPP_WIDGET_CONFIG: WhatsAppWidgetConfig = {
  phoneNumber: WHATSAPP_NUMBER,
  businessName: 'IDEN TERRA',
  subtitle: 'Botanical Lifestyle & Garden Studio',
  onlineLabel: 'Online',
  dateLabel: 'Today',
  welcomeMessage: [
    'Hi! 👋 Welcome to IDEN TERRA.',
    '',
    'Looking to bring more greenery into your home? 🌿',
    '',
    "I'm here to help you explore indoor plants, discover beautiful balcony garden designs, choose the right pots and accessories, or create a customised green space for your balcony.",
    '',
    'Feel free to ask me anything!',
  ].join('\n'),
  prefilledMessage:
    'Hi IDEN TERRA! 🌿 I visited your website and would love to know more about your indoor plants, balcony garden setups and products.',
  ctaLabel: 'Chat with us on WhatsApp',
  footerSubtitle: "We're happy to help you grow greener 🌱",
  unconfiguredNotice:
    'Our WhatsApp number is being updated. Please reach out through our Contact page.',
};

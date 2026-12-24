import { buildWhatsAppUrl } from './cart';

/**
 * Strips non-digit characters and returns whether a usable WhatsApp number is configured.
 */
export function normalizeWhatsAppNumber(phoneNumber: string): string {
  return phoneNumber.replace(/[^0-9]/g, '');
}

/**
 * Returns the official https://wa.me/ URL with pre-filled text, or null when no number is configured.
 */
export function buildWidgetWhatsAppUrl(phoneNumber: string, message: string): string | null {
  const digits = normalizeWhatsAppNumber(phoneNumber);
  if (digits.length < 8) {
    return null;
  }
  return buildWhatsAppUrl(digits, message);
}

/**
 * Formats a Date as a clean 12-hour message timestamp (e.g. "9:42 AM").
 */
export function formatMessageTimestamp(date: Date = new Date()): string {
  const hours24 = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${minutes} ${period}`;
}

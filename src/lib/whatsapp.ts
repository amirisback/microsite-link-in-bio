/**
 * Builds a properly URL-encoded WhatsApp chat URL.
 */
export function buildWhatsAppUrl(phone: string, message: string): string {
  const digitsOnly = phone.replace(/[^\d]/g, "");
  const encodedText = encodeURIComponent(message.trim());
  return `https://wa.me/${digitsOnly}?text=${encodedText}`;
}

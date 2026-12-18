import { useMemo } from 'react';
import { CONTACT_EMAIL, WHATSAPP_NUMBER, WHATSAPP_RAW } from '../config/contact.client';

/**
 * Assembles contact URLs and visible values at runtime so the static HTML
 * does not contain a harvestable mailto:/wa.me link. The optional email path
 * still posts to the Pages Function; WhatsApp links open the official app.
 */
export function useContactLinks(message) {
  return useMemo(() => {
    const query = message ? `?text=${encodeURIComponent(message)}` : '';
    return {
      email: CONTACT_EMAIL,
      whatsapp: WHATSAPP_NUMBER,
      whatsappRaw: WHATSAPP_RAW,
      mailHref: `mailto:${CONTACT_EMAIL}`,
      whatsappHref: `https://wa.me/${WHATSAPP_RAW}${query}`,
    };
  }, [message]);
}

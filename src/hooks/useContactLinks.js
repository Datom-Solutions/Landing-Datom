import { useMemo } from 'react';
import { CONTACT_EMAIL, WHATSAPP_NUMBER, WHATSAPP_RAW } from '../config/contact.client';

/**
 * Assembles contact URLs/values at runtime so static prerendered HTML does not
 * contain harvestable mailto:/wa.me links. Client renders real links; static
 * HTML keeps non-scrapable fallback text.
 */
export function useContactLinks(message) {
  const isClient = typeof window !== 'undefined';
  return useMemo(() => {
    if (!isClient) return null;
    const query = message ? `?text=${encodeURIComponent(message)}` : '';
    return {
      email: CONTACT_EMAIL,
      whatsapp: WHATSAPP_NUMBER,
      whatsappRaw: WHATSAPP_RAW,
      mailHref: `mailto:${CONTACT_EMAIL}`,
      whatsappHref: `https://wa.me/${WHATSAPP_RAW}${query}`,
    };
  }, [isClient, message]);
}

// Browser-facing contact values. Override at build time with VITE_CONTACT_EMAIL
// and VITE_WHATSAPP_NUMBER, or edit these defaults before moving to a domain
// address. The server-side form destination remains CONTACT_TO_EMAIL in Pages.
export const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'datom.solutions@gmail.com';

export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '+20 10 1656 7186';

export const WHATSAPP_RAW = WHATSAPP_NUMBER.replace(/\D/g, '');

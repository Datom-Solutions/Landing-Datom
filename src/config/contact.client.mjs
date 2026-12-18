// Browser-facing contact values. Edit defaults here (or set VITE_CONTACT_EMAIL /
// VITE_WHATSAPP_NUMBER at build time) to change contact details later.
export const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'datom.solutions@gmail.com';

export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '+20 10 1656 7186';

export const WHATSAPP_RAW = WHATSAPP_NUMBER.replace(/\D/g, '');
export const CONTACT_EMAIL_DISPLAY = CONTACT_EMAIL.replace('@', ' [at] ').replace(/\./g, ' [dot] ');

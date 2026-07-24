const phoneDigits = "79093791214";

export const contacts = {
  phone: "+7 909 379-12-14",
  phoneHref: `tel:+${phoneDigits}`,
  whatsapp: `https://wa.me/${phoneDigits}`,
  telegram: {
    username: "",
    enabled: false,
  },
} as const;

export function createWhatsAppLink(message: string) {
  return `${contacts.whatsapp}?text=${encodeURIComponent(message)}`;
}

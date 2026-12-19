/**
 * Informations de la boutique.
 * `null` = information réelle non fournie : le site affiche un repère « à venir ».
 */
export const site = {
  name: 'Rayane Watches',
  contact: {
    /** affichage */
    whatsapp: '+212 625-532950' as string | null,
    /** numéro au format international, chiffres uniquement (pour wa.me) */
    whatsappNumber: '212625532950' as string | null,
    email: null as string | null,
    instagram: '@rayane_watches' as string | null,
    instagramUrl: 'https://www.instagram.com/rayane_watches/' as string | null,
    city: null as string | null,
    hours: null as string | null,
  },
};

/** Lien WhatsApp avec message prérempli (null si aucun numéro) */
export const whatsappUrl = (text?: string) =>
  site.contact.whatsappNumber
    ? `https://wa.me/${site.contact.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`
    : null;

export const nav = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Collections', href: '#collections' },
  { label: 'Hommes', href: '#hommes' },
  { label: 'Femmes', href: '#femmes' },
  { label: 'Contact', href: '#contact' },
];

// Single source of truth for the restaurant's facts.
// Everything here was taken from the current DISH site / Instagram (Dec 2026).

export const restaurant = {
  name: 'Abilito',
  fullName: 'Abilito Restaurante',
  phone: '+351930687456',
  phoneDisplay: '+351 930 687 456',
  // TODO: confirm with the owner that this number has WhatsApp
  whatsapp: '351930687456',
  instagram: 'https://www.instagram.com/abilitorestaurante/',
  // TODO: confirm exact address (the DISH site cuts it off at "Mercado Da")
  address: {
    line1: 'Mercado da Póvoa de Santo Adrião (piso superior)',
    postalCode: '2620-136',
    city: 'Póvoa de Santo Adrião',
    country: 'Portugal',
  },
  // Coordinates published on the current DISH site
  geo: { latitude: 38.7962146, longitude: -9.1625671 },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Abilito+Restaurante+P%C3%B3voa+de+Santo+Adri%C3%A3o',
  complaintsBookUrl: 'https://www.livroreclamacoes.pt/Inicio/',
  // DISH reservation widget (kept from their current setup)
  dishWidgetId: 'hydra-ac6b75d1-7e89-4c3c-8b8b-677e8b0836ee',
};

// Opening hours. day: 0 = Sunday ... 6 = Saturday. Times are "HH:MM".
export const openingHours: { day: number; slots: [string, string][] }[] = [
  { day: 1, slots: [['12:00', '16:00']] },
  { day: 2, slots: [['12:00', '16:00']] },
  { day: 3, slots: [['12:00', '16:00']] },
  { day: 4, slots: [['12:00', '16:00'], ['19:00', '22:00']] },
  { day: 5, slots: [['12:00', '16:00'], ['19:00', '22:00']] },
  { day: 6, slots: [['12:00', '16:00'], ['19:00', '22:00']] },
  { day: 0, slots: [] },
];

// Announcement bar. Shown only between `from` and `until` (inclusive); null hides it.
// The 29 Dec – 4 Jan closure on Instagram was posted on 28 Dec 2025, so it is NOT
// this year's. Ask the owner for the 2026/27 dates, then fill in, for example:
//   { from: '2026-12-18', until: '2027-01-04', pt: '…', en: '…' }
type Announcement = { from: string; until: string; pt: string; en: string };
export const announcement = null as Announcement | null;

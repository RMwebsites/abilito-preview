export const languages = {
  pt: { label: 'PT', name: 'Português', tag: 'pt-PT' },
  en: { label: 'EN', name: 'English', tag: 'en' },
} as const;
export type Lang = keyof typeof languages;

export const ui = {
  pt: {
    'meta.title': 'Abilito Restaurante | Grelhados na brasa na Póvoa de Santo Adrião',
    'meta.description':
      'Restaurante na Póvoa de Santo Adrião com carne e peixe grelhados na brasa, no piso superior do mercado. Veja o menu e reserve a sua mesa online.',
    'nav.label': 'Navegação principal',
    'nav.toggle': 'Abrir ou fechar o menu de navegação',
    'nav.language': 'Idioma',
    'gallery.photo': 'Foto',
    'days.to': 'a',
    'meal.lunch': 'Almoço',
    'meal.dinner': 'Jantar',
    'nav.menu': 'Menu',
    'nav.about': 'Sobre nós',
    'nav.gallery': 'Galeria',
    'nav.visit': 'Visite-nos',
    'cta.book': 'Reservar mesa',
    'cta.menu': 'Ver menu',
    'hero.photoAlt': 'Bife grelhado na brasa, fatiado, com flor de sal e alecrim',
    'hero.title': 'Sabores na brasa, à moda da casa',
    'hero.lead':
      'Carne e peixe grelhados na brasa com tempo e cuidado, no coração do Mercado da Póvoa de Santo Adrião.',
    'about.kicker': 'A nossa casa',
    'about.title': 'Um cordial bem-vindo',
    'about.p1':
      'No Abilito acreditamos que uma boa refeição se faz com produto honesto, brasa no ponto e quem saiba receber. Escolhemos os melhores cortes e o peixe do dia para os levar à grelha como deve ser.',
    'about.p2':
      'O Abilito é um restaurante na Póvoa de Santo Adrião, no piso superior do mercado, com estacionamento por perto, ar condicionado e Wi-Fi gratuito. Um espaço acessível, pensado para todos.',
    'menu.kicker': 'Da nossa cozinha',
    'menu.title': 'Menu',
    'menu.note': 'Menu ilustrativo para o protótipo · preços em euros, IVA incluído',
    'gallery.kicker': 'Momentos',
    'gallery.title': 'Galeria',
    'gallery.follow': 'Siga-nos no Instagram',
    'visit.kicker': 'Venha visitar-nos',
    'visit.title': 'Horário & contactos',
    'hours.title': 'Horário',
    'hours.closed': 'Encerrado',
    'hours.openNow': 'Aberto agora',
    'hours.closedNow': 'Fechado agora',
    'contact.title': 'Contactos',
    'contact.call': 'Ligar',
    'contact.whatsapp': 'WhatsApp',
    'contact.directions': 'Como chegar',
    'services.title': 'Serviços',
    'services.list': 'Acessível · Ar condicionado · Estacionamento · Wi-Fi gratuito',
    'payments.title': 'Pagamentos',
    'payments.list': 'Dinheiro · Contactless · Cartão de débito · MB\u00a0WAY',
    'footer.complaints': 'Livro de Reclamações',
    'footer.privacy': 'Política de privacidade',
    'footer.rights': 'Todos os direitos reservados.',
    'booking.title': 'Reservar mesa',
    'booking.close': 'Fechar',
    days: ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'],
  },
  en: {
    'meta.title': 'Abilito Restaurante | Charcoal grill in Póvoa de Santo Adrião',
    'meta.description':
      'Charcoal grill restaurant in Póvoa de Santo Adrião, near Lisbon. Grilled meat and fish on the upper floor of the market. See the menu and book online.',
    'nav.label': 'Main navigation',
    'nav.toggle': 'Open or close the navigation menu',
    'nav.language': 'Language',
    'gallery.photo': 'Photo',
    'days.to': 'to',
    'meal.lunch': 'Lunch',
    'meal.dinner': 'Dinner',
    'nav.menu': 'Menu',
    'nav.about': 'About',
    'nav.gallery': 'Gallery',
    'nav.visit': 'Visit',
    'cta.book': 'Book a table',
    'cta.menu': 'See the menu',
    'hero.photoAlt': 'Sliced charcoal-grilled steak with sea salt flakes and rosemary',
    'hero.title': 'Flame-grilled flavours, the homemade way',
    'hero.lead':
      'Meat and fish charcoal-grilled with time and care, in the heart of the Póvoa de Santo Adrião market.',
    'about.kicker': 'Our place',
    'about.title': 'A warm welcome',
    'about.p1':
      'At Abilito we believe a good meal comes from honest produce, embers at just the right heat and people who know how to make you feel at home. We pick the best cuts and the catch of the day and grill them the way they should be.',
    'about.p2':
      'Abilito is a charcoal grill restaurant in Póvoa de Santo Adrião, on the upper floor of the market, with parking nearby, air conditioning and free Wi-Fi. An accessible space, made for everyone.',
    'menu.kicker': 'From our kitchen',
    'menu.title': 'Menu',
    'menu.note': 'Sample menu for the prototype · prices in euros, VAT included',
    'gallery.kicker': 'Moments',
    'gallery.title': 'Gallery',
    'gallery.follow': 'Follow us on Instagram',
    'visit.kicker': 'Come and see us',
    'visit.title': 'Hours & contact',
    'hours.title': 'Opening hours',
    'hours.closed': 'Closed',
    'hours.openNow': 'Open now',
    'hours.closedNow': 'Closed now',
    'contact.title': 'Contact',
    'contact.call': 'Call',
    'contact.whatsapp': 'WhatsApp',
    'contact.directions': 'Directions',
    'services.title': 'Services',
    'services.list': 'Accessible · Air conditioning · Parking · Free Wi-Fi',
    'payments.title': 'Payments',
    'payments.list': 'Cash · Contactless · Debit card · MB\u00a0WAY',
    'footer.complaints': 'Complaints Book',
    'footer.privacy': 'Privacy policy',
    'footer.rights': 'All rights reserved.',
    'booking.title': 'Book a table',
    'booking.close': 'Close',
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  },
} as const;

export function useT(lang: Lang) {
  return <K extends keyof (typeof ui)['pt']>(key: K) => ui[lang][key];
}

// Prefixes a root path with the deploy base ('/' on the real domain, '/repo-name' on GitHub Pages)
export const withBase = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

export const homePath = (lang: Lang) => withBase(lang === 'pt' ? '/' : `/${lang}/`);

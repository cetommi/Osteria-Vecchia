/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, GalleryItem, Review, OpeningHour } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // ANTIPASTI
  {
    id: 'anti_1',
    name: 'Gran Tagliere Cremonese con Gnocco Fritto',
    description: 'Selezione di salumi tipici cremonesi (Salame Cremona IGP, Coppa, Pancetta) serviti con giardiniera artigianale della casa e gnocco fritto caldo.',
    price: 12.00,
    category: 'antipasti',
    image: 'https://images.unsplash.com/photo-1541014741259-df5290db5785?auto=format&fit=crop&q=80&w=800',
    tags: ['Tipico Cremonese', 'Fatto in casa']
  },
  {
    id: 'anti_2',
    name: 'Bruschette Rustiche al Pomodoro Fresco e Basilico',
    description: 'Pane rustico di farina di grano antico tostato al forno, aglio, pomodorini datterini marinati, basilico fresco e olio extravergine del Garda.',
    price: 8.00,
    category: 'antipasti',
    image: 'https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&q=80&w=800',
    tags: ['Vegetariano']
  },
  {
    id: 'anti_3',
    name: 'Fiori di Zucca Ripieni in Pastella Leggera',
    description: 'Fiori di zucca ripieni di ricotta fresca cremonense e alici nostrane, fritti in pastella croccante e leggera.',
    price: 10.00,
    category: 'antipasti',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800',
    tags: ['Specialità della Casa']
  },

  // PRIMI
  {
    id: 'primi_1',
    name: 'Tortelli di Zucca alla Cremonese',
    description: 'Fatti rigorosamente in casa con ripieno dolce-sapido di zucca mantovana, amaretto di Saronno pestato, mostarda cremonese ed erbetta, conditi con burro fuso d’alpeggio e salvia croccante.',
    price: 14.00,
    category: 'primi',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800',
    tags: ['Tipico Cremonese', 'Consigliato', 'Fatto in casa']
  },
  {
    id: 'primi_2',
    name: 'Ravioli con Ricotta Fresca e Radicchio Rosso',
    description: 'Pasta fresca tirata a mano ripiena di soffice ricotta vaccina e radicchio di Treviso tardivo saltato, conditi con morbida fonduta leggera di taleggio DOP.',
    price: 13.50,
    category: 'primi',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&q=80&w=800',
    tags: ['Vegetariano', 'Fatto in casa']
  },
  {
    id: 'primi_3',
    name: 'Spaghetti Rustici allo Scoglio',
    description: 'Spaghetti di pasta fresca alla chitarra fatti in casa saltati con cozze dell’Adriatico, vongole veraci, gamberi sgusciati, calamaretti e pomodorini freschi.',
    price: 16.00,
    category: 'primi',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=800',
    tags: ['Fatto in casa', 'Mare']
  },
  {
    id: 'primi_4',
    name: 'Marubini Cremonesi ai Tre Brodi',
    description: 'Il re della tavola cremonese. Pasta ripiena di stracotto di bue, maiale, vitello e parmigiano, cotti e serviti nella tradizionale miscellanea dei tre brodi caldi.',
    price: 15.00,
    category: 'primi',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800',
    tags: ['Tipico Cremonese', 'Ricetta Storica', 'Fatto in casa']
  },

  // SECONDI
  {
    id: 'sec_1',
    name: 'Tagliata di Manzo al Rosmarino e Sale di Cervia',
    description: 'Selezionato controfiletto di vitellone piemontese, grigliato al sangue alle braci, aromatizzato al rosmarino e rifinito con scaglie di Grana Padano Riserva.',
    price: 18.00,
    category: 'secondi',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    tags: ['Carne di Qualità']
  },
  {
    id: 'sec_2',
    name: 'Guancetta d’Asino Brasata al Valpolicella',
    description: 'Lenta e morbida stufatura della guancia marinata nel vino Valpolicella Ripasso, servita su un letto di polenta gialla cremosa macinata a pietra.',
    price: 17.00,
    category: 'secondi',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    tags: ['Tipico Cremonese', 'Cottura Lenta']
  },
  {
    id: 'sec_3',
    name: 'Frittino Leggero dell’Osteria',
    description: 'Fritto freschissimo di calamari, gamberi rosa e verdurine dell’orto tagliate a julienne, servito con maionese aromatica ai limoni del Garda.',
    price: 16.50,
    category: 'secondi',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800',
    tags: ['Pesce Fresco']
  },

  // DOLCI
  {
    id: 'dolci_1',
    name: 'Tiramisù Tradizionale al Mascarpone Cremonese',
    description: 'Creata con vero mascarpone artigianale della nostra provincia, savoiardi inzuppati nel caffè espresso biologico e cacao amaro in polvere.',
    price: 6.00,
    category: 'dolci',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=800',
    tags: ['Classico', 'Fatto in casa']
  },
  {
    id: 'dolci_2',
    name: 'Torta Sbrisolona con Crema al Mascarpone',
    description: 'La tipica torta dura alle mandorle della tradizione locale, servita con un cicchetto di Passito di Pantelleria ed emulsione fresca al mascarpone d’alpeggio.',
    price: 7.00,
    category: 'dolci',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
    tags: ['Tipico Cremonese', 'Fatto in casa']
  },
  {
    id: 'dolci_3',
    name: 'Semifreddo alla Mandorla Caramellata e Torrone',
    description: 'Un dolce fresco al cucchiaio impreziosito da scaglie di torrone classico alle mandorle di Cremona e coulis ai frutti di bosco.',
    price: 6.50,
    category: 'dolci',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=800',
    tags: ['Dolce Tradizione']
  },

  // BEVANDE
  {
    id: 'bev_1',
    name: 'Gutturnio Superiore DOC Oltrepò Pavese',
    description: 'Vino rosso fermo e corposo locale, perfetto in abbinamento con i nostri primi piatti saporiti e le carni grigliate. (Bottiglia)',
    price: 18.00,
    category: 'bevande',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800',
    tags: ['Vino Rosso', 'Locale']
  },
  {
    id: 'bev_2',
    name: 'Lugana DOC del Lago di Garda',
    description: 'Vino bianco fresco e minerale con note floreali e fruttate. Eccellente per l’antipasto rustico e primi di mare. (Bottiglia)',
    price: 20.00,
    category: 'bevande',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800',
    tags: ['Vino Bianco', 'Selezione']
  },
  {
    id: 'bev_3',
    name: 'Birra Artigianale Agraria Cremonese 33cl',
    description: 'Bionda di puro malto o rossa ad alta fermentazione, non pastorizzata e non filtrata, prodotta da maestri birrai locali.',
    price: 5.50,
    category: 'bevande',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    tags: ['Birra Artigianale']
  },
  {
    id: 'bev_4',
    name: 'Calice di Vino della Casa (Rosso o Bianco)',
    description: 'La nostra attenta selezione da cantine storiche lombarde servita al calice.',
    price: 4.00,
    category: 'bevande',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800',
    tags: ['Al Calice']
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal_1',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800',
    title: 'Tortelli fatti a mano con amore',
    category: 'cibo',
    aspectRatio: '1:1'
  },
  {
    id: 'gal_2',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800',
    title: 'L\'accogliente sala interna retrò',
    category: 'ambiente',
    aspectRatio: '4:3'
  },
  {
    id: 'gal_3',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800',
    title: 'La cura della nostra cucina',
    category: 'chef',
    aspectRatio: '3:4' as any // Handle portrait/custom
  },
  {
    id: 'gal_4',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=800',
    title: 'Primi piatti ricchi di mare e terra',
    category: 'cibo',
    aspectRatio: '16:9'
  },
  {
    id: 'gal_5',
    image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&q=80&w=800',
    title: 'La cura nei dettagli e nell\'atmosfera',
    category: 'ambiente',
    aspectRatio: '1:1'
  },
  {
    id: 'gal_6',
    image: 'https://images.unsplash.com/photo-1541014741259-df5290db5785?auto=format&fit=crop&q=80&w=800',
    title: 'I nostri salumi tradizionali IGP',
    category: 'cibo',
    aspectRatio: '4:3'
  },
  {
    id: 'gal_7',
    image: 'https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&q=80&w=800',
    title: 'Ingredienti genuini dell\'orto piacentino e cremonese',
    category: 'cibo',
    aspectRatio: '16:9'
  },
  {
    id: 'gal_8',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800',
    title: 'Una selezione ricca di vini per ogni accostamento',
    category: 'ambiente',
    aspectRatio: '1:1'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev_1',
    author: 'Marco P.',
    role: 'Local Guide',
    rating: 5,
    text: 'Buon cibo, affettati molto buoni accompagnati da gnocco fritto perfetto. Raviolo sublime ripieno di ricotta e radicchio con pasta freschissima tirata a mano. Un posto accogliente che merita una sosta rinfrescante a Cremona!',
    date: '8 mesi fa',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'rev_2',
    author: 'Lucio B.',
    role: 'Local Guide',
    rating: 5,
    text: 'Osteria di altri tempi, fantastico! Non fatevi ingannare dall\'esterno sobrio (un po\' scoraggiante all\'inizio). Abbiate il coraggio di entrare e la cucina vi sorprenderà con una pasta fatta in casa impareggiabile e un\'atmosfera incredibilmente rilassante.',
    date: '1 anno fa',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'rev_3',
    author: 'Sean Sasso',
    role: 'Local Guide',
    rating: 5,
    text: 'Siamo capitati per caso in questo ristorante e devo dire subito che siamo stati pienamente soddisfatti. I piatti in menù sono pochi ma fatti benissimo. Il menù è giornaliero e la qualità è molto buona. Dal vino al dolce non si può dire davvero nulla, tutto ottimo ed eccezionalmente genuino!',
    date: '4 anni fa',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'rev_4',
    author: 'Elena T.',
    role: 'Cliente Affezionata',
    rating: 5,
    text: 'I tortelli di zucca sono super buoni, locale fantastico, intimo e alternativo rispetto ai soliti ristoranti asettici. Bravi tutti, ogni volta che passiamo da Cremona è una tappa fissa!',
    date: '3 mesi fa',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  }
];

export const OPENING_HOURS: OpeningHour[] = [
  { day: 'Lunedì', hours: 'Chiuso', isOpen: false },
  { day: 'Martedì', hours: '12:00 - 14:30 | 18:00 - 23:30', isOpen: true },
  { day: 'Mercoledì', hours: '12:00 - 14:30 | 18:00 - 23:30', isOpen: true },
  { day: 'Giovedì', hours: '12:00 - 14:30 | 18:00 - 23:30', isOpen: true },
  { day: 'Venerdì', hours: '12:00 - 14:30 | 18:00 - 23:30', isOpen: true },
  { day: 'Sabato', hours: '12:00 - 15:00 | 18:00 - 00:00', isOpen: true },
  { day: 'Domenica', hours: '12:00 - 15:00 | 18:00 - 23:30', isOpen: true }
];

export const RESTAURANT_INFO = {
  name: 'Osteria Vecchia Del Quinto',
  address: 'Via Frà Gherardo, 6, 26100 Cremona CR',
  phone: '338 990 4814',
  email: 'info@osteriavecchiadelquinto.it',
  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2807.5097495537574!2d10.021614776602336!3d45.136362971070254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4780fdf81a5fc19b%3A0xe54d6f8f74a8ac18!2sVia%20Fr%C3%A0%20Gherardo%2C%206%2C%2026100%20Cremona%20CR!5e0!3m2!1sit!2sit!4v1717326500000!5m2!1sit!2sit',
  priceRange: '20€ - 30€',
  avgRating: 4.2,
  reviewsCount: 364
};

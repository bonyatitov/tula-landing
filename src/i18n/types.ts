export type Lang = 'ru' | 'en' | 'zh';

export type TourContent = {
  id: string;
  index: string;
  title: string;
  short: string;
  description: string[];
  price: string;
  priceNote: string;
  duration: string;
  audience: string;
  icon: string;
  highlights: string[];
};

export type Dict = {
  htmlLang: string;
  brand: { city: string; role: string };
  nav: { programs: string; about: string; prices: string; reviews: string; faq: string; contacts: string };
  ctaBook: string;
  hero: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    lead: string;
    primary: string;
    secondary: string;
    ticker: string[];
    imageAlt: string;
  };
  marquee: string[];
  programs: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    note: string;
    customTitle: string;
    customText: string;
    customLink: string;
    modalProgram: string;
    duration: string;
    audience: string;
    price: string;
    book: string;
  };
  tours: TourContent[];
  about: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    paragraphs: string[];
    name: string;
    caption: string;
    imageAlt: string;
    facts: { icon: string; value: string; label: string }[];
  };
  prices: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    groups: { value: string; label: string; ids: string[]; note: string }[];
    included: { icon: string; text: string }[];
  };
  reviews: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    rating: string;
    items: { name: string; role: string; text: string; tour: string }[];
  };
  cta: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    text: string;
    button: string;
    imageAlt: string;
  };
  faq: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    note: string;
    items: { q: string; a: string }[];
  };
  contacts: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    lead: string;
    channels: { icon: string; label: string; href: string; note: string }[];
    place: string;
    howTitle: string;
    steps: { icon: string; title: string; text: string }[];
    call: string;
    whatsapp: string;
    footnote: string;
  };
  footer: {
    about: string;
    links: { href: string; label: string }[];
    copyright: (year: number) => string;
    terms: string;
  };
};

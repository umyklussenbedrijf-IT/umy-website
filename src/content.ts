export type Lang = "nl" | "en";

export const COMPANY = {
  name: "UMY Klussenbedrijf",
  owner: "Selmani Basara",
  slogan: { nl: "Goed resultaat is mijn taak!", en: "Good results are my job!" },
  phoneDisplay: "+31 6 42216840",
  phoneIntl: "31642216840", // for tel: and wa.me
  email: "umy.klussenbedrijf@gmail.com",
  website: "https://www.umyklussenbedrijf.nl/",
  kvk: "93960379",
  vestigingsnummer: "000059468173",
  address: "Jules de Beerstraat 14A, 5048 AH Tilburg",
  socials: {
    instagram: "https://www.instagram.com/umy.klussenbedrijf/",
    tiktok: "https://www.tiktok.com/@umyklussenbedrijf",
    facebook: "https://www.facebook.com/umy.klussenbedrijf",
  },
};

export const waLink = (text: string) =>
  `https://wa.me/${COMPANY.phoneIntl}?text=${encodeURIComponent(text)}`;

type Service = {
  icon: string;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
};

export const SERVICES: Service[] = [
  {
    icon: "renovate",
    title: { nl: "Renovatie", en: "Renovation" },
    desc: {
      nl: "Complete woning- en ruimterenovaties van A tot Z, vakkundig uitgevoerd.",
      en: "Complete home and room renovations from A to Z, expertly executed.",
    },
  },
  {
    icon: "veranda",
    title: { nl: "Veranda", en: "Veranda" },
    desc: {
      nl: "Op maat gemaakte veranda's voor extra leefruimte het hele jaar door.",
      en: "Custom-built verandas for extra living space all year round.",
    },
  },
  {
    icon: "paint",
    title: { nl: "Schilderwerk", en: "Painting" },
    desc: {
      nl: "Strak binnen- en buitenschilderwerk met een duurzame afwerking.",
      en: "Clean interior and exterior painting with a durable finish.",
    },
  },
  {
    icon: "plaster",
    title: { nl: "Stucwerk", en: "Plastering" },
    desc: {
      nl: "Glad pleisterwerk en sierpleister voor strakke, egale wanden.",
      en: "Smooth plastering and decorative finishes for flawless walls.",
    },
  },
  {
    icon: "tile",
    title: { nl: "Tegelwerk", en: "Tiling" },
    desc: {
      nl: "Vakkundig tegelwerk voor badkamer, toilet, keuken en vloeren.",
      en: "Professional tiling for bathrooms, toilets, kitchens and floors.",
    },
  },
  {
    icon: "floor",
    title: { nl: "Laminaat leggen", en: "Laminate flooring" },
    desc: {
      nl: "Strak gelegde laminaat- en vloerafwerking, snel en netjes.",
      en: "Neatly laid laminate and floor finishing, fast and tidy.",
    },
  },
  {
    icon: "garden",
    title: { nl: "Tuintegels leggen", en: "Garden paving" },
    desc: {
      nl: "Bestrating en tuintegels voor een nette, onderhoudsvrije buitenruimte.",
      en: "Paving and garden tiles for a tidy, low-maintenance outdoor space.",
    },
  },
  {
    icon: "wrench",
    title: { nl: "Onderhoud", en: "Maintenance" },
    desc: {
      nl: "Klein en groot onderhoud aan uw woning, betrouwbaar geregeld.",
      en: "Small and large maintenance jobs around your home, reliably handled.",
    },
  },
];

type GalleryItem = {
  before: string;
  after: string;
  label: Record<Lang, string>;
};

export const GALLERY: GalleryItem[] = [
  {
    before: "/images/bathroom-before.png",
    after: "/images/bathroom-after.png",
    label: { nl: "Badkamerrenovatie", en: "Bathroom renovation" },
  },
  {
    before: "/images/toilet-before.png",
    after: "/images/toilet-after.png",
    label: { nl: "Toiletrenovatie", en: "Toilet renovation" },
  },
  {
    before: "/images/garden-before.png",
    after: "/images/garden-after.png",
    label: { nl: "Tuin & bestrating", en: "Garden & paving" },
  },
  {
    before: "/images/windows-before.png",
    after: "/images/windows-after.png",
    label: { nl: "Kozijnen & ramen", en: "Frames & windows" },
  },
];

export const T = {
  nav: {
    services: { nl: "Diensten", en: "Services" },
    work: { nl: "Ons werk", en: "Our work" },
    about: { nl: "Over ons", en: "About" },
    contact: { nl: "Contact", en: "Contact" },
    gallery: { nl: "Galerij", en: "Gallery" },
    cta: { nl: "Offerte aanvragen", en: "Request a quote" },
  },
  gallery: {
    eyebrow: { nl: "Galerij", en: "Gallery" },
    title: { nl: "Ons werk in beeld", en: "Our work in pictures" },
    sub: {
      nl: "Een greep uit onze afgeronde projecten.",
      en: "A selection of our completed projects.",
    },
    viewAll: { nl: "Bekijk de volledige galerij", en: "View the full gallery" },
    back: { nl: "Terug naar home", en: "Back to home" },
    loading: { nl: "Foto's laden…", en: "Loading photos…" },
    empty: { nl: "Binnenkort meer foto's.", en: "More photos coming soon." },
    error: {
      nl: "De foto's konden niet worden geladen.",
      en: "The photos could not be loaded.",
    },
  },
  hero: {
    eyebrow: { nl: "Klussenbedrijf in Tilburg", en: "Handyman & renovation in Tilburg" },
    title: {
      nl: "Vakmanschap voor uw hele woning",
      en: "Craftsmanship for your entire home",
    },
    sub: {
      nl: "Van complete renovaties tot tegelwerk, stucwerk en onderhoud. Eén betrouwbaar aanspreekpunt voor binnen én buiten.",
      en: "From complete renovations to tiling, plastering and maintenance. One reliable point of contact, inside and out.",
    },
    ctaPrimary: { nl: "App direct via WhatsApp", en: "Chat on WhatsApp" },
    ctaSecondary: { nl: "Bekijk ons werk", en: "See our work" },
    waMsg: {
      nl: "Hallo UMY Klussenbedrijf, ik heb een vraag over een klus.",
      en: "Hello UMY Klussenbedrijf, I have a question about a project.",
    },
  },
  services: {
    eyebrow: { nl: "Onze diensten", en: "Our services" },
    title: { nl: "Alles voor uw klus, onder één dak", en: "Everything for your project, under one roof" },
    sub: {
      nl: "Algemene burgerlijke en utiliteitsbouw, stukadoors- en klussenwerk, groot of klein.",
      en: "General building, plastering and handyman work, large or small.",
    },
  },
  work: {
    eyebrow: { nl: "Voor & na", en: "Before & after" },
    title: { nl: "Resultaat dat voor zich spreekt", en: "Results that speak for themselves" },
    sub: {
      nl: "Sleep over de afbeelding om het verschil te zien.",
      en: "Drag across the image to see the difference.",
    },
    before: { nl: "Voor", en: "Before" },
    after: { nl: "Na", en: "After" },
  },
  about: {
    eyebrow: { nl: "Over ons", en: "About us" },
    title: { nl: "Persoonlijk, eerlijk en vakkundig", en: "Personal, honest and skilled" },
    body: {
      nl: "UMY Klussenbedrijf is een Tilburgs klussen- en stukadoorsbedrijf. Of het nu gaat om een complete woningrenovatie, een nieuwe badkamer of het onderhoud van uw tuin: u heeft één vast aanspreekpunt dat met oog voor detail werkt. Goed resultaat is onze taak.",
      en: "UMY Klussenbedrijf is a Tilburg-based renovation and plastering company. Whether it's a complete home renovation, a new bathroom or maintaining your garden: you get one dedicated point of contact who works with an eye for detail. Good results are our job.",
    },
    points: {
      nl: ["Vrijblijvende offerte", "Vakkundig & netjes", "Eén aanspreekpunt", "Regio Tilburg & omstreken"],
      en: ["Free, no-obligation quote", "Skilled & tidy work", "One point of contact", "Tilburg region & surroundings"],
    },
  },
  contact: {
    eyebrow: { nl: "Contact", en: "Contact" },
    title: { nl: "Klaar voor uw klus?", en: "Ready to start your project?" },
    sub: {
      nl: "Stuur een appje of bel direct. U krijgt snel een persoonlijke reactie.",
      en: "Send a message or call directly. You'll get a quick, personal reply.",
    },
    whatsapp: { nl: "WhatsApp ons", en: "WhatsApp us" },
    call: { nl: "Bel direct", en: "Call now" },
    emailUs: { nl: "E-mail ons", en: "Email us" },
    detailsTitle: { nl: "Bedrijfsgegevens", en: "Company details" },
    kvkLabel: { nl: "KVK-nummer", en: "Chamber of Commerce no." },
    vestLabel: { nl: "Vestigingsnummer", en: "Establishment no." },
    addressLabel: { nl: "Adres", en: "Address" },
    waMsg: {
      nl: "Hallo UMY Klussenbedrijf, ik wil graag een vrijblijvende offerte aanvragen.",
      en: "Hello UMY Klussenbedrijf, I'd like to request a free, no-obligation quote.",
    },
  },
  footer: {
    tagline: {
      nl: "Klussen- en stukadoorsbedrijf in Tilburg.",
      en: "Renovation and plastering company in Tilburg.",
    },
    rights: { nl: "Alle rechten voorbehouden.", en: "All rights reserved." },
  },
};

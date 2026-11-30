export interface LinkItem {
  label: string;
  url: string;
}

export interface SiteData {
  /** Entry id, null for previews */
  id: string | null;
  /** null for previews (contact form disabled) */
  slug: string | null;
  templateNumber: number;
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  address: string;
  servingArea: string;
  /** Opening hours some WordPress pages showed (Template 3/5); empty when not set. */
  openHours?: string;
  /** The client's own wording, copied word for word from their WordPress page; overrides the template text. */
  pageCopy?: PageCopy | null;
  logoUrl: string;
  photoUrl: string;
}

export interface TemplateCopy {
  nav: LinkItem[];
  headerButtons: LinkItem[];
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    servingLine: string;
    availability: string;
    ctaLabel: string;
    badge: string;
    contactLabel: string;
    notes: string[];
    /** Colours a WordPress page gave its hero subtitle button; caps = spaced-out bold capitals (Darker Grotesque). */
    subtitleStyle?: { background: string; color?: string; caps?: boolean };
    /** Template 3: the two boxes above the booking form, as the WordPress page wrote them (e.g. "Call for Inquiry"). */
    infoBoxes?: { label: string; value: string }[];
    /** Template 5 custom pages: text panel in place of the booking form (headings on navy, rich text on yellow). */
    panel?: { headings: string[]; body: string };
  };
  highlights: string[];
  /** Heading above the highlights list (Template 2 "Why Us?"). */
  highlightsHeading: string;
  intro: {
    heading: string;
    /** Line under the heading (Template 3 "Contact Our Tax Professionals Today!"). */
    subheading?: string;
    ctaLabel?: string;
    cards: { title?: string; body: string }[];
  };
  services: {
    heading: string;
    ctaLabel: string;
    /** body is rich text; cta is the card's own button when a WordPress page linked each card somewhere else. */
    items: { title: string; body: string; cta?: LinkItem }[];
    /** Line under the heading when a WordPress page wrote its own (Template 3/5 default: the highlights joined with " | "). */
    intro?: string;
  };
  faq: { heading: string; ctaLabel?: string; items: { question: string; answer: string }[] };
  /** Template 3 hero booking form. */
  booking?: { heading: string };
  forms: {
    heading: string;
    groups: { heading: string; links: LinkItem[] }[];
    /** Centred button under the two groups (Template 2: portal or checklist); hidden when null. */
    portalLink: LinkItem | null;
  };
  loans: {
    heading: string;
    subheading: string;
    promoLines: string[];
    promoBadge: string;
    partnerLogoUrl: string;
    partnerName: string;
    cards: { title: string; detail: string }[];
    disclaimers: string[];
    /** The loan-offer picture a WordPress page showed instead of the two offer cards. */
    offersImageUrl?: string;
    /** false when the page printed its disclaimers without "1.", "2." numbers. */
    numbered?: boolean;
  };
  cta: { heading: string; buttonLabel: string };
  contact: {
    heading: string;
    intro: string;
    credentialLine: string;
    /** Template 3 info headings: specialty, about, phone/email, service area. */
    infoHeadings?: string[];
    /** Templates 6–7 area line in the contact block, e.g. "Serving {{servingArea}}". */
    servingLine?: string;
    /** Name as a WordPress page printed it above the credential line (e.g. "Chastity & Moore"). */
    nameLine?: string;
    /** Label/value rows a WordPress page listed in its contact block, in order (Serving Area, Address, Email, Phone). */
    details?: { label: string; value: string }[];
    /** Template 7: the form's field labels and button as the WordPress page had them. */
    form?: { fields: string[]; submit: string };
  };
  footer: { text: string; links: LinkItem[] };
  /** Layout details that differ between WordPress pages built from older versions of a template. */
  look?: {
    /** Top bar colour (older Template 2 pages used black). */
    headerBackground?: string;
    /** The WordPress page showed no logo in its top bar. */
    hideLogo?: boolean;
    /** "panel": large photo inside the services panel; default: small photo overlapping the hero. */
    photo?: "overlap" | "panel";
    /** Photo beside the loan disclaimers. */
    loansPhotoUrl?: string;
    /** Template 3 hero photo width as the WordPress page set it ("150px", "71%" of the column, or "auto" = its own size). */
    photoWidth?: string;
    /** Template 3: the WordPress page rounded the hero photo into a circle. */
    photoRound?: boolean;
    /** Template 3 hero title size on large screens, in px (WordPress pages used 56–100). */
    titleSize?: number;
    /** Template 5: the AffordaFinancial design (Roboto Slab, navy/yellow/coral cards, navy cash-advance band). */
    style?: "afs";
    /** Template 5 custom pages: the logo shown under the specialty list in the contact block. */
    contactLogo?: boolean;
    /** Template 7 top bar: phone and email exactly as the WordPress page showed them. */
    headerPhone?: string;
    headerEmail?: string;
    /** Template 7 hero background picture. */
    heroImage?: string;
  };
}

type DeepPartial<T> = T extends (infer U)[] ? U[] : T extends object ? { [K in keyof T]?: DeepPartial<T[K]> | null } : T;

/** Per-page wording: any part of the template text, replaced as a whole (lists are replaced, not merged). */
export type PageCopy = DeepPartial<TemplateCopy>;

export interface TemplateProps {
  site: SiteData;
  copy: TemplateCopy;
}

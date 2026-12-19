// ============================================================================
// PixV Creations — Single Source of Truth for All Site Content
// Swap copy, [TODO] placeholders, and image paths here without editing UI code.
// ============================================================================

export type WorkCategory =
  | "All"
  | "Weddings & Engagements"
  | "Puberty Ceremony Albums"
  | "Birthdays & Kids"
  | "Maternity"
  | "Model Shoots"
  | "Temple & Festival"
  | "Product"
  | "Videography";

export interface NavItem {
  label: string;
  href: string;
}

export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectClass?: string;
}

export interface WorkProject {
  id: string;
  title: string;
  category: Exclude<WorkCategory, "All">;
  year: string;
  location: string;
  aspect: "portrait" | "landscape" | "square";
  cover: MediaAsset;
  gallery: MediaAsset[];
  caption: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  preview: MediaAsset;
}

export interface AlbumSpread {
  id: string;
  label: string;
  title: string;
  detail: string;
  image: MediaAsset;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  client: string;
  occasion: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

// Contact form endpoint: set NEXT_PUBLIC_FORM_ENDPOINT in .env.local
// (e.g. Formspree https://formspree.io/f/xxxx or Web3Forms https://api.web3forms.com/submit)
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

export const SITE_CONFIG = {
  name: "PIX V CREATIONS",
  tagline: "Your Story ~ Our Vision",
  locationShort: "Point Pedro, Jaffna",
  locationFull: "Point Pedro, Jaffna, Sri Lanka",
  phoneDisplay: "+94 76 692 4113",
  phoneDigits: "94766924113",
  email: "pixvcreations@gmail.com",
  whatsappPrefill:
    "Vanakkam PIX V CREATIONS! I would like to inquire about booking a photography/videography session.",
  copyright: "© 2026 PIX V CREATIONS",
  physicalShopNote: "",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const HERO_CONTENT = {
  headline: "Your Story, Our Vision",
  subline: "Photography & Videography · Point Pedro, Jaffna",
  ctaLabel: "Book Now",
  scrollLabel: "Scroll to explore",
  backgroundImage: {
    src: "/images/hero-logo.jpg",
    alt: "Pix V Creations — Your Story Our Vision studio emblem",
    width: 1920,
    height: 1080,
  } satisfies MediaAsset,
  // Optional muted looping video path (leave empty string to render the hero image)
  backgroundVideoSrc: "",
};

export const ABOUT_CONTENT = {
  eyebrow: "The Studio",
  heading: "Rooted in Jaffna. Crafted for Generations.",
  story:
    "PIX V CREATIONS is a Point Pedro photography and videography studio dedicated to preserving Tamil family traditions, intimate milestones, and modern brand stories with cinematic restraint and timeless warmth.",
  ownerName: "VANU",
  ownerRole: "Founder & Lead Visual Storyteller",
  ownerBio:
    "Led by VANU in Point Pedro, Jaffna, PIX V CREATIONS blends classical composition with cinema-grade optics and motion to turn weddings, family ceremonies, and brand stories into lasting visual heirlooms.",
  // [TODO: Replace with Vanu's personal email in Supabase site_content -> about.email]
  ownerEmail: "vanu@pixvcreations.com",
  ownerSocials: {
    instagram: "https://www.instagram.com/pix_v_creations/",
    facebook: "https://www.facebook.com/profile.php?id=61574075222950",
    tiktok: "https://www.tiktok.com/@pix_v_creations?lang=en",
    youtube: "",
    whatsapp: "https://wa.me/94766924113",
  },
  ownerPortrait: {
    src: "/images/owner-portrait.jpg",
    alt: "VANU, founder of PIX V CREATIONS, holding a camera by the coast in Point Pedro, Jaffna",
    width: 900,
    height: 1125,
  } satisfies MediaAsset,
};

export const MARQUEE_TEXT =
  "WEDDINGS · ALBUMS · MODEL SHOOTS · TEMPLE · PRODUCT · VIDEO";

export const WORK_CATEGORIES: WorkCategory[] = [
  "All",
  "Weddings & Engagements",
  "Puberty Ceremony Albums",
  "Birthdays & Kids",
  "Maternity",
  "Model Shoots",
  "Temple & Festival",
  "Product",
  "Videography",
];

// [TODO: Replace placeholder projects and images with real PixV Creations portfolio items]
export const WORK_PROJECTS: WorkProject[] = [
  {
    id: "wedding-jaffna-01",
    title: "Traditional Tamil Wedding",
    category: "Weddings & Engagements",
    year: "2026",
    location: "Point Pedro, Jaffna",
    aspect: "portrait",
    caption: "Intimate portraits and timeless ceremony moments in Jaffna.",
    cover: {
      src: "/images/wedding-3.jpg",
      alt: "Traditional Tamil wedding couple full-length portrait in Jaffna",
      width: 900,
      height: 1200,
    },
    gallery: [
      {
        src: "/images/wedding-3.jpg",
        alt: "Traditional Tamil wedding couple full-length portrait",
        width: 900,
        height: 1200,
      },
      {
        src: "/images/wedding-1.jpg",
        alt: "Intimate Tamil wedding couple close-up portrait",
        width: 1400,
        height: 933,
      },
      {
        src: "/images/wedding-2.jpg",
        alt: "Groom in traditional thalappaa and bride smiling with red roses",
        width: 1400,
        height: 933,
      },
    ],
  },
  {
    id: "puberty-ceremony-01",
    title: "Puberty Ceremony Series",
    category: "Puberty Ceremony Albums",
    year: "2026",
    location: "Jaffna",
    aspect: "landscape",
    caption: "Graceful traditional portraits and golden-hour family frames.",
    cover: {
      src: "/images/puberty-4.jpg",
      alt: "Traditional Tamil puberty ceremony outdoor portrait in Jaffna",
      width: 1400,
      height: 933,
    },
    gallery: [
      {
        src: "/images/puberty-4.jpg",
        alt: "Outdoor golden-hour puberty ceremony portrait",
        width: 1400,
        height: 933,
      },
      {
        src: "/images/puberty-2.jpg",
        alt: "Puberty ceremony full-length portrait under temple tree blossoms",
        width: 1400,
        height: 933,
      },
      {
        src: "/images/puberty-1.jpg",
        alt: "Traditional silk saree & floral garland portrait",
        width: 900,
        height: 1200,
      },
      {
        src: "/images/puberty-3.jpg",
        alt: "Puberty ceremony stage portrait with floral arch",
        width: 900,
        height: 1200,
      },
    ],
  },
  {
    id: "temple-festival-01",
    title: "Kovil Thiruvizha Procession",
    category: "Temple & Festival",
    year: "2025",
    location: "Point Pedro, Jaffna",
    aspect: "landscape",
    caption: "Atmospheric coverage of temple chariot processions and cultural rituals.",
    cover: {
      src: "/images/temple-1.jpg",
      alt: "Sunset sky over temple chariot procession in Point Pedro, Jaffna",
      width: 1400,
      height: 933,
    },
    gallery: [
      {
        src: "/images/temple-1.jpg",
        alt: "Temple chariot procession at sunset with devotees",
        width: 1400,
        height: 933,
      },
      {
        src: "/images/temple-2.jpg",
        alt: "Devotees gathered before the temple chariot pavilion",
        width: 1400,
        height: 933,
      },
      {
        src: "/images/temple-3.jpg",
        alt: "Sacred deities carried beneath Thambachetty Pillaiyar Temple arch",
        width: 1400,
        height: 933,
      },
      {
        src: "/images/temple-4.jpg",
        alt: "Traditional coconut breaking and fire-pot ritual at temple festival",
        width: 1400,
        height: 933,
      },
    ],
  },
  {
    id: "model-shoot-01",
    title: "Twilight Editorial Portrait",
    category: "Model Shoots",
    year: "2026",
    location: "Jaffna Coast",
    aspect: "square",
    caption: "Natural-light and rim-lit editorial fashion portraits.",
    cover: {
      src: "/images/model-2.jpg",
      alt: "Golden-hour twilight model portrait with palm silhouettes in Jaffna",
      width: 1400,
      height: 933,
    },
    gallery: [
      {
        src: "/images/model-2.jpg",
        alt: "Golden-hour twilight model portrait with palm silhouettes",
        width: 1400,
        height: 933,
      },
      {
        src: "/images/model-1.jpg",
        alt: "Twilight classical dance-inspired model shoot",
        width: 1400,
        height: 933,
      },
      {
        src: "/images/model-3.jpg",
        alt: "Editorial model portrait in front of heritage architecture",
        width: 900,
        height: 1200,
      },
      {
        src: "/images/model-4.jpg",
        alt: "Rim-lit classical expressive model portrait with red roses",
        width: 900,
        height: 1200,
      },
    ],
  },
  {
    id: "maternity-01",
    title: "Coastal Maternity Session",
    category: "Maternity",
    year: "2026",
    location: "Point Pedro",
    aspect: "portrait",
    caption: "Warm golden-hour maternity portraits by the Jaffna coast.",
    cover: {
      src: "/images/maternity-common.jpg",
      alt: "Golden-hour coastal maternity portrait in Point Pedro, Jaffna",
      width: 900,
      height: 1200,
    },
    gallery: [
      {
        src: "/images/maternity-common.jpg",
        alt: "Golden-hour coastal maternity portrait",
        width: 900,
        height: 1200,
      },
    ],
  },
  {
    id: "birthdays-kids-01",
    title: "First Birthday & Family",
    category: "Birthdays & Kids",
    year: "2025",
    location: "Jaffna",
    aspect: "landscape",
    caption: "Candid family moments and joyful milestone birthday celebrations.",
    cover: {
      src: "/images/birthday-3.jpg",
      alt: "Family celebrating first birthday with cake in Jaffna",
      width: 1400,
      height: 933,
    },
    gallery: [
      {
        src: "/images/birthday-3.jpg",
        alt: "Parents and baby girl celebrating first birthday with cake",
        width: 1400,
        height: 933,
      },
      {
        src: "/images/birthday-2.jpg",
        alt: "First birthday girl smiling on her tricycle",
        width: 1400,
        height: 933,
      },
      {
        src: "/images/birthday-1.jpg",
        alt: "First birthday custom blue & white drip cake",
        width: 1400,
        height: 933,
      },
    ],
  },
  {
    id: "product-01",
    title: "Commercial Product Shoot",
    category: "Product",
    year: "2026",
    location: "Sri Lanka",
    aspect: "square",
    caption: "Studio-lit product photography crafted for modern brand campaigns.",
    cover: {
      src: "/images/product-common.jpg",
      alt: "Luxury dark-studio commercial product photography",
      width: 1080,
      height: 1080,
    },
    gallery: [
      {
        src: "/images/product-common.jpg",
        alt: "Studio-lit product photography frame",
        width: 1080,
        height: 1080,
      },
    ],
  },
  {
    id: "videography-01",
    title: "Cinematic Highlight Film",
    category: "Videography",
    year: "2026",
    location: "Jaffna, Sri Lanka",
    aspect: "landscape",
    caption: "4K stabilized wedding, ceremony, and brand film production.",
    cover: {
      src: "/images/videography-common.jpg",
      alt: "Cinema camera on gimbal capturing evening celebration",
      width: 1400,
      height: 933,
    },
    gallery: [
      {
        src: "/images/videography-common.jpg",
        alt: "Cinematic videography still frame",
        width: 1400,
        height: 933,
      },
    ],
  },
];

export const SERVICES_CONTENT = {
  eyebrow: "What We Do",
  heading: "Crafted Offerings",
  items: [
    {
      number: "01",
      title: "Wedding Photography",
      subtitle: "Full-day traditional & candid coverage across Sri Lanka",
      preview: {
        src: "/images/wedding-3.jpg",
        alt: "Wedding Photography preview",
        width: 900,
        height: 1200,
      },
    },
    {
      number: "02",
      title: "Birthday Photography",
      subtitle: "Milestone celebrations captured with warmth & energy",
      preview: {
        src: "/images/birthday-3.jpg",
        alt: "Birthday Photography preview",
        width: 1400,
        height: 933,
      },
    },
    {
      number: "03",
      title: "Baby & Kids Photography",
      subtitle: "Gentle, natural portraits of childhood's fleeting chapters",
      preview: {
        src: "/images/birthday-2.jpg",
        alt: "Baby & Kids Photography preview",
        width: 1400,
        height: 933,
      },
    },
    {
      number: "04",
      title: "Model Shoots",
      subtitle: "Editorial lighting & direction for portfolios and lookbooks",
      preview: {
        src: "/images/model-2.jpg",
        alt: "Model Shoots preview",
        width: 1400,
        height: 933,
      },
    },
    {
      number: "05",
      title: "Product Photography",
      subtitle: "Crisp studio & lifestyle visuals for brands and e-commerce",
      preview: {
        src: "/images/product-common.jpg",
        alt: "Product Photography preview",
        width: 1080,
        height: 1080,
      },
    },
    {
      number: "06",
      title: "Photo Albums",
      subtitle: "Handcrafted heirloom lay-flat albums built to last decades",
      preview: {
        src: "/images/wedding-1.jpg",
        alt: "Photo Albums preview",
        width: 1400,
        height: 933,
      },
    },
    {
      number: "07",
      title: "Videography",
      subtitle: "Cinematic wedding films, event highlights & brand reels",
      preview: {
        src: "/images/videography-common.jpg",
        alt: "Videography preview",
        width: 1400,
        height: 933,
      },
    },
    {
      number: "08",
      title: "Graphic Design",
      subtitle: "Logos, event banners, YouTube thumbnails & brand visuals",
      preview: {
        src: "/images/hero-logo.jpg",
        alt: "Graphic Design preview",
        width: 1920,
        height: 1080,
      },
    },
    {
      number: "09",
      title: "Digital Invitations",
      subtitle: "Bespoke animated e-invites & save-the-dates for WhatsApp",
      preview: {
        src: "/images/puberty-4.jpg",
        alt: "Digital Invitations preview",
        width: 1400,
        height: 933,
      },
    },
  ] satisfies ServiceItem[],
};

export const ALBUMS_CONTENT = {
  eyebrow: "Heirloom Craft",
  headline: "Not just an album... a story you can hold forever.",
  description:
    "Every ceremony deserves more than a folder on a phone. Our bespoke lay-flat albums pair archival matte papers, custom linen or leatherette bindings, and editorial sequencing.",
  spreads: [
    {
      id: "spread-1",
      label: "01 / Cover & Binding",
      title: "Archival Linen & Debossed Foil",
      detail: "[TODO: Specify album cover materials & sizes offered]",
      image: {
        src: "/images/placeholders/album-spread-1.svg",
        alt: "Luxury photo album cover and binding",
        width: 1200,
        height: 900,
      },
    },
    {
      id: "spread-2",
      label: "02 / Lay-Flat Spreads",
      title: "Seamless Panoramic Storytelling",
      detail: "[TODO: Specify page thickness & print finish]",
      image: {
        src: "/images/placeholders/album-spread-2.svg",
        alt: "Lay-flat panoramic wedding album spread",
        width: 1200,
        height: 900,
      },
    },
    {
      id: "spread-3",
      label: "03 / Keepsake Box",
      title: "Presented for Generations",
      detail: "[TODO: Specify presentation box & USB/print inclusions]",
      image: {
        src: "/images/placeholders/album-spread-3.svg",
        alt: "Heirloom album keepsake presentation box",
        width: 1200,
        height: 900,
      },
    },
  ] satisfies AlbumSpread[],
};

export const GOOGLE_REVIEW_URL = "https://maps.app.goo.gl/MoGziExvwpiG6b5L6";

export const TESTIMONIALS_CONTENT = {
  eyebrow: "Client Reviews",
  heading: "Trusted by Families & Brands",
  items: [
    {
      id: "t1",
      quote:
        "Vanu and the Pix V Creations team captured our wedding in Point Pedro with so much warmth and care. Every frame feels timeless.",
      client: "Karthik & Family",
      occasion: "Wedding & Video · Point Pedro",
    },
    {
      id: "t2",
      quote:
        "From the puberty ceremony portraits to the quick WhatsApp previews, the quality and patience of the team were remarkable.",
      client: "Meena S.",
      occasion: "Puberty Ceremony · Jaffna",
    },
    {
      id: "t3",
      quote:
        "Clean studio lighting, sharp product details, and fast turnaround for our brand campaign.",
      client: "Jaffna Artisan Co.",
      occasion: "Product & Commercial · Sri Lanka",
    },
  ] satisfies TestimonialItem[],
};

export const CONTACT_CONTENT = {
  eyebrow: "Start a Conversation",
  heading: "Let's Create Magic Together",
  subtext:
    "Reach out directly on WhatsApp for the fastest response, or send us your event details below.",
  whatsappLabel: "Chat on WhatsApp",
  socials: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/pix_v_creations/",
      handle: "@pix_v_creations",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61574075222950",
      handle: "Pix V Creations",
    },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@pix_v_creations?lang=en",
      handle: "@pix_v_creations",
    },
  ] satisfies SocialLink[],
};

export interface GearItem {
  id: "sony-a7-iv" | "sigma-85mm" | "sigma-28-105mm" | "dji-rs-4" | "dji-mini-5-pro";
  number: string;
  name: string;
  role: "Camera" | "Portrait Lens" | "Zoom Lens" | "Stabilizer" | "Aerial";
  shortLabel: string;
  hudValue: string;
  /**
   * [TODO: Optional transparent PNG/WebP product photo path, e.g. "/images/gear/sony-a7-iv.webp"]
   * Leave empty string "" to render the animated minimal SVG line illustration.
   */
  image: string;
}

export const GEAR_SECTION_CONTENT = {
  eyebrow: "Behind the Lens",
  heading: "Our Gear",
  subtext:
    "Every frame is shaped by cinema-grade full-frame optics, three-axis stabilization, and aerial perspective.",
} as const;

export const GEAR_MARQUEE_TEXT =
  "SONY A7 IV · SIGMA 85MM F1.4 · SIGMA 28-105MM F2.8 · DJI RS 4 · DJI MINI 5 PRO";

export const GEAR_ITEMS: GearItem[] = [
  {
    id: "sony-a7-iv",
    number: "01",
    name: "Sony A7 IV",
    role: "Camera",
    shortLabel: "Full-Frame Mirrorless",
    hudValue: "FULL FRAME",
    image: "",
  },
  {
    id: "sigma-85mm",
    number: "02",
    name: "Sigma 85mm F1.4 DG DN",
    role: "Portrait Lens",
    shortLabel: "85mm · f/1.4",
    hudValue: "f/1.4",
    image: "",
  },
  {
    id: "sigma-28-105mm",
    number: "03",
    name: "Sigma 28-105mm F2.8 DG DN",
    role: "Zoom Lens",
    shortLabel: "28-105mm · f/2.8",
    hudValue: "f/2.8",
    image: "",
  },
  {
    id: "dji-rs-4",
    number: "04",
    name: "DJI RS 4",
    role: "Stabilizer",
    shortLabel: "Gimbal Stabilizer",
    hudValue: "3-AXIS",
    image: "",
  },
  {
    id: "dji-mini-5-pro",
    number: "05",
    name: "DJI Mini 5 Pro",
    role: "Aerial",
    shortLabel: "Aerial Drone",
    hudValue: "AERIAL",
    image: "",
  },
];

export interface BentoServiceItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  span: string;
}

export const BENTO_SERVICES: BentoServiceItem[] = [
  {
    id: "bento-photo",
    title: "Photography",
    description:
      "Editorial weddings, puberty ceremonies, portraits, and family milestones captured in rich, timeless color.",
    tag: "Sony A7 IV · Prime Optics",
    span: "md:col-span-2",
  },
  {
    id: "bento-video",
    title: "Videography",
    description:
      "Cinematic 4K highlight films, cultural storytelling, and brand reels graded for emotion.",
    tag: "4K Cinema",
    span: "md:col-span-1",
  },
  {
    id: "bento-drone",
    title: "Drone",
    description:
      "Sweeping coastal Jaffna and temple processions from crisp aerial perspectives.",
    tag: "DJI Mini 5 Pro",
    span: "md:col-span-1",
  },
  {
    id: "bento-gimbal",
    title: "Gimbal Shots",
    description:
      "Fluid, stabilized tracking shots through vibrant ceremonies and dance performances.",
    tag: "DJI RS 4",
    span: "md:col-span-1",
  },
  {
    id: "bento-events",
    title: "Events & Design",
    description:
      "Temple festivals, birthdays, digital invitations, and studio product visuals.",
    tag: "Full Coverage",
    span: "md:col-span-1",
  },
];

export interface ShowcaseSlide {
  id: string;
  type: "video" | "image";
  src: string;
  poster?: string;
  title: string;
  category: string;
}

export const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: "slide-reel",
    type: "video",
    src: "/videos/hero-reel.mp4",
    poster: "/images/hero-logo.jpg",
    title: "Motion & Storytelling Reel",
    category: "Videography",
  },
  {
    id: "slide-wedding",
    type: "image",
    src: "/images/wedding-1.jpg",
    title: "Traditional Tamil Wedding",
    category: "Weddings & Engagements",
  },
  {
    id: "slide-puberty",
    type: "image",
    src: "/images/puberty-4.jpg",
    title: "Puberty Ceremony Portrait",
    category: "Puberty Ceremony Albums",
  },
  {
    id: "slide-temple",
    type: "image",
    src: "/images/temple-1.jpg",
    title: "Kovil Thiruvizha Procession",
    category: "Temple & Festival",
  },
  {
    id: "slide-model",
    type: "image",
    src: "/images/model-2.jpg",
    title: "Twilight Editorial Portrait",
    category: "Model Shoots",
  },
];

export interface UseCaseColumn {
  id: string;
  title: string;
  location: string;
  summary: string;
}

export const USE_CASES: UseCaseColumn[] = [
  {
    id: "uc-weddings",
    title: "Weddings",
    location: "Point Pedro & Jaffna",
    summary:
      "Full-day traditional ceremonies, candid couple portraits, and cinematic highlight films.",
  },
  {
    id: "uc-portraits",
    title: "Portraits",
    location: "Jaffna Coast",
    summary:
      "Puberty ceremonies, maternity sessions, model portfolios, and golden-hour family portraits.",
  },
  {
    id: "uc-events",
    title: "Events",
    location: "Northern Sri Lanka",
    summary:
      "First birthdays, temple festivals, cultural gatherings, and bespoke digital invitations.",
  },
  {
    id: "uc-commercial",
    title: "Commercial",
    location: "Islandwide",
    summary:
      "Studio-lit product photography, brand reels, logos, banners, and YouTube thumbnails.",
  },
];

export interface PackageTier {
  id: string;
  name: string;
  price: string;
  subtitle: string;
  featured?: boolean;
  features: string[];
}

export const PACKAGES: PackageTier[] = [
  {
    id: "pkg-essential",
    name: "Essential",
    price: "[TODO: LKR Price]",
    subtitle: "Ideal for portraits, birthdays & intimate ceremonies",
    features: [
      "Up to 4 hours of coverage",
      "Color-graded digital gallery",
      "Online sharing link",
      "WhatsApp delivery support",
    ],
  },
  {
    id: "pkg-signature",
    name: "Signature",
    price: "[TODO: LKR Price]",
    subtitle: "Our most booked full-day wedding & celebration package",
    featured: true,
    features: [
      "Full-day photo + 4K video coverage",
      "DJI RS 4 gimbal & aerial drone shots",
      "Curated highlight film + full gallery",
      "Priority editing turnaround",
    ],
  },
  {
    id: "pkg-bespoke",
    name: "Bespoke",
    price: "[TODO: Custom Quote]",
    subtitle: "Multi-day events, commercial brands & custom productions",
    features: [
      "Multi-day / multi-location coverage",
      "Dedicated creative direction",
      "Digital invitations & graphic assets",
      "Tailored deliverables for your brand",
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "How do we book a shoot with Pix V Creations?",
    answer:
      "Simply tap any 'Book a shoot' or 'Chat on WhatsApp' button to message us directly on +94 76 692 4113 with your event date, location, and service.",
  },
  {
    id: "faq-2",
    question: "Do you travel outside Point Pedro and Jaffna?",
    answer:
      "Yes — while our studio is based in Point Pedro, Jaffna, we cover weddings, family milestones, and commercial shoots across Sri Lanka.",
  },
  {
    id: "faq-3",
    question: "Can we combine photography, videography, and drone coverage?",
    answer:
      "Yes. Our Signature and Bespoke packages combine full-frame Sony A7 IV photography, DJI RS 4 stabilized 4K video, and DJI Mini 5 Pro aerial shots.",
  },
  {
    id: "faq-4",
    question: "Do you also design digital invitations and event graphics?",
    answer:
      "Yes, we design custom WhatsApp-ready digital invitations, logos, banners, and thumbnails tailored to match your event or brand.",
  },
];

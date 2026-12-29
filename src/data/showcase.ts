export interface ShowcaseItem {
  id: string;
  title: string;
  label: string;
  location: string;
  description: string;
  image: string;
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "showcase-wedding",
    title: "JAFFNA WEDDINGS",
    label: "Wedding",
    location: "Point Pedro",
    description:
      "Timeless Tamil wedding ceremonies captured with natural warmth and editorial restraint.",
    image: "/images/wedding-1.jpg",
  },
  {
    id: "showcase-puberty",
    title: "SACRED MILESTONES",
    label: "Puberty Ceremony",
    location: "Jaffna",
    description:
      "Graceful golden-hour portraits preserving family traditions for generations.",
    image: "/images/puberty-4.jpg",
  },
  {
    id: "showcase-temple",
    title: "KOVIL THIRUVIZHA",
    label: "Temple & Festival",
    location: "Point Pedro",
    description:
      "Vibrant sunset chariot processions and atmospheric cultural storytelling.",
    image: "/images/temple-1.jpg",
  },
  {
    id: "showcase-model",
    title: "TWILIGHT PORTRAITS",
    label: "Model Shoot",
    location: "Jaffna Coast",
    description:
      "Editorial lighting and expressive direction under the evening coastal sky.",
    image: "/images/model-2.jpg",
  },
  {
    id: "showcase-birthday",
    title: "FIRST BIRTHDAYS",
    label: "Family & Kids",
    location: "Jaffna",
    description:
      "Candid laughter, milestone cakes, and joyful family celebrations.",
    image: "/images/birthday-3.jpg",
  },
  {
    id: "showcase-maternity",
    title: "GOLDEN MATERNITY",
    label: "Maternity",
    location: "Point Pedro",
    description:
      "Intimate shoreline portraits bathed in soft sunset rim light.",
    image: "/images/maternity-common.jpg",
  },
];

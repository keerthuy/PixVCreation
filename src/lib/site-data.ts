import {
  ABOUT_CONTENT,
  BENTO_SERVICES,
  BentoServiceItem,
  CONTACT_CONTENT,
  FAQ_ITEMS,
  FaqItem,
  HERO_CONTENT,
  SITE_CONFIG,
  SocialLink,
  TESTIMONIALS_CONTENT,
  TestimonialItem,
  WORK_PROJECTS,
  WorkCategory,
  WorkProject,
} from "@/data/content";
import { getSupabaseClient, getSupabaseConfigError } from "./supabase";

export interface ReviewWithRating extends TestimonialItem {
  rating?: number;
}

export interface SiteDataPayload {
  hero: typeof HERO_CONTENT;
  about: typeof ABOUT_CONTENT;
  services: BentoServiceItem[];
  projects: WorkProject[];
  reviews: ReviewWithRating[];
  faq: FaqItem[];
  contact: {
    eyebrow: string;
    heading: string;
    subtext: string;
    whatsappLabel: string;
    phoneDisplay: string;
    phoneDigits: string;
    email: string;
    locationShort: string;
    socials: SocialLink[];
  };
}

const FALLBACK_PAYLOAD: SiteDataPayload = {
  hero: HERO_CONTENT,
  about: ABOUT_CONTENT,
  services: BENTO_SERVICES,
  projects: WORK_PROJECTS,
  reviews: TESTIMONIALS_CONTENT.items.map((item) => ({ ...item, rating: 5 })),
  faq: FAQ_ITEMS,
  contact: {
    ...CONTACT_CONTENT,
    phoneDisplay: SITE_CONFIG.phoneDisplay,
    phoneDigits: SITE_CONFIG.phoneDigits,
    email: SITE_CONFIG.email,
    locationShort: SITE_CONFIG.locationShort,
  },
};

function withTimeout<T>(promise: PromiseLike<T>, ms = 4000): Promise<T> {
  return Promise.race([
    Promise.resolve(promise),
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`Supabase request timed out after ${ms}ms`)), ms)
    ),
  ]);
}

interface RawProjectImage {
  url?: string;
  image_url?: string;
  alt?: string;
  width?: number;
  height?: number;
  is_cover?: boolean;
  sort_order?: number;
}

interface RawProject {
  id: string | number;
  title?: string;
  category?: string;
  year?: string | number;
  location?: string;
  aspect?: "portrait" | "landscape" | "square";
  caption?: string;
  description?: string;
  cover_url?: string;
  project_images?: RawProjectImage[];
}

interface RawReview {
  id: string | number;
  name?: string;
  client?: string;
  occasion?: string;
  rating?: number;
  message?: string;
  quote?: string;
}

interface RawSiteContentRow {
  key: string;
  value: unknown;
}

export async function getSiteData(): Promise<SiteDataPayload> {
  const configError = getSupabaseConfigError();
  if (configError) {
    console.error("[site-data] Using static fallback:", configError);
    return FALLBACK_PAYLOAD;
  }

  try {
    const supabase = getSupabaseClient();

    const [projectsRes, reviewsRes, contentRes] = await Promise.all([
      withTimeout(
        supabase
          .from("projects")
          .select("*, project_images(*)")
          .eq("is_published", true)
          .order("sort_order", { ascending: true })
      ),
      withTimeout(
        supabase
          .from("reviews")
          .select("*")
          .eq("status", "showing")
          .order("created_at", { ascending: false })
      ),
      withTimeout(supabase.from("site_content").select("key, value")),
    ]);

    if (projectsRes.error) {
      console.warn("[site-data] projects fallback:", projectsRes.error.message);
    }
    if (reviewsRes.error) {
      console.warn("[site-data] reviews fallback:", reviewsRes.error.message);
    }
    if (contentRes.error) {
      console.warn("[site-data] site_content fallback:", contentRes.error.message);
    }

    // Map projects + project_images (cover first) and merge with existing static portfolio
    let projects = FALLBACK_PAYLOAD.projects;
    const rawProjects = (projectsRes.data ?? []) as RawProject[];
    if (!projectsRes.error && rawProjects.length > 0) {
      const liveProjects: WorkProject[] = rawProjects.map((p) => {
        const imgs = [...(p.project_images ?? [])].sort((a, b) => {
          if (a.is_cover && !b.is_cover) return -1;
          if (!a.is_cover && b.is_cover) return 1;
          return (a.sort_order ?? 0) - (b.sort_order ?? 0);
        });

        const gallery = imgs
          .map((img) => ({
            src: img.url ?? img.image_url ?? "",
            alt: img.alt ?? p.title ?? "Pix V Creations project",
            width: img.width ?? 1200,
            height: img.height ?? 900,
          }))
          .filter((img) => Boolean(img.src));

        const cover = gallery[0] ?? {
          src: p.cover_url ?? "/images/wedding-3.jpg",
          alt: p.title ?? "Pix V Creations project",
          width: 1200,
          height: 900,
        };

        return {
          id: String(p.id),
          title: p.title ?? "Untitled Project",
          category: (p.category ?? "Weddings & Engagements") as Exclude<
            WorkCategory,
            "All"
          >,
          year: String(p.year ?? "2026"),
          location: p.location ?? "Point Pedro, Jaffna",
          aspect: p.aspect ?? "portrait",
          caption: p.caption ?? p.description ?? "",
          cover,
          gallery: gallery.length > 0 ? gallery : [cover],
        };
      });
      const liveIds = new Set(liveProjects.map((p) => p.id));
      const existing = FALLBACK_PAYLOAD.projects.filter((p) => !liveIds.has(p.id));
      projects = [...liveProjects, ...existing];
    }

    // Map reviews
    let reviews = FALLBACK_PAYLOAD.reviews;
    const rawReviews = (reviewsRes.data ?? []) as RawReview[];
    if (!reviewsRes.error && rawReviews.length > 0) {
      reviews = rawReviews.map((r) => ({
        id: String(r.id),
        client: r.name ?? r.client ?? "Client",
        occasion: r.occasion ?? "Pix V Creations Client",
        quote: r.message ?? r.quote ?? "",
        rating: typeof r.rating === "number" ? r.rating : 5,
      }));
    }

    // Map site_content key/value jsonb
    const contentMap = new Map<string, unknown>();
    const rawContent = (contentRes.data ?? []) as RawSiteContentRow[];
    if (!contentRes.error && rawContent.length > 0) {
      for (const row of rawContent) {
        contentMap.set(row.key, row.value);
      }
    }

    const heroOverride = contentMap.get("hero") as
      | (Partial<typeof HERO_CONTENT> & { subheadline?: string })
      | undefined;
    const aboutOverride = contentMap.get("about") as
      | (Partial<typeof ABOUT_CONTENT> & {
          bio?: string;
          email?: string;
          socials?: Partial<typeof ABOUT_CONTENT.ownerSocials>;
        })
      | undefined;
    const servicesRaw = contentMap.get("services") as
      | BentoServiceItem[]
      | { items?: BentoServiceItem[] }
      | undefined;
    const faqRaw = contentMap.get("faq") as
      | FaqItem[]
      | { items?: FaqItem[] }
      | undefined;
    const contactOverride = contentMap.get("contact") as
      | (Partial<SiteDataPayload["contact"]> & {
          phone?: string;
          location?: string;
          whatsapp?: string;
        })
      | undefined;
    const socialsRaw = contentMap.get("socials") as
      | SocialLink[]
      | Record<string, string>
      | undefined;

    const servicesList = Array.isArray(servicesRaw)
      ? servicesRaw
      : Array.isArray(servicesRaw?.items)
        ? servicesRaw.items
        : [];

    const faqList = Array.isArray(faqRaw)
      ? faqRaw
      : Array.isArray(faqRaw?.items)
        ? faqRaw.items
        : [];

    const ALLOWED_SOCIALS = new Set(["instagram", "facebook", "tiktok"]);
    let socialsList = FALLBACK_PAYLOAD.contact.socials;
    if (Array.isArray(socialsRaw) && socialsRaw.length > 0) {
      const filtered = socialsRaw.filter((s) =>
        ALLOWED_SOCIALS.has(s.label.toLowerCase())
      );
      if (filtered.length > 0) socialsList = filtered;
    } else if (socialsRaw && typeof socialsRaw === "object") {
      const mapped = Object.entries(socialsRaw)
        .filter(
          ([key, href]) =>
            ALLOWED_SOCIALS.has(key.toLowerCase()) &&
            typeof href === "string" &&
            href.trim().length > 0
        )
        .map(([key, href]) => ({
          label: key.toLowerCase() === "tiktok" ? "TikTok" : key.charAt(0).toUpperCase() + key.slice(1),
          href,
          handle: href,
        }));
      if (mapped.length > 0) {
        const hasTikTok = mapped.some(
          (s) => s.label.toLowerCase() === "tiktok"
        );
        if (!hasTikTok) {
          const fallbackTikTok = FALLBACK_PAYLOAD.contact.socials.find(
            (s) => s.label.toLowerCase() === "tiktok"
          );
          if (fallbackTikTok) mapped.push(fallbackTikTok);
        }
        socialsList = mapped;
      }
    }

    const phoneDisplay =
      contactOverride?.phone ??
      contactOverride?.phoneDisplay ??
      FALLBACK_PAYLOAD.contact.phoneDisplay;
    const phoneDigits = (
      contactOverride?.whatsapp ??
      contactOverride?.phoneDigits ??
      phoneDisplay
    ).replace(/\D/g, "");

    return {
      hero: heroOverride
        ? {
            ...HERO_CONTENT,
            ...heroOverride,
            headline: heroOverride.headline?.trim() || HERO_CONTENT.headline,
            subline:
              heroOverride.subheadline?.trim() ||
              heroOverride.subline?.trim() ||
              HERO_CONTENT.subline,
          }
        : HERO_CONTENT,
      about: aboutOverride
        ? {
            ...ABOUT_CONTENT,
            ...aboutOverride,
            ownerName: (aboutOverride.ownerName ?? ABOUT_CONTENT.ownerName).toUpperCase(),
            story:
              aboutOverride.bio?.trim() ||
              aboutOverride.story?.trim() ||
              ABOUT_CONTENT.story,
            ownerEmail:
              aboutOverride.email ??
              aboutOverride.ownerEmail ??
              ABOUT_CONTENT.ownerEmail,
            ownerSocials: aboutOverride.socials
              ? {
                  instagram: aboutOverride.socials.instagram ?? "",
                  facebook: aboutOverride.socials.facebook ?? "",
                  tiktok: aboutOverride.socials.tiktok ?? "",
                  youtube: aboutOverride.socials.youtube ?? "",
                  whatsapp: aboutOverride.socials.whatsapp ?? "",
                }
              : ABOUT_CONTENT.ownerSocials,
          }
        : ABOUT_CONTENT,
      services: servicesList.length > 0 ? servicesList : BENTO_SERVICES,
      projects,
      reviews,
      faq: faqList.length > 0 ? faqList : FAQ_ITEMS,
      contact: {
        ...FALLBACK_PAYLOAD.contact,
        ...(contactOverride ?? {}),
        phoneDisplay,
        phoneDigits: phoneDigits || FALLBACK_PAYLOAD.contact.phoneDigits,
        locationShort:
          contactOverride?.location ??
          contactOverride?.locationShort ??
          FALLBACK_PAYLOAD.contact.locationShort,
        socials: socialsList,
      },
    };
  } catch (err) {
    console.error("[site-data] Unexpected error, using static fallback:", err);
    return FALLBACK_PAYLOAD;
  }
}

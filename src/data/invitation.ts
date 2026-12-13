export interface BabyPhoto {
  id: string;
  src: string;
  alt: string;
  arched?: boolean;
}

export const INVITATION_COPY = {
  eyebrow: "PLEASE JOIN US TO CELEBRATE",
  subheading: "The Christening of",
  childName: "Mandyy",
  keepsakeTitle: "Mandyy's Christening",
  defaultSalutation: "Dear Tita,",
  paragraphs: [
    "I may still be very small, but Mommy and Daddy tell me how cherished I am by the people who love me and you are one of them.",
    "As I prepare for my christening, I would be truly honored to have you as part of this important moment in my life.",
    "With your guidance, prayers, and example, I know I will grow with love and faith.",
  ],
  signOffPrefix: "Love,",
  signOffName: "Mandyy",
  footerCredit: "With love from Mommy, Daddy & Mandyy",
} as const;

export const EVENT_DETAILS = {
  when: "December 27, 2026 (Sunday)",
  whenShort: "DECEMBER 27, 2026",
  time: "11:00 A.M.",
  venueName: "Our Lady of Consolation Parish - Recoletos",
  venueFull: "Our Lady of Consolation Parish - Recoletos, Laray San Roque, Talisay",
  venueShortLines: [
    "Our Lady of Consolation Parish - Recoletos,",
    "Laray San Roque, Talisay",
  ],
  attire: "White",
  googleMapsUrl: "https://maps.app.goo.gl/32i3T1ZnYmZvbi3i9",
  appleMapsUrl:
    "https://maps.apple.com/?q=Our+Lady+of+Consolation+Parish+-+Recoletos,+Laray+San+Roque,+Talisay",
} as const;

export const BABY_PHOTOS: BabyPhoto[] = [
  {
    id: "bear-ears",
    src: "/photos/mandyy-bear-ears.jpg",
    alt: "Smiling baby Mandyy wearing pink bear-ear headband",
    arched: true,
  },
  {
    id: "sleeping",
    src: "/photos/mandyy-sleeping.jpg",
    alt: "Sleeping newborn baby Mandyy in white onesie",
    arched: true,
  },
  {
    id: "laughing",
    src: "/photos/mandyy-laughing.jpg",
    alt: "Laughing baby Mandyy in pink onesie",
    arched: false,
  },
  {
    id: "rainbow-bow",
    src: "/photos/mandyy-rainbow-bow.jpg",
    alt: "Baby Mandyy smiling with pastel rainbow bow",
    arched: false,
  },
];

export function formatKeepsakeSalutation(rawName: string): string {
  const cleaned = rawName.trim().replace(/\s+/g, " ");
  if (!cleaned) return "Dear Tita,";
  const withoutDear = cleaned.replace(/^dear\s+/i, "");
  const hasHonorific = /^(tita|tito|ninang|ninong|lolo|lola|ate|kuya|mr\.?|mrs\.?|ms\.?)\b/i.test(
    withoutDear
  );
  const fullName = hasHonorific ? withoutDear : `Tita ${withoutDear}`;
  return `Dear ${fullName},`;
}

export function formatDisplayName(rawName: string): string {
  const cleaned = rawName.trim().replace(/\s+/g, " ");
  if (!cleaned) return "Tita";
  return cleaned.replace(/^dear\s+/i, "");
}

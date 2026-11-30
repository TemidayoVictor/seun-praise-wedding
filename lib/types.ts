export type ThemeColor = "primary" | "secondary" | "tertiary";

export interface CoupleMember {
  fullName: string;
  firstName: string;
  role: string;
  roleColor: ThemeColor;
  bio: string;
  memoryLabel: string;
  memory: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
}

export interface EventItem {
  id: string;
  icon: string;
  time: string;
  title: string;
  date: string;
  description: string;
  venue: { name: string; address: string };
  mapUrl: string;
  featured?: boolean;
}

export interface ServiceItem {
  number: string;
  title: string;
  by?: string;
  description: string;
  variant?: "default" | "hymn" | "vows" | "final" | "expanded";
  link?: { href: string; label: string };
  hymn?: string;
  subItems?: ServiceSubItem[];
}

export type HymnSection =
  | { type: "verse"; number: number; lines: string[] }
  | { type: "chorus"; label: string; lines: string[] };

export interface Hymn {
  id: number;
  number: string;
  category: "processional" | "congregational";
  categoryLabel: string;
  title: string;
  author: string;
  accent: ThemeColor;
  sections: HymnSection[];
}

export interface ItineraryItem {
  time: string;
  title: string;
  description: string;
  icon: string;
  label: string;
  color: ThemeColor | "muted";
  featured?: boolean;
}

export interface DressCodeItem {
  name: string;
  label: string;
  swatchClass: string;
  textClass: string;
  description: string;
  recommendedFor: string;
  accentColor: ThemeColor;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  featured?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface OfficiatingMinister {
  title: string;
  name: string;
}

export interface ServiceSubItem {
  label: string;
  title: string;
  speaker?: string;
  paragraphs?: string[];
  voices?: { who: string; text: string; response?: string }[];
  note?: string;
}

export interface PhotographySession {
  title: string;
  icon: string;
}
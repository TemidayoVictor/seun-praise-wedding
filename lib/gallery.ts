import type { GalleryItem } from "./types";
import { wedding } from "./wedding";

// Single source of truth — change the hashtags in wedding.ts and the gallery follows.
const hashtag = wedding.hashtags.join(" · ");

export const gallery: GalleryItem[] = [
    { src: "/images/eng1.jpg", alt: "Seun and Praise", caption: hashtag, featured: true },
    { src: "/images/eng2.jpg", alt: "Seun and Praise", caption: hashtag },
    { src: "/images/eng3.jpg", alt: "Seun and Praise", caption: hashtag },
    { src: "/images/eng4.jpg", alt: "Seun and Praise", caption: hashtag },
    { src: "/images/cas1.jpg", alt: "Seun and Praise", caption: hashtag },
    { src: "/images/cas2.jpg", alt: "Seun and Praise", caption: hashtag },
    { src: "/images/cas3.jpg", alt: "Seun and Praise", caption: hashtag },
    { src: "/images/trad1.jpg", alt: "Seun and Praise", caption: hashtag },
    { src: "/images/trad2.jpg", alt: "Seun and Praise", caption: hashtag },
    { src: "/images/trad3.jpg", alt: "Seun and Praise", caption: hashtag },
];
import type { GalleryItem } from "./types";
import { wedding } from "./wedding";

// Single source of truth — change the hashtags in wedding.ts and the gallery follows.
const hashtag = wedding.hashtags.join(" · ");

export const gallery: GalleryItem[] = [
    { src: "/images/eng1.jpg", alt: "Oluwaseun and Oluwakiteni at their engagement", caption: hashtag, featured: true },
    { src: "/images/eng2.jpg", alt: "The ring — the covenant promise", caption: hashtag },
    { src: "/images/eng3.jpg", alt: "Laughter during the engagement shoot", caption: hashtag },
    { src: "/images/eng4.jpg", alt: "Quiet moment together", caption: hashtag },
    { src: "/images/cas1.jpg", alt: "Wedding stationery with olive leaf seal and wax monogram", caption: hashtag },
    { src: "/images/cas2.jpg", alt: "Candid moment, casual shoot", caption: hashtag },
    { src: "/images/cas3.jpg", alt: "Casual portrait, golden hour", caption: hashtag },
    { src: "/images/trad1.jpg", alt: "Traditional engagement attire", caption: hashtag },
    { src: "/images/trad2.jpg", alt: "Traditional rites with family", caption: hashtag },
    { src: "/images/trad3.jpg", alt: "Cultural heritage celebration", caption: hashtag },
];
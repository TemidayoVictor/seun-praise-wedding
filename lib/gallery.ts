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
    { src: "/images/pro1.jpeg", alt: "The proposal moment", caption: hashtag },
    { src: "/images/pro2.jpeg", alt: "The moment she said yes", caption: hashtag },
    { src: "/images/pro3.jpeg", alt: "Celebration after the proposal", caption: hashtag },
    { src: "/images/pro4.jpeg", alt: "Joy in the moment", caption: hashtag },
    { src: "/images/pro5.jpeg", alt: "The ring reveal", caption: hashtag },
    { src: "/images/pro6.jpeg", alt: "Embracing after the proposal", caption: hashtag },
    { src: "/images/pro7.jpeg", alt: "Tears of joy", caption: hashtag },
    { src: "/images/pro8.jpeg", alt: "Together, newly engaged", caption: hashtag },
    { src: "/images/pro9.jpeg", alt: "Closing shot, newly engaged", caption: hashtag },
];
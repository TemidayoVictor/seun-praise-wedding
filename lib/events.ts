import type { EventItem } from "./types";

export const events: EventItem[] = [
    {
        id: "engagement",
        icon: "diversity_1",
        time: "08:00 AM WAT",
        title: "Traditional Engagement",
        date: "Saturday, 12 December 2026",
        description:
            "The vibrant traditional rites, joyful prostrations, bridal proposal, and joining of our two families in heritage and prayer.",
        venue: {
            name: "Caleb International School Hall",
            address: "Kayode Odusola Crescent, Off CMD/Magodo Road, Ikosi GRA, Lagos.",
        },
        mapUrl:
            "https://maps.google.com/?q=Caleb+International+School+Magodo+Ikosi+Lagos",
    },
    {
        id: "matrimony",
        icon: "church",
        time: "11:00 AM WAT",
        title: "Holy Matrimony",
        date: "Saturday, 12 December 2026",
        description:
            "The sacred covenant exchange, exchange of rings, worship, scriptural charge, and the covenant blessing of the couple.",
        venue: {
            name: "Mercy of Christ Evangelical Ministry",
            address: "9 Oshikomaya Street, Ikosi Ketu, Lagos.",
        },
        mapUrl:
            "https://maps.google.com/?q=Mercy+of+Christ+Evangelical+Ministry+Ikosi+Ketu+Lagos",
        featured: true,
    },
    {
        id: "reception",
        icon: "celebration",
        time: "01:00 PM WAT",
        title: "Wedding Reception",
        date: "Saturday, 12 December 2026",
        description:
            "A grand celebratory banquet, cutting of the cake, couple's first dance, cheerful toasts, and joyful fellowship.",
        venue: {
            name: "Caleb International School Hall",
            address: "Kayode Odusola Crescent, Off CMD/Magodo Road, Ikosi GRA, Lagos.",
        },
        mapUrl:
            "https://maps.google.com/?q=Caleb+International+School+Magodo+Ikosi+Lagos",
    },
];

export const eventVenueSummary = {
    title: "Ikosi GRA & Ikosi Ketu, Lagos State",
    copyAddress:
        "Caleb International School Hall, Kayode Odusola Crescent, Off CMD/Magodo Road, Ikosi GRA, Lagos.",
};
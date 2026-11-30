import type { ItineraryItem } from "./types";

export const itinerary: ItineraryItem[] = [
    { time: "08:00 AM", title: "Traditional Rites", description: "Engagement ceremony & family welcoming at Caleb Hall.", icon: "family_restroom", label: "Family Unity", color: "secondary" },
    { time: "11:00 AM", title: "Holy Matrimony", description: "Solemn church vows & blessing at Mercy of Christ Ministry.", icon: "church", label: "Covenant Service", color: "primary", featured: true },
    { time: "12:30 PM", title: "Portraits & Transit", description: "Official family photos and smooth transit to the reception hall.", icon: "photo_camera", label: "Keepsake Moments", color: "tertiary" },
    { time: "01:00 PM", title: "Grand Reception", description: "Banquet feast, cake cutting, dances, and heartfelt toasts.", icon: "celebration", label: "Joyful Banquet", color: "secondary" },
    { time: "05:30 PM", title: "Couple Send-Off", description: "Final farewells, closing blessings, and newlywed departure.", icon: "favorite", label: "Love & Light", color: "muted" },
];
import type { DressCodeItem } from "./types";

export const dressCode: DressCodeItem[] = [
    {
        name: "Sage Green",
        label: "Primary Tone",
        swatchClass: "bg-primary",
        textClass: "text-on-primary",
        description: "Symbol of flourishing life, renewed covenants, and natural elegance.",
        recommendedFor: "Traditional Aso-Ebi attire, agbada trims, bridesmaids, and formal day suits.",
        accentColor: "primary",
    },
    {
        name: "Lilac / Lavender",
        label: "Accent Tone",
        swatchClass: "bg-secondary",
        textClass: "text-on-secondary",
        description: "A whisper of tender romance, devotion, and regal spiritual joy.",
        recommendedFor: "Gele head-ties, fili caps, floral boutonnieres, elegant evening gowns, and silk ties.",
        accentColor: "secondary",
    },
    // {
    //     name: "Champagne & Ivory",
    //     label: "Harmonious Neutral",
    //     swatchClass: "bg-[#DFD3BD]",
    //     textClass: "text-on-background",
    //     description: "Understated nobility, purity of purpose, and refined warmth.",
    //     recommendedFor: "Base fabrics, lace textures, metallic jewelry, cuff links, and complementary wraps.",
    //     accentColor: "tertiary",
    // },
];
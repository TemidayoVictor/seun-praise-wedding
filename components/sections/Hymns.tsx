"use client";
import { useMemo, useState } from "react";
import { hymns as allHymns } from "@/lib/hymns";
import type { Hymn, ThemeColor } from "@/lib/types";

const CATEGORIES = [
    { value: "all", label: "All Hymns" },
    { value: "processional", label: "Processional" },
    { value: "adoration", label: "Adoration" },
    { value: "praise", label: "Praise" },
] as const;

type CategoryValue = (typeof CATEGORIES)[number]["value"];

const FONT_STEPS = [
    { size: "15px", lineHeight: "24px" },
    { size: "17px", lineHeight: "28px" },
    { size: "20px", lineHeight: "32px" },
    { size: "23px", lineHeight: "36px" },
];

const accentBorder: Record<ThemeColor, string> = {
    primary: "border-primary",
    secondary: "border-secondary",
    tertiary: "border-tertiary",
};
const accentText: Record<ThemeColor, string> = {
    primary: "text-primary",
    secondary: "text-secondary",
    tertiary: "text-tertiary",
};

function HymnCard({ hymn, fontSize, lineHeight }: { hymn: Hymn; fontSize: string; lineHeight: string }) {
    return (
        <article className={`bg-surface-porcelain rounded-xl p-space-lg sm:p-space-xl shadow-sm border-l-4 ${accentBorder[hymn.accent]}`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-space-md mb-space-md border-b border-gold-border/20">
                <div>
                    <span className={`font-label-md text-label-md uppercase tracking-widest font-semibold ${accentText[hymn.accent]}`}>
                        Hymn {hymn.number} • {hymn.categoryLabel}
                    </span>
                    <h3 className="font-headline-md text-headline-md text-on-surface">{hymn.title}</h3>
                </div>
                <span className="font-body-sm text-body-sm text-text-muted italic mt-1 sm:mt-0">{hymn.author}</span>
            </div>
            <div className="space-y-space-md font-hymn-verse text-on-surface" style={{ fontSize, lineHeight }}>
                {hymn.sections.map((section, idx) => {
                    if (section.type === "chorus") {
                        return (
                            <div key={idx} className={`bg-surface-ivory p-space-md rounded-lg border-l-2 ${accentBorder[hymn.accent]}`}>
                                <p className={`font-script-accent text-headline-sm mb-1 ${accentText[hymn.accent]}`}>{section.label}</p>
                                {section.lines.map((line, i) => (
                                    <p key={i} className="font-medium italic">{line}</p>
                                ))}
                            </div>
                        );
                    }
                    return (
                        <div key={idx}>
                            <p className={`font-semibold mb-1 ${accentText[hymn.accent]}`}>{section.number}.</p>
                            {section.lines.map((line, i) => (
                                <p key={i}>{line}</p>
                            ))}
                        </div>
                    );
                })}
            </div>
        </article>
    );
}

export function Hymns() {
    const [category, setCategory] = useState<CategoryValue>("all");
    const [search, setSearch] = useState("");
    const [fontStep, setFontStep] = useState(1);

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return allHymns.filter((hymn) => {
            if (category !== "all" && hymn.category !== category) return false;
            if (!q) return true;
            if (hymn.title.toLowerCase().includes(q)) return true;
            return hymn.sections.some((s) => s.lines.some((l) => l.toLowerCase().includes(q)));
        });
    }, [category, search]);

    const { size: fontSize, lineHeight } = FONT_STEPS[fontStep];

    return (
        <section id="hymns" className="w-full bg-surface-ivory py-space-2xl">
            <div className="max-w-[1120px] mx-auto px-margin lg:px-margin-desktop">
                <div className="text-center max-w-2xl mx-auto mb-space-xl">
                    <span className="font-label-lg text-label-lg uppercase tracking-widest text-primary">
                        Sacred Worship
                    </span>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-xs mb-space-sm">
                        Church Hymns &amp; Worship
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                        Optimized for congregational reading and singing along seamlessly during the Holy Matrimony ceremony.
                    </p>
                </div>

                <div className="bg-surface-porcelain p-space-md rounded-xl shadow-sm mb-space-xl flex flex-col md:flex-row items-center justify-between gap-space-md">
                    <div className="flex flex-wrap items-center gap-space-xs w-full md:w-auto">
                        {CATEGORIES.map((c) => (
                            <button
                                key={c.value}
                                type="button"
                                onClick={() => setCategory(c.value)}
                                className={`px-3 py-1 rounded text-label-md font-label-md uppercase tracking-wider transition-colors ${category === c.value
                                        ? "bg-primary text-on-primary shadow-sm"
                                        : "bg-surface-ivory text-on-surface hover:bg-surface-container"
                                    }`}
                            >
                                {c.label}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-space-md w-full md:w-auto justify-between">
                        <div className="flex items-center bg-surface-ivory px-2 py-1 rounded text-text-muted">
                            <span className="font-label-md text-label-md uppercase mr-2">Text:</span>
                            <button type="button" onClick={() => setFontStep((s) => Math.max(0, s - 1))} className="px-2 py-0.5 hover:text-primary font-bold">A-</button>
                            <span className="text-gold-border">|</span>
                            <button type="button" onClick={() => setFontStep(1)} className="px-2 py-0.5 hover:text-primary font-bold">A</button>
                            <span className="text-gold-border">|</span>
                            <button type="button" onClick={() => setFontStep((s) => Math.min(FONT_STEPS.length - 1, s + 1))} className="px-2 py-0.5 hover:text-primary font-bold">A+</button>
                        </div>
                        <div className="relative flex-1 md:w-48">
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search hymn lyrics..."
                                className="w-full bg-surface-ivory text-body-sm font-body-sm px-space-sm py-1.5 rounded focus:outline-none focus:ring-1 focus:ring-primary text-on-surface placeholder:text-text-muted/60"
                            />
                            <span className="material-symbols-outlined absolute right-2 top-2 text-[18px] text-text-muted pointer-events-none">search</span>
                        </div>
                    </div>
                </div>

                <div className="space-y-space-xl">
                    {filtered.length === 0 ? (
                        <p className="text-center text-text-muted font-body-md py-space-xl">
                            No hymns match &ldquo;{search}&rdquo;.
                        </p>
                    ) : (
                        filtered.map((hymn) => (
                            <HymnCard key={hymn.id} hymn={hymn} fontSize={fontSize} lineHeight={lineHeight} />
                        ))
                    )}
                </div>
            </div>
        </section>
    );
}
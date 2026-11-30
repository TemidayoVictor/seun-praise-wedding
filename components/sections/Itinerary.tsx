import { itinerary } from "@/lib/itinerary";

const colorMap: Record<string, { text: string; icon: string; border?: string; shadow?: string }> = {
    primary: { text: "text-primary", icon: "text-primary", border: "border-t-2 border-primary", shadow: "shadow-md" },
    secondary: { text: "text-secondary", icon: "text-secondary" },
    tertiary: { text: "text-tertiary", icon: "text-tertiary" },
    muted: { text: "text-text-muted", icon: "text-text-muted" },
};

export function Itinerary() {
    return (
        <section id="itinerary" className="w-full bg-surface py-space-2xl">
            <div className="max-w-[1120px] mx-auto px-margin lg:px-margin-desktop">
                <div className="text-center max-w-xl mx-auto mb-space-2xl">
                    <span className="font-label-lg text-label-lg uppercase tracking-widest text-tertiary">
                        Schedule of the Day
                    </span>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-xs mb-space-sm">
                        Day&apos;s Itinerary
                    </h2>
                    <div className="w-16 h-px bg-gold-border mx-auto" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-space-md">
                    {itinerary.map((item, idx) => {
                        const colors = colorMap[item.color] ?? colorMap.muted;
                        return (
                            <div
                                key={idx}
                                className={`bg-surface-porcelain p-space-md rounded-xl flex flex-col justify-between ${item.featured ? `${colors.shadow} ${colors.border}` : "shadow-sm"
                                    }`}
                            >
                                <div>
                                    <span className={`font-label-md text-label-md uppercase tracking-wider font-bold ${colors.text}`}>
                                        {item.time}
                                    </span>
                                    <h4 className="font-headline-sm text-headline-sm text-on-surface mt-1 mb-2">{item.title}</h4>
                                    <p className="font-body-sm text-body-sm text-text-muted">{item.description}</p>
                                </div>
                                <div className={`pt-space-md flex items-center gap-1 ${colors.icon}`}>
                                    <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                                    <span className="font-label-md text-label-md uppercase">{item.label}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
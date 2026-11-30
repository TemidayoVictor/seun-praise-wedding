import { dressCode } from "@/lib/dress-code";
import type { ThemeColor } from "@/lib/types";

const accentText: Record<ThemeColor, string> = {
    primary: "text-primary",
    secondary: "text-secondary",
    tertiary: "text-tertiary",
};

export function DressCode() {
    return (
        <section id="dresscode" className="w-full bg-surface-ivory py-space-2xl">
            <div className="max-w-[1120px] mx-auto px-margin lg:px-margin-desktop">
                <div className="text-center max-w-xl mx-auto mb-space-2xl">
                    <span className="font-label-lg text-label-lg uppercase tracking-widest text-primary">
                        Guest Attire Guidance
                    </span>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-xs mb-space-sm">
                        Colours of the Day
                    </h2>
                    <div className="w-16 h-px bg-gold-border mx-auto mb-space-md" />
                    <p className="font-body-md text-body-md text-on-surface-variant">
                        We warmly invite our esteemed family and friends to celebrate with us in our joyful wedding palette.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-desktop mb-space-xl max-w-4xl mx-auto">
                    {dressCode.map((item) => (
                        <div key={item.name} className="bg-surface-porcelain rounded-xl overflow-hidden shadow-sm flex flex-col">
                            <div className={`h-40 p-space-md flex flex-col justify-end ${item.swatchClass} ${item.textClass}`}>
                                <span className="font-label-md text-label-md uppercase tracking-widest opacity-80">{item.label}</span>
                                <span className="font-headline-sm text-headline-sm">{item.name}</span>
                            </div>
                            <div className="p-space-lg flex-1">
                                <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">{item.description}</p>
                                <div className="bg-surface-ivory p-space-sm rounded-lg">
                                    <span className={`font-label-md text-label-md uppercase tracking-wider font-bold block mb-1 ${accentText[item.accentColor]}`}>
                                        Recommended For
                                    </span>
                                    <p className="font-body-sm text-body-sm text-text-muted">{item.recommendedFor}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="bg-surface-porcelain p-space-lg rounded-xl shadow-sm text-center max-w-2xl mx-auto flex items-center justify-center gap-space-md">
                    <span className="material-symbols-outlined text-primary text-[28px]">apparel</span>
                    <div className="text-left">
                        <h4 className="font-headline-sm text-headline-sm text-on-surface">Dress Code Specification</h4>
                        <p className="font-body-sm text-body-sm text-text-muted">
                            Smart Formal / Traditional Nigerian Elegance (Aso-Ebi). Modest church attire is requested during the Holy Matrimony service.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
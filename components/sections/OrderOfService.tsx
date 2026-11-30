import { serviceItems } from "@/lib/services";
import { PrintButton } from "@/components/UI/PrintButton";

const itemVariants = {
    default: { dot: "bg-primary/10 text-primary", title: "text-on-surface", container: "" },
    hymn: { dot: "bg-primary text-on-primary", title: "text-primary", container: "bg-sage-subtle/50 px-space-sm rounded-lg" },
    vows: { dot: "bg-secondary text-on-secondary", title: "text-on-surface", container: "bg-surface-ivory/60 px-space-sm rounded-lg" },
    final: { dot: "bg-primary text-on-primary", title: "text-primary", container: "" },
};

export function OrderOfService() {
    return (
        <section id="service" className="w-full bg-surface py-space-2xl">
            <div className="max-w-[1120px] mx-auto px-margin lg:px-margin-desktop">
                <div className="text-center max-w-2xl mx-auto mb-space-xl">
                    <span className="font-label-lg text-label-lg uppercase tracking-widest text-primary">
                        Solemnization Liturgy
                    </span>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-xs mb-space-sm">
                        The Order of Service
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
                        A sacred celebration of love, faith, and God&apos;s holy covenant at Mercy of Christ Evangelical Ministry.
                    </p>
                    <div className="inline-flex flex-wrap items-center justify-center gap-space-sm bg-surface-ivory px-space-md py-space-xs rounded-full shadow-sm">
                        <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                        <span className="font-label-md text-label-md uppercase tracking-wider text-on-surface">
                            Official Digital Church Keepsake
                        </span>
                        <PrintButton />
                    </div>
                </div>

                <div className="bg-surface-porcelain rounded-xl p-space-lg sm:p-space-xl shadow-sm max-w-3xl mx-auto">
                    <div className="divide-y divide-gold-border/20">
                        {serviceItems.map((item) => {
                            const variant = itemVariants[item.variant ?? "default"];
                            return (
                                <div key={item.number} className={`py-space-md flex items-start gap-space-md ${variant.container}`}>
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-headline-sm text-headline-sm ${variant.dot}`}>
                                        {item.number}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                                            <h4 className={`font-headline-sm text-headline-sm ${variant.title}`}>{item.title}</h4>
                                            {item.link ? (
                                                <a href={item.link.href}
                                                    className="font-label-md text-label-md uppercase tracking-wider text-primary font-bold hover:underline inline-flex items-center gap-1">
                                                    <span>{item.link.label}</span>
                                                    <span className="material-symbols-outlined text-[14px]">arrow_downward</span>
                                                </a>
                                            ) : (
                                                item.by && (
                                                    <span className="font-label-md text-label-md uppercase tracking-wider text-tertiary">
                                                        {item.by}
                                                    </span>
                                                )
                                            )}
                                        </div>
                                        <p className={`mt-1 ${item.variant === "hymn" ? "font-body-md text-body-md text-on-surface font-medium" : "font-body-sm text-body-sm text-text-muted"}`}>
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
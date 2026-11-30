import { serviceItems, officiatingMinisters, photographySessions } from "@/lib/services";
import { PrintButton } from "@/components/UI/PrintButton";
import type { ServiceSubItem } from "@/lib/types";

const itemVariants = {
    default: { dot: "bg-primary/10 text-primary", title: "text-on-surface", container: "" },
    hymn: { dot: "bg-primary text-on-primary", title: "text-primary", container: "bg-sage-subtle/50 px-space-sm rounded-lg" },
    vows: { dot: "bg-secondary text-on-secondary", title: "text-on-surface", container: "bg-surface-ivory/60 px-space-sm rounded-lg" },
    final: { dot: "bg-primary text-on-primary", title: "text-primary", container: "" },
    expanded: { dot: "bg-secondary text-on-secondary", title: "text-secondary", container: "" },
};

function SubItem({ item }: { item: ServiceSubItem }) {
    return (
        <div className="py-space-md border-b border-gold-border/20 last:border-b-0 first:pt-0">
            <div className="flex items-start gap-space-sm mb-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-label-md text-label-md font-semibold shrink-0">
                    {item.label}
                </span>
                <h5 className="font-headline-sm text-headline-sm text-on-surface pt-0.5">{item.title}</h5>
            </div>
            {item.speaker && (
                <p className="font-label-md text-label-md uppercase tracking-wider text-tertiary mb-2 ml-9">
                    {item.speaker}
                </p>
            )}
            {item.note && (
                <p className="font-body-sm text-body-sm italic text-text-muted mb-2 ml-9">
                    ({item.note})
                </p>
            )}
            {item.paragraphs && (
                <div className="space-y-space-sm ml-9 font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    {item.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
                </div>
            )}
            {item.voices && (
                <div className="space-y-space-sm ml-9 mt-2">
                    {item.voices.map((v, i) => (
                        <div key={i} className="bg-surface-porcelain p-space-sm rounded-lg border-l-2 border-secondary">
                            <p className="font-label-md text-label-md uppercase tracking-wider text-secondary mb-1">
                                {v.who}
                            </p>
                            <p className="font-body-sm text-body-sm text-on-surface italic">&ldquo;{v.text}&rdquo;</p>
                            {v.response && (
                                <p className="font-body-sm text-body-sm text-primary font-semibold mt-2">
                                    Response: <span className="italic">&ldquo;{v.response}&rdquo;</span>
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export function OrderOfService() {
    return (
        <section id="service" className="w-full bg-surface py-space-2xl">
            <div className="max-w-[1120px] mx-auto px-margin lg:px-margin-desktop">
                {/* Header */}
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
                    <div className="inline-flex flex-wrap items-center justify-center gap-space-sm bg-surface-ivory px-space-md py-space-xs rounded-full shadow-sm no-print">
                        <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                        <span className="font-label-md text-label-md uppercase tracking-wider text-on-surface">
                            Official Digital Church Keepsake
                        </span>
                        <PrintButton />
                    </div>
                </div>

                {/* Officiating Ministers */}
                <div className="bg-surface-porcelain rounded-xl p-space-lg sm:p-space-xl shadow-sm max-w-3xl mx-auto mb-space-xl">
                    <div className="text-center mb-space-md">
                        <span className="font-label-md text-label-md uppercase tracking-widest text-tertiary">
                            Officiating Ministers
                        </span>
                        <div className="w-12 h-px bg-gold-border mx-auto mt-2" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-space-lg gap-y-space-sm">
                        {officiatingMinisters.map((m, i) => (
                            <div key={i} className="flex items-start gap-space-sm py-1.5">
                                <span className="w-7 h-7 rounded-full bg-primary/10 text-primary font-label-md text-label-md font-semibold flex items-center justify-center shrink-0 mt-0.5">
                                    {i + 1}
                                </span>
                                <div>
                                    <p className="font-label-md text-label-md uppercase tracking-wider text-text-muted">
                                        {m.title}
                                    </p>
                                    <p className="font-body-md text-body-md text-on-surface font-semibold">
                                        {m.name}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Main Timeline */}
                <div className="bg-surface-porcelain rounded-xl p-space-lg sm:p-space-xl shadow-sm max-w-3xl mx-auto">
                    <div className="divide-y divide-gold-border/20">
                        {serviceItems.map((item) => {
                            const variant = itemVariants[item.variant ?? "default"];
                            const isExpanded = item.variant === "expanded";

                            if (isExpanded) {
                                return (
                                    <details key={item.number} open className="py-space-md group">
                                        <summary className="flex items-start gap-space-md cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-headline-sm text-headline-sm ${variant.dot}`}>
                                                {item.number}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                                                    <h4 className={`font-headline-sm text-headline-sm ${variant.title}`}>
                                                        {item.title}
                                                    </h4>
                                                    <span className="font-label-md text-label-md uppercase tracking-wider text-tertiary flex items-center gap-1">
                                                        {item.by}
                                                        <span className="material-symbols-outlined text-[16px] transition-transform group-open:rotate-180 no-print">
                                                            expand_more
                                                        </span>
                                                    </span>
                                                </div>
                                                <p className="font-body-sm text-body-sm text-text-muted mt-1">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </summary>
                                        {item.subItems && (
                                            <div className="mt-space-md sm:ml-[52px] bg-surface-ivory/40 rounded-lg p-space-md sm:p-space-lg">
                                                {item.subItems.map((sub) => (
                                                    <SubItem key={sub.label} item={sub} />
                                                ))}
                                            </div>
                                        )}
                                    </details>
                                );
                            }

                            return (
                                <div key={item.number} className={`py-space-md flex items-start gap-space-md ${variant.container}`}>
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-headline-sm text-headline-sm ${variant.dot}`}>
                                        {item.number}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                                            <h4 className={`font-headline-sm text-headline-sm ${variant.title}`}>
                                                {item.title}
                                            </h4>
                                            {item.by && (
                                                <span className="font-label-md text-label-md uppercase tracking-wider text-tertiary">
                                                    {item.by}
                                                </span>
                                            )}
                                        </div>
                                        {item.hymn && (
                                            <p className="font-body-md text-body-md text-on-surface font-medium mt-1">
                                                &ldquo;{item.hymn}&rdquo;
                                            </p>
                                        )}
                                        <p className="font-body-sm text-body-sm text-text-muted mt-1">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Order of Photograph */}
                <div className="bg-surface-porcelain rounded-xl p-space-lg sm:p-space-xl shadow-sm max-w-3xl mx-auto mt-space-xl">
                    <div className="text-center mb-space-md">
                        <span className="font-label-md text-label-md uppercase tracking-widest text-secondary">
                            Order of Photograph
                        </span>
                        <div className="w-12 h-px bg-gold-border mx-auto mt-2" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                        {photographySessions.map((session, i) => (
                            <div key={i} className="flex items-center gap-space-sm bg-surface-ivory p-space-sm rounded-lg">
                                <span className="material-symbols-outlined text-primary text-[24px]">
                                    {session.icon}
                                </span>
                                <p className="font-body-sm text-body-sm text-on-surface">
                                    {session.title}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
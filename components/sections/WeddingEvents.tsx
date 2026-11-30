import Image from "next/image";
import { events, eventVenueSummary } from "@/lib/events";
import { wedding } from "@/lib/wedding";
import { CopyButton } from "@/components/UI/CopyButton";

export function WeddingEvents() {
    return (
        <section id="events" className="w-full bg-surface-ivory py-space-2xl">
            <div className="max-w-[1120px] mx-auto px-margin lg:px-margin-desktop">
                <div className="text-center max-w-xl mx-auto mb-space-2xl">
                    <span className="font-label-lg text-label-lg uppercase tracking-widest text-tertiary">
                        Celebration Details
                    </span>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-xs mb-space-sm">
                        Wedding Events &amp; Locations
                    </h2>
                    <div className="w-16 h-px bg-gold-border mx-auto" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-desktop">
                    {events.map((event) => (
                        <div
                            key={event.id}
                            className={`bg-surface-porcelain rounded-xl p-space-xl flex flex-col justify-between relative transition-transform duration-300 hover:-translate-y-1 ${event.featured ? "shadow-md" : "shadow-sm"
                                }`}
                        >
                            {event.featured && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-3 py-0.5 rounded-full font-label-md text-label-md uppercase tracking-widest shadow-sm">
                                    Solemn Service
                                </div>
                            )}
                            <div>
                                <div
                                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-space-md shadow-sm ${event.featured ? "bg-primary-container text-on-primary" : "bg-surface-ivory text-primary"
                                        }`}
                                >
                                    <span className="material-symbols-outlined text-[24px]">{event.icon}</span>
                                </div>
                                <span
                                    className={`font-label-md text-label-md uppercase tracking-wider font-semibold block mb-1 ${event.featured ? "text-primary" : "text-secondary"
                                        }`}
                                >
                                    {event.time}
                                </span>
                                <h3 className="font-headline-sm text-headline-sm text-on-surface mb-space-xs">
                                    {event.title}
                                </h3>
                                <p className="font-body-sm text-body-sm text-tertiary font-medium mb-space-md">
                                    {event.date}
                                </p>
                                <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
                                    {event.description}
                                </p>
                                <div className="bg-surface-ivory p-space-sm rounded-lg mb-space-md">
                                    <span className="font-label-md text-label-md uppercase tracking-wider text-text-muted block mb-1">
                                        Venue
                                    </span>
                                    <p className="font-body-sm text-body-sm text-on-surface font-medium">{event.venue.name}</p>
                                    <p className="font-body-sm text-body-sm text-text-muted">{event.venue.address}</p>
                                </div>
                            </div>
                            <a
                                href={event.mapUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center justify-center gap-space-xs w-full py-space-xs rounded-lg font-label-lg text-label-lg uppercase tracking-wider transition-colors ${event.featured
                                    ? "bg-primary-container text-on-primary hover:bg-primary shadow-sm"
                                    : "bg-surface-ivory text-primary hover:bg-primary hover:text-on-primary"
                                    }`}
                            >
                                <span className="material-symbols-outlined text-[18px]">near_me</span>
                                <span>Get Directions</span>
                            </a>
                        </div>
                    ))}
                </div>

                <div className="mt-space-xl bg-surface-porcelain rounded-xl p-space-md shadow-sm">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md mb-space-sm px-space-xs">
                        <div>
                            <span className="font-label-md text-label-md uppercase tracking-wider text-tertiary">
                                Venue Coordinates
                            </span>
                            <h4 className="font-headline-sm text-headline-sm text-on-surface">
                                {eventVenueSummary.title}
                            </h4>
                        </div>
                        <CopyButton
                            value={eventVenueSummary.copyAddress}
                            defaultLabel="Copy Reception Address"
                            className="inline-flex items-center gap-space-xs px-space-sm py-1 rounded bg-surface-ivory text-on-surface-variant hover:text-primary font-label-md text-label-md uppercase tracking-wider transition-colors"
                        />
                    </div>
                    <div className="relative w-full h-64 rounded-lg shadow-inner overflow-hidden bg-surface-container">
                        <Image
                            src={wedding.images.map}
                            alt="Map of Ikosi GRA & Ikosi Ketu, Lagos State"
                            fill
                            sizes="(min-width: 1120px) 1120px, 100vw"
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
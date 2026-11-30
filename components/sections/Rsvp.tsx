import Image from "next/image";
import { wedding } from "@/lib/wedding";

export function Rsvp() {
    const contacts = [
        { accent: "secondary" as const, label: "Bride's Team", member: wedding.couple.bride, image: wedding.images.bride },
        { accent: "primary" as const, label: "Groom's Team", member: wedding.couple.groom, image: wedding.images.groom },
    ];

    return (
        <section id="rsvp" className="w-full bg-surface py-space-2xl">
            <div className="max-w-[1120px] mx-auto px-margin lg:px-margin-desktop">
                {/* Header */}
                <div className="text-center max-w-xl mx-auto mb-space-2xl">
                    <span className="font-label-lg text-label-lg uppercase tracking-widest text-secondary">
                        Join Our Celebration
                    </span>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-xs mb-space-sm">
                        RSVP &amp; Enquiries
                    </h2>
                    <div className="w-16 h-px bg-gold-border mx-auto mb-space-md" />
                    <p className="font-body-md text-body-md text-on-surface-variant">
                        Kindly confirm your presence to assist us in making thoughtful arrangements for your comfort.
                    </p>
                </div>

                {/* Deadline banner — now prominent */}
                <div className="max-w-2xl mx-auto bg-surface-porcelain rounded-xl p-space-lg shadow-sm border-t-4 border-secondary text-center mb-space-xl">
                    <span className="material-symbols-outlined text-secondary text-[28px]">event_available</span>
                    <span className="font-label-md text-label-md uppercase tracking-widest text-secondary block mt-space-xs mb-1">
                        Kindly Respond By
                    </span>
                    <p className="font-script-accent text-script-accent text-secondary mb-space-xs">
                        {wedding.rsvpDeadline}
                    </p>
                    <p className="font-body-sm text-body-sm text-text-muted italic">
                        This helps us reserve a seat and prepare a warm welcome for you.
                    </p>
                </div>

                {/* Contact cards — centered, side-by-side, richer */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-desktop max-w-4xl mx-auto">
                    {contacts.map(({ accent, label, member, image }) => {
                        const isPrimary = accent === "primary";
                        const ringColor = isPrimary ? "border-primary/30" : "border-secondary/30";
                        const badgeColor = isPrimary ? "text-primary" : "text-secondary";
                        const btnClass = isPrimary
                            ? "bg-primary text-on-primary hover:bg-primary-container"
                            : "bg-secondary text-on-secondary hover:bg-on-secondary-container";
                        const iconBtnClass = isPrimary
                            ? "text-primary hover:bg-primary hover:text-on-primary"
                            : "text-secondary hover:bg-secondary hover:text-on-secondary";

                        return (
                            <div key={member.fullName} className="bg-surface-porcelain rounded-xl p-space-xl shadow-sm flex flex-col">
                                <div className="flex items-center gap-space-md mb-space-lg pb-space-md border-b border-gold-border/20">
                                    <div className={`w-16 h-16 rounded-full overflow-hidden border-2 ${ringColor} relative shrink-0 bg-surface-container`}>
                                        <Image
                                            src={image}
                                            alt={member.fullName}
                                            fill
                                            sizes="64px"
                                            className="object-cover"
                                        />
                                    </div>
                                    <div>
                                        <span className={`font-label-md text-label-md uppercase tracking-widest block mb-1 ${badgeColor}`}>
                                            {label}
                                        </span>
                                        <h4 className="font-headline-sm text-headline-sm text-on-surface">
                                            {member.fullName}
                                        </h4>
                                    </div>
                                </div>

                                <div className="mb-space-lg">
                                    <span className="font-label-md text-label-md uppercase tracking-wider text-text-muted block mb-1">
                                        Direct Line
                                    </span>
                                    <p className="font-body-lg text-body-lg text-on-surface font-medium">
                                        {member.phoneDisplay}
                                    </p>
                                </div>

                                <div className="flex items-center gap-space-sm mt-auto">
                                    <a
                                        href={`https://wa.me/${member.whatsapp}?text=${encodeURIComponent(`Hello ${member.firstName}, congratulations! I am confirming my wedding attendance.`)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`flex-1 inline-flex items-center justify-center gap-space-xs py-space-sm rounded-lg font-label-lg text-label-lg uppercase tracking-wider transition-colors shadow-sm ${btnClass}`}
                                    >
                                        <span className="material-symbols-outlined text-[18px]">chat</span>
                                        <span>WhatsApp</span>
                                    </a>
                                    <a
                                        href={`tel:${member.phone}`}
                                        aria-label={`Call ${member.fullName}`}
                                        className={`inline-flex items-center justify-center px-space-md py-space-sm rounded-lg bg-surface-ivory font-label-lg text-label-lg uppercase transition-colors ${iconBtnClass}`}
                                    >
                                        <span className="material-symbols-outlined text-[18px]">call</span>
                                    </a>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Closing script */}
                <div className="text-center mt-space-xl">
                    <div className="flex items-center justify-center gap-space-sm mb-space-sm">
                        <span className="w-8 h-px bg-gold-border" />
                        <span className="material-symbols-outlined text-tertiary text-[16px]">favorite</span>
                        <span className="w-8 h-px bg-gold-border" />
                    </div>
                    <p className="font-script-accent text-script-accent text-tertiary">
                        We can&apos;t wait to celebrate with you
                    </p>
                </div>
            </div>
        </section>
    );
}
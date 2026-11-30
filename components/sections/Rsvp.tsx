import { wedding } from "@/lib/wedding";
import { RsvpForm } from "@/components/UI/RsvpForm";

export function Rsvp() {
    const contacts = [
        { accent: "secondary" as const, label: "Bridal Team Enquiries", member: wedding.couple.bride },
        { accent: "primary" as const, label: "Groom Team Enquiries", member: wedding.couple.groom },
    ];

    return (
        <section id="rsvp" className="w-full bg-surface py-space-2xl">
            <div className="max-w-[1120px] mx-auto px-margin lg:px-margin-desktop">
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

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop">
                    <div className="lg:col-span-5 space-y-space-md">
                        {contacts.map(({ accent, label, member }) => (
                            <div key={member.fullName} className="bg-surface-porcelain p-space-lg rounded-xl shadow-sm">
                                <span className={`font-label-md text-label-md uppercase tracking-widest block mb-1 ${accent === "primary" ? "text-primary" : "text-secondary"}`}>
                                    {label}
                                </span>
                                <h4 className="font-headline-sm text-headline-sm text-on-surface mb-1">{member.fullName}</h4>
                                <p className="font-body-sm text-body-sm text-text-muted mb-space-md">{member.phoneDisplay}</p>
                                <div className="flex items-center gap-space-sm">
                                    <a
                                        href={`https://wa.me/${member.whatsapp}?text=${encodeURIComponent(`Hello ${member.firstName}, congratulations! I am confirming my wedding attendance.`)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`flex-1 py-space-xs rounded bg-surface-ivory font-label-md text-label-md uppercase tracking-wider text-center transition-colors ${accent === "primary"
                                            ? "text-secondary hover:bg-secondary hover:text-on-secondary"
                                            : "text-primary hover:bg-primary hover:text-on-primary"
                                            }`}
                                    >
                                        WhatsApp
                                    </a>
                                    <a
                                        href={`tel:${member.phone}`}
                                        className={`px-space-md py-space-xs rounded bg-surface-ivory text-on-surface font-label-md text-label-md uppercase transition-colors ${accent === "primary" ? "hover:text-secondary" : "hover:text-primary"
                                            }`}
                                    >
                                        <span className="material-symbols-outlined text-[16px] align-middle">call</span>
                                    </a>
                                </div>
                            </div>
                        ))}

                        <div className="bg-surface-ivory p-space-md rounded-xl text-center">
                            <p className="font-body-sm text-body-sm text-text-muted italic">
                                Kindly notify us on or before <strong className="text-on-surface">{wedding.rsvpDeadline}</strong> for table seating reservations.
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-7 bg-surface-porcelain p-space-xl rounded-xl shadow-sm">
                        <h3 className="font-headline-sm text-headline-sm text-on-surface mb-space-md">
                            Digital Attendance Form
                        </h3>
                        <RsvpForm />
                    </div>
                </div>
            </div>
        </section>
    );
}
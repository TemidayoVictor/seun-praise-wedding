import Image from "next/image";
import { wedding } from "@/lib/wedding";
import type { CoupleMember, ThemeColor } from "@/lib/types";

const roleColorMap: Record<ThemeColor, string> = {
    primary: "text-primary",
    secondary: "text-secondary",
    tertiary: "text-tertiary",
};

function CoupleCard({ member, image }: { member: CoupleMember; image: string }) {
    return (
        <div className="bg-surface-porcelain rounded-xl overflow-hidden shadow-sm flex flex-col">
            <div className="aspect-[4/3] w-full overflow-hidden bg-surface-container relative">
                <Image
                    src={image}
                    alt={`${member.role} portrait`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                />
            </div>
            <div className="p-space-xl flex-1 flex flex-col justify-between">
                <div>
                    <span className={`font-label-md text-label-md uppercase tracking-widest block mb-1 ${roleColorMap[member.roleColor]}`}>
                        {member.role}
                    </span>
                    <h3 className="font-headline-md text-headline-md text-on-surface mb-space-sm">
                        {member.fullName}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
                        {member.bio}
                    </p>
                </div>
                <div className="pt-space-md bg-surface-ivory/60 p-space-sm rounded-lg">
                    <span className="font-label-md text-label-md uppercase tracking-wider text-tertiary font-semibold block mb-1">
                        {member.memoryLabel}
                    </span>
                    <p className="font-body-sm text-body-sm text-text-muted italic">
                        &ldquo;{member.memory}&rdquo;
                    </p>
                </div>
            </div>
        </div>
    );
}

export function OurStory() {
    return (
        <section id="story" className="w-full bg-surface py-space-2xl">
            <div className="max-w-[1120px] mx-auto px-margin lg:px-margin-desktop">
                <div className="text-center max-w-xl mx-auto mb-space-2xl">
                    <span className="font-label-lg text-label-lg uppercase tracking-widest text-tertiary">
                        Covenant of Love
                    </span>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-xs mb-space-sm">
                        The Bride &amp; The Groom
                    </h2>
                    <div className="w-16 h-px bg-gold-border mx-auto mb-space-md" />
                    <div className="bg-surface-porcelain p-space-md rounded-xl shadow-sm">
                        <p className="font-body-md text-body-md italic text-primary">
                            &ldquo;{wedding.verse.text}&rdquo;
                        </p>
                        <span className="font-label-md text-label-md uppercase tracking-wider text-text-muted block mt-1">
                            {wedding.verse.reference}
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-desktop mb-space-2xl">
                    <CoupleCard member={wedding.couple.bride} image={wedding.images.bride} />
                    <CoupleCard member={wedding.couple.groom} image={wedding.images.groom} />
                </div>

                <div className="bg-surface-ivory rounded-xl p-space-xl shadow-sm text-center max-w-3xl mx-auto">
                    <span className="material-symbols-outlined text-secondary text-[32px] mb-space-xs">favorite</span>
                    <h4 className="font-headline-sm text-headline-sm text-on-surface mb-space-xs">
                        Our Journey of Faith
                    </h4>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                        From mutual introductions within shared circles of faith to heartfelt prayers and quiet divine confirmations, our love story unfolded gently under God&apos;s timing. On {wedding.date.display}, we stand before our Creator and loved ones to begin forever.
                    </p>
                </div>
            </div>
        </section>
    );
}
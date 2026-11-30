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
            <div className="aspect-[3/4] w-full overflow-hidden bg-surface-container relative">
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

function StoryCard({
    member,
    image,
    label,
    paragraphs,
    accent,
}: {
    member: CoupleMember;
    image: string;
    label: string;
    paragraphs: string[];
    accent: ThemeColor;
}) {
    return (
        <article className="bg-surface-porcelain rounded-xl p-space-xl shadow-sm">
            {/* Portrait + attribution */}
            <div className="flex items-center gap-space-md mb-space-lg pb-space-md border-b border-gold-border/20">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-gold-border/40 relative shrink-0 bg-surface-container">
                    <Image
                        src={image}
                        alt={member.fullName}
                        fill
                        sizes="56px"
                        className="object-cover"
                    />
                </div>
                <div>
                    <span className={`font-label-md text-label-md uppercase tracking-widest block mb-0.5 ${roleColorMap[accent]}`}>
                        {label}
                    </span>
                    <p className="font-headline-sm text-headline-sm text-on-surface">
                        {member.fullName}
                    </p>
                </div>
            </div>

            {/* Story body with drop cap on the opening paragraph */}
            <div className="font-body-md text-body-md text-on-surface-variant space-y-space-md">
                {paragraphs.map((p, i) => (
                    <p
                        key={i}
                        className={
                            i === 0
                                ? "first-letter:text-[44px] first-letter:font-[var(--font-playfair)] first-letter:font-normal first-letter:text-primary first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:leading-[0.85]"
                                : ""
                        }
                    >
                        {p}
                    </p>
                ))}
            </div>
        </article>
    );
}

export function OurStory() {
    return (
        <section id="story" className="w-full bg-surface py-space-2xl">
            <div className="max-w-[1120px] mx-auto px-margin lg:px-margin-desktop">
                {/* Header + verse */}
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

                {/* Couple Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-desktop mb-space-2xl">
                    <CoupleCard member={wedding.couple.bride} image={wedding.images.bride} />
                    <CoupleCard member={wedding.couple.groom} image={wedding.images.groom} />
                </div>

                {/* How We Met — editorial two-column stories */}
                <div className="pt-space-xl mt-space-2xl border-t border-gold-border/20">
                    <div className="text-center max-w-xl mx-auto mb-space-2xl">
                        <span className="font-label-lg text-label-lg uppercase tracking-widest text-secondary">
                            The Story of Us
                        </span>
                        <h3 className="font-headline-lg text-headline-lg text-on-surface mt-space-xs mb-space-sm">
                            How It All Began
                        </h3>
                        <div className="w-16 h-px bg-gold-border mx-auto mb-space-md" />
                        <p className="font-body-md text-body-md text-on-surface-variant italic">
                            From colleagues to confidants, from friendship to forever — two hearts, one story, written by God.
                        </p>
                    </div>

                    <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-gutter-desktop">
                        {/* Center divider (desktop only) */}
                        <div
                            aria-hidden="true"
                            className="hidden lg:flex absolute left-1/2 top-8 bottom-8 -translate-x-1/2 items-center justify-center pointer-events-none"
                        >
                            <div className="w-px h-full bg-gradient-to-b from-transparent via-gold-border to-transparent" />
                            <span className="absolute bg-surface px-3 font-script-accent text-script-accent text-gold-border italic select-none">
                                &amp;
                            </span>
                        </div>

                        <StoryCard
                            member={wedding.couple.groom}
                            image={wedding.images.groom_2}
                            label="From the Groom"
                            paragraphs={wedding.loveStory.groom}
                            accent="primary"
                        />

                        <StoryCard
                            member={wedding.couple.bride}
                            image={wedding.images.bride_2}
                            label="From the Bride"
                            paragraphs={wedding.loveStory.bride}
                            accent="secondary"
                        />
                    </div>
                </div>

                {/* Closing banner */}
                <div className="bg-surface-ivory rounded-xl p-space-xl shadow-sm text-center max-w-3xl mx-auto mt-space-2xl">
                    <span className="material-symbols-outlined text-secondary text-[32px] mb-space-xs">favorite</span>
                    <h4 className="font-headline-sm text-headline-sm text-on-surface mb-space-xs">
                        A Journey Written by God
                    </h4>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                        What began as a simple hello at work has become a sacred covenant of love. Through teasing and tension, long conversations and shared prayers, friendship quietly blossomed into forever. On {wedding.date.display}, before our Creator and the people we love, we step forward together — grateful for every chapter behind us and full of joy for every one ahead.
                    </p>
                </div>
            </div>
        </section>
    );
}
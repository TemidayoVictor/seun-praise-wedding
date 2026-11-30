import Image from "next/image";
import { wedding } from "@/lib/wedding";
import { Countdown } from "@/components/UI/Countdown";

const quickLinks: { label: string; href: string; variant: "surface" | "primary" | "secondary" }[] = [
    { label: "Our Story", href: "#story", variant: "surface" },
    { label: "Wedding Events", href: "#events", variant: "surface" },
    { label: "Order of Service", href: "#service", variant: "primary" },
    { label: "Church Hymns", href: "#hymns", variant: "secondary" },
];

const variantStyles = {
    surface: "bg-surface-porcelain text-on-surface hover:bg-surface-container",
    primary: "bg-primary-container text-on-primary hover:bg-primary",
    secondary: "bg-secondary text-on-secondary hover:opacity-90",
};

export function Hero() {
    return (
        <section id="hero" className="relative w-full overflow-hidden bg-surface-ivory py-space-2xl">
            <div className="max-w-[1120px] mx-auto px-margin lg:px-margin-desktop flex flex-col items-center text-center">
                <div className="w-20 h-20 mb-space-md transition-transform duration-700 hover:scale-105">
                    <Image
                        src={wedding.images.monogram}
                        alt="Oluwaseun & Oluwakiteni Interlinked Rings Monogram"
                        width={80}
                        height={80}
                        className="w-full h-full object-contain drop-shadow-sm"
                        priority
                    />
                </div>

                <p className="font-label-lg text-label-lg uppercase tracking-widest text-primary mb-space-xs">
                    We Are Getting Married
                </p>
                <h1 className="font-display-lg text-display-lg text-on-surface mb-space-sm max-w-4xl">
                    Oluwaseun Christianah{" "}
                    <span className="font-script-accent text-secondary italic font-normal">&amp;</span>{" "}
                    Oluwakiteni Praise
                </h1>
                <div className="flex items-center justify-center gap-space-md mb-space-md">
                    <span className="w-12 h-px bg-gold-border" />
                    <p className="font-headline-sm text-headline-sm text-tertiary">{wedding.date.display}</p>
                    <span className="w-12 h-px bg-gold-border" />
                </div>
                <p className="font-body-lg text-body-lg italic text-text-muted max-w-2xl mb-space-xl">
                    &ldquo;{wedding.tagline}&rdquo;
                </p>

                <div className="relative w-full max-w-md md:max-w-lg mx-auto rounded-t-[140px] rounded-b-xl overflow-hidden shadow-2xl mb-space-2xl bg-surface-porcelain">
                    <div className="aspect-[3/4] w-full relative">
                        <Image
                            src={wedding.images.hero}
                            alt="Oluwaseun Christianah and Oluwakiteni Praise smiling together in a romantic sunlit English garden setting"
                            fill
                            sizes="(min-width: 768px) 512px, 100vw"
                            className="object-cover object-[center_30%]"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-on-surface/40 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-0 right-0 text-center px-4">
                            <span className="font-label-md text-label-md uppercase tracking-widest text-surface-porcelain bg-on-surface/60 backdrop-blur-sm px-3 py-1 rounded-full">
                                {wedding.date.location}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="w-full max-w-2xl bg-surface-porcelain p-space-lg rounded-xl shadow-sm mb-space-xl">
                    <p className="font-label-md text-label-md uppercase tracking-widest text-tertiary mb-space-md">
                        Counting Down to Holy Matrimony
                    </p>
                    <Countdown targetISO={wedding.date.iso} />
                </div>

                <div className="flex flex-wrap items-center justify-center gap-space-sm">
                    {quickLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className={`px-space-md py-space-xs rounded-lg font-label-lg text-label-lg uppercase tracking-wider transition-colors shadow-sm ${variantStyles[link.variant]}`}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
import Image from "next/image";
import { wedding } from "@/lib/wedding";

export function Closing() {
    return (
        <section className="w-full bg-surface-ivory py-space-2xl text-center border-t border-gold-border/30">
            <div className="max-w-[1120px] mx-auto px-margin lg:px-margin-desktop flex flex-col items-center">
                <div className="w-24 h-24 mb-space-md transition-transform duration-700 hover:rotate-6">
                    <Image
                        src={wedding.images.monogram}
                        alt="Oluwaseun & Oluwakiteni Wedding Monogram Wreath"
                        width={96}
                        height={96}
                        className="w-full h-full object-contain drop-shadow-sm"
                    />
                </div>
                <h3 className="font-headline-lg text-headline-lg text-on-surface mb-space-xs">
                    Oluwaseun Christianah &amp; Oluwakiteni Praise
                </h3>
                <p className="font-script-accent text-script-accent text-secondary mb-space-sm">
                    With God, All Things Are Possible
                </p>
                <p className="font-body-md text-body-md text-text-muted max-w-lg mb-space-xl">
                    We eagerly anticipate worshipping, thanking God, and celebrating our holy matrimony with you on{" "}
                    <strong className="text-on-surface">{wedding.date.display}</strong>.
                </p>
                <div className="w-20 h-px bg-gold-border mb-space-md" />
                <p className="font-label-md text-label-md uppercase tracking-widest text-tertiary">
                    {wedding.hashtags.join(" • ")}
                </p>
            </div>
        </section>
    );
}
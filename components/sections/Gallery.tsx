import { gallery } from "@/lib/gallery";
import { GalleryGrid } from "../UI/GalleryGrid";

export function Gallery() {
    return (
        <section id="gallery" className="w-full bg-surface py-space-2xl">
            <div className="max-w-[1120px] mx-auto px-margin lg:px-margin-desktop">
                <div className="text-center max-w-xl mx-auto mb-space-2xl">
                    <span className="font-label-lg text-label-lg uppercase tracking-widest text-tertiary">
                        Moments &amp; Memories
                    </span>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-xs mb-space-sm">
                        Pre-Wedding Gallery
                    </h2>
                    <div className="w-16 h-px bg-gold-border mx-auto" />
                </div>

                <GalleryGrid items={gallery} />
            </div>
        </section>
    );
}
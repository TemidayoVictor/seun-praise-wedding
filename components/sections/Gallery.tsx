import Image from "next/image";
import { gallery } from "@/lib/gallery";

export function Gallery() {
    const [featured, ...rest] = gallery;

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

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter">
                    <div className="sm:col-span-2 sm:row-span-2 relative rounded-xl overflow-hidden shadow-sm group bg-surface-container aspect-[4/3] sm:aspect-auto sm:min-h-[320px]">
                        <Image
                            src={featured.src}
                            alt={featured.alt}
                            fill
                            sizes="(min-width: 768px) 66vw, 100vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-on-surface/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-space-lg">
                            <span className="font-headline-sm text-headline-sm text-surface-porcelain">
                                &ldquo;{featured.caption}&rdquo;
                            </span>
                        </div>
                    </div>
                    {rest.map((item, idx) => (
                        <div key={idx} className="rounded-xl overflow-hidden shadow-sm relative group bg-surface-container aspect-square">
                            <Image
                                src={item.src}
                                alt={item.alt}
                                fill
                                sizes="(min-width: 768px) 33vw, 50vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-on-surface/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-space-md">
                                <span className="font-body-sm text-body-sm text-surface-porcelain font-medium">
                                    {item.caption}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
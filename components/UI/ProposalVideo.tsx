"use client";
import { useState } from "react";
import Image from "next/image";

interface ProposalVideoProps {
    src: string;
    poster: string;
    caption?: string;
    orientation?: "portrait" | "landscape";
}

export function ProposalVideo({
    src,
    poster,
    caption,
    orientation = "portrait",
}: ProposalVideoProps) {
    const [activated, setActivated] = useState(false);

    const aspectClass =
        orientation === "portrait" ? "aspect-[9/16]" : "aspect-video";

    return (
        <div
            className={`relative w-full max-w-sm md:max-w-md mx-auto rounded-xl overflow-hidden shadow-2xl bg-black group`}
        >
            {!activated ? (
                <button
                    type="button"
                    onClick={() => setActivated(true)}
                    aria-label={`Play video${caption ? `: ${caption}` : ""}`}
                    className={`relative w-full ${aspectClass} block focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface`}
                >
                    <Image
                        src={poster}
                        alt={caption ? `Cover image for ${caption}` : "Video cover"}
                        fill
                        sizes="(min-width: 768px) 448px, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />

                    {/* Cinematic overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-on-surface/70 via-on-surface/10 to-transparent" />

                    {/* Play button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-surface-porcelain/95 backdrop-blur-sm flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110">
                            {/* Soft gold ring */}
                            <span className="absolute inset-0 rounded-full border border-gold-border/60" />
                            <span
                                className="material-symbols-outlined text-primary text-[44px] ml-1"
                                style={{ fontVariationSettings: "'FILL' 1" }}
                            >
                                play_arrow
                            </span>
                        </div>
                    </div>

                    {/* Caption */}
                    {caption && (
                        <div className="absolute bottom-0 left-0 right-0 p-space-lg text-center">
                            <span className="font-label-md text-label-md uppercase tracking-widest text-surface-porcelain">
                                {caption}
                            </span>
                        </div>
                    )}
                </button>
            ) : (
                <video
                    src={src}
                    controls
                    autoPlay
                    playsInline
                    preload="none"
                    className={`w-full ${aspectClass} object-cover bg-black`}
                >
                    Your browser does not support the video tag.
                </video>
            )}
        </div>
    );
}
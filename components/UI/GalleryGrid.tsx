"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/lib/types";

const fileName = (src: string) => src.split("/").pop() ?? "photo.jpg";

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
    const [active, setActive] = useState<number | null>(null);
    const [loaded, setLoaded] = useState(false);
    const closeRef = useRef<HTMLButtonElement>(null);
    const triggerRef = useRef<HTMLElement | null>(null);
    const touchX = useRef<number | null>(null);

    const isOpen = active !== null;
    const current = active !== null ? items[active] : null;

    const open = (i: number, el: HTMLElement) => {
        triggerRef.current = el;
        setLoaded(false);
        setActive(i);
    };

    const close = useCallback(() => {
        setActive(null);
        triggerRef.current?.focus();
    }, []);

    const go = useCallback(
        (dir: 1 | -1) => {
            setLoaded(false);
            setActive((cur) => (cur === null ? cur : (cur + dir + items.length) % items.length));
        },
        [items.length]
    );

    // Keyboard controls + lock page scroll while open
    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close();
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
        };
        document.addEventListener("keydown", onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [isOpen, close, go]);

    // Preload the neighbouring photos so next/prev feels instant
    useEffect(() => {
        if (active === null) return;
        [1, -1].forEach((d) => {
            const img = new window.Image();
            img.src = items[(active + d + items.length) % items.length].src;
        });
    }, [active, items]);

    const onTouchEnd = (e: React.TouchEvent) => {
        if (touchX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1);
    };

    const expandIcon = (
        <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-porcelain/90 text-on-surface shadow-sm flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
            <span className="material-symbols-outlined text-[20px]">zoom_in</span>
        </span>
    );

    const focusCls =
        "cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

    const [featured, ...rest] = items;

    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter">
                <button
                    type="button"
                    aria-label="View photo 1 full size"
                    onClick={(e) => open(0, e.currentTarget)}
                    className={`sm:col-span-2 sm:row-span-2 relative rounded-xl overflow-hidden shadow-sm group bg-surface-container aspect-[4/5] sm:aspect-auto sm:min-h-[320px] text-left ${focusCls}`}
                >
                    <Image
                        src={featured.src}
                        alt={featured.alt}
                        fill
                        sizes="(min-width: 768px) 66vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-on-surface/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-space-lg">
                        <span className="font-headline-sm text-headline-sm text-surface-porcelain">
                            &ldquo;{featured.caption}&rdquo;
                        </span>
                    </span>
                    {expandIcon}
                </button>

                {rest.map((item, idx) => (
                    <button
                        key={item.src}
                        type="button"
                        aria-label={`View photo ${idx + 2} full size`}
                        onClick={(e) => open(idx + 1, e.currentTarget)}
                        className={`rounded-xl overflow-hidden shadow-sm relative group bg-surface-container aspect-square text-left ${focusCls}`}
                    >
                        <Image
                            src={item.src}
                            alt={item.alt}
                            fill
                            sizes="(min-width: 768px) 33vw, 50vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-on-surface/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-space-md">
                            <span className="font-body-sm text-body-sm text-surface-porcelain font-medium">
                                {item.caption}
                            </span>
                        </span>
                        {expandIcon}
                    </button>
                ))}
            </div>

            {/* Lightbox */}
            {current && active !== null && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Photo preview"
                    className="fixed inset-0 z-50 flex flex-col bg-on-surface/95 backdrop-blur-sm"
                    onClick={close}
                >
                    {/* Top bar */}
                    <div
                        className="flex items-center justify-between px-space-md py-space-sm text-surface-porcelain"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <span className="font-label-md text-label-md uppercase tracking-widest">
                            {active + 1} <span className="text-surface-porcelain/50">/ {items.length}</span>
                        </span>
                        <div className="flex items-center gap-space-xs">
                            <a
                                href={current.src}
                                download={fileName(current.src)}
                                className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-surface-porcelain text-on-surface hover:bg-surface-ivory transition-colors font-label-md text-label-md uppercase tracking-wider shadow-sm"
                            >
                                <span className="material-symbols-outlined text-[18px]">download</span>
                                <span className="hidden sm:inline">Download</span>
                            </a>
                            <button
                                ref={closeRef}
                                type="button"
                                aria-label="Close preview"
                                onClick={close}
                                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-porcelain/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-surface-porcelain"
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                    </div>

                    {/* Image */}
                    <div
                        className="relative flex-1 min-h-0 mx-space-md sm:mx-space-2xl"
                        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
                        onTouchEnd={onTouchEnd}
                    >
                        {!loaded && (
                            <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <span className="material-symbols-outlined animate-spin text-[32px] text-surface-porcelain/70">
                                    progress_activity
                                </span>
                            </span>
                        )}
                        <Image
                            key={current.src}
                            src={current.src}
                            alt={current.alt}
                            fill
                            unoptimized
                            sizes="100vw"
                            onLoad={() => setLoaded(true)}
                            className={`object-contain transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
                        />

                        {items.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    aria-label="Previous photo"
                                    onClick={(e) => { e.stopPropagation(); go(-1); }}
                                    className="absolute left-0 sm:-left-space-xl top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-surface-porcelain/90 text-on-surface hover:bg-surface-porcelain shadow-sm flex items-center justify-center transition-colors"
                                >
                                    <span className="material-symbols-outlined">chevron_left</span>
                                </button>
                                <button
                                    type="button"
                                    aria-label="Next photo"
                                    onClick={(e) => { e.stopPropagation(); go(1); }}
                                    className="absolute right-0 sm:-right-space-xl top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-surface-porcelain/90 text-on-surface hover:bg-surface-porcelain shadow-sm flex items-center justify-center transition-colors"
                                >
                                    <span className="material-symbols-outlined">chevron_right</span>
                                </button>
                            </>
                        )}
                    </div>

                    {/* Caption */}
                    <div className="px-space-md py-space-md text-center" onClick={(e) => e.stopPropagation()}>
                        <p className="font-script-accent text-script-accent text-surface-porcelain/90">
                            {current.caption}
                        </p>
                    </div>
                </div>
            )}
        </>
    );
}
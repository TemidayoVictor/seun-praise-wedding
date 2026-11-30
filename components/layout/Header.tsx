"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { wedding } from "@/lib/wedding";

export function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-surface-ivory/90 backdrop-blur-md border-b border-gold-border/30">
            <div className="h-20 max-w-[1120px] mx-auto px-margin lg:px-margin-desktop flex items-center justify-between gap-space-md">
                <div className="flex items-center gap-space-sm">
                    <Image
                        src={wedding.images.monogram}
                        alt="Oluwaseun & Oluwakiteni Wedding Monogram"
                        width={32}
                        height={32}
                        className="h-8 w-auto object-contain"
                    />
                    <Link href="#hero" className="flex flex-col" onClick={() => setOpen(false)}>
                        <span className="font-script-accent text-headline-sm text-on-surface tracking-wide">
                            Oluwaseun &amp; Oluwakiteni
                        </span>
                        <span className="font-label-md text-label-md text-tertiary uppercase tracking-widest">
                            The Holy Matrimony
                        </span>
                    </Link>
                </div>

                <nav className="hidden xl:flex items-center gap-space-lg">
                    {wedding.nav.map((item, idx) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className={`font-label-lg text-label-lg uppercase tracking-wider py-1 transition-colors ${idx === 0
                                    ? "text-primary font-semibold border-b border-primary"
                                    : "text-on-surface-variant hover:text-primary"
                                }`}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-space-sm">
                    <a
                        href="#service"
                        className="hidden sm:inline-flex items-center px-space-md py-space-xs rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg uppercase tracking-wider border border-gold-border hover:bg-primary transition-colors shadow-sm"
                    >
                        Service Programme &amp; Hymns
                    </a>
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                        <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
                    </div>
                    <button
                        type="button"
                        aria-label="Toggle navigation menu"
                        aria-expanded={open}
                        className="xl:hidden p-space-xs text-on-surface hover:text-primary"
                        onClick={() => setOpen((v) => !v)}
                    >
                        <span className="material-symbols-outlined text-[26px]">
                            {open ? "close" : "menu"}
                        </span>
                    </button>
                </div>
            </div>

            {open && (
                <div className="xl:hidden fixed inset-x-0 top-20 bg-surface-porcelain border-b border-gold-border shadow-lg p-space-lg flex flex-col gap-space-md max-h-[85vh] overflow-y-auto">
                    {wedding.nav.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="font-headline-sm text-headline-sm text-on-surface hover:text-primary py-space-xs border-b border-gold-border/20"
                        >
                            {item.label}
                        </a>
                    ))}
                    <a
                        href="#service"
                        onClick={() => setOpen(false)}
                        className="mt-space-sm text-center py-space-sm rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg uppercase tracking-wider border border-gold-border"
                    >
                        Service Programme &amp; Hymns
                    </a>
                </div>
            )}
        </header>
    );
}
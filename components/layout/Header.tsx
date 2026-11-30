"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { wedding } from "@/lib/wedding";

export function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-surface-ivory/90 backdrop-blur-md border-b border-gold-border/30">
            <div className="h-20 max-w-[1440px] mx-auto px-margin lg:px-margin-desktop flex items-center justify-between gap-space-md">
                {/* Logo — locked to its width */}
                <div className="flex items-center gap-space-sm shrink-0">
                    <Image
                        src={wedding.images.monogram}
                        alt="Oluwaseun & Oluwakiteni Wedding Monogram"
                        width={32}
                        height={32}
                        className="h-8 w-8 object-contain shrink-0"
                    />
                    <Link
                        href="#hero"
                        className="flex flex-col whitespace-nowrap"
                        onClick={() => setOpen(false)}
                    >
                        <span className="font-script-accent text-headline-sm text-on-surface tracking-wide">
                            Oluwaseun &amp; Oluwakiteni
                        </span>
                        <span className="font-label-md text-label-md text-tertiary uppercase tracking-widest">
                            The Holy Matrimony
                        </span>
                    </Link>
                </div>

                {/* Nav — takes remaining space, centers itself */}
                <nav className="hidden xl:flex flex-1 items-center justify-center gap-space-md 2xl:gap-space-lg">
                    {wedding.nav.map((item, idx) => {
                        const isActive = idx === 0;
                        return (
                            <a
                                key={item.href}
                                href={item.href}
                                aria-current={isActive ? "page" : undefined}
                                className={`group relative py-2 whitespace-nowrap font-label-lg text-label-lg uppercase tracking-wider transition-colors duration-300 ${isActive
                                    ? "text-primary font-semibold"
                                    : "text-on-surface-variant hover:text-primary"
                                    }`}
                            >
                                {item.label}
                                <span
                                    aria-hidden="true"
                                    className={`pointer-events-none absolute inset-x-0 -bottom-0.5 h-px origin-center bg-gold-border transition-transform duration-300 ease-out ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                                        }`}
                                />
                            </a>
                        );
                    })}
                </nav>

                {/* Actions — locked to their width */}
                <div className="flex items-center gap-space-sm shrink-0">
                    <a
                        href="#service"
                        className="hidden lg:inline-flex items-center px-space-md py-space-xs rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg uppercase tracking-wider border border-gold-border hover:bg-primary transition-colors shadow-sm whitespace-nowrap"
                    >
                        <span className="hidden 2xl:inline">
                            Service Programme &amp; Hymns
                        </span>
                        <span className="2xl:hidden">Programme</span>
                    </a>
                    {/* <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-on-primary text-[18px]">
                            person
                        </span>
                    </div> */}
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
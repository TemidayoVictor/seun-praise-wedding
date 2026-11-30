import { wedding } from "@/lib/wedding";

export function Footer() {
    const footerLinks = wedding.nav.filter((n) =>
        ["Our Story", "Events", "Order of Service", "Hymns", "Gallery"].includes(n.label)
    );

    return (
        <footer className="w-full bg-surface-ivory border-t border-gold-border/30 pt-space-2xl pb-space-xl">
            <div className="max-w-[1120px] mx-auto px-margin lg:px-margin-desktop">
                <div className="flex flex-col items-center text-center">
                    <div className="flex items-center justify-center gap-space-sm mb-space-md">
                        <span className="w-12 h-px bg-gold-border" />
                        <span className="material-symbols-outlined text-tertiary text-[20px]">spa</span>
                        <span className="w-12 h-px bg-gold-border" />
                    </div>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface mb-space-xs">
                        Oluwaseun Christianah &amp; Oluwakiteni Praise
                    </h2>
                    <p className="font-label-lg text-label-lg text-tertiary uppercase tracking-widest mb-space-sm">
                        {wedding.date.display}
                    </p>
                    <p className="font-body-md text-body-md italic text-text-muted max-w-lg mb-space-xl">
                        Two Hearts. One Promise. Forever United by God&apos;s Grace.
                    </p>
                    <nav className="flex flex-wrap items-center justify-center gap-x-space-lg gap-y-space-sm mb-space-xl text-center">
                        {footerLinks.map((link) => (
                            <a key={link.href} href={link.href}
                                className="font-label-lg text-label-lg uppercase tracking-wider text-on-surface-variant hover:text-primary transition-colors">
                                {link.label}
                            </a>
                        ))}
                    </nav>
                    <div className="w-full max-w-xs h-px bg-gold-border/40 mb-space-lg" />
                    <p className="font-label-md text-label-md uppercase tracking-widest text-text-muted">
                        © 2026 Oluwaseun &amp; Oluwakiteni. Soli Deo Gloria.
                    </p>
                </div>
            </div>
        </footer>
    );
}
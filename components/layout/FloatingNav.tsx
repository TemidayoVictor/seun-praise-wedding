export function FloatingNav() {
    return (
        <div className="fixed bottom-6 inset-x-0 z-40 flex justify-center pointer-events-none px-margin">
            <div className="pointer-events-auto bg-surface-porcelain/95 backdrop-blur-md px-space-md py-space-xs rounded-full shadow-xl flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary text-[18px]">menu_book</span>
                <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider hidden sm:inline">
                    Ceremony Navigator
                </span>
                <span className="w-1 h-1 rounded-full bg-gold-border hidden sm:inline" />
                <a href="#service" className="font-label-md text-label-md uppercase tracking-wider text-primary hover:text-primary-container font-semibold transition-colors px-1">
                    Order of Service
                </a>
                <span className="text-gold-border">|</span>
                <a href="#hymns" className="font-label-md text-label-md uppercase tracking-wider text-secondary hover:text-on-secondary-container font-semibold transition-colors px-1">
                    Hymn Book
                </a>
            </div>
        </div>
    );
}
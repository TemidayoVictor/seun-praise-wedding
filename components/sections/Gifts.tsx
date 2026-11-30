import { wedding } from "@/lib/wedding";
import { CopyButton } from "@/components/UI/CopyButton";

export function Gifts() {
    return (
        <section id="gifts" className="w-full bg-surface-ivory py-space-2xl">
            <div className="max-w-[1120px] mx-auto px-margin lg:px-margin-desktop">
                <div className="text-center max-w-xl mx-auto mb-space-2xl">
                    <span className="font-label-lg text-label-lg uppercase tracking-widest text-primary">
                        Registry &amp; Contributions
                    </span>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-xs mb-space-sm">
                        Gifts &amp; Well Wishes
                    </h2>
                    <div className="w-16 h-px bg-gold-border mx-auto mb-space-md" />
                    <p className="font-body-md text-body-md text-on-surface-variant">
                        Your presence, prayers, and heartfelt love on our special day are the greatest gifts we could ever ask for. Should you desire to honor us with a financial blessing as we establish our new home together, you may do so using the details below.
                    </p>
                </div>

                <div className="max-w-xl mx-auto bg-surface-porcelain rounded-xl p-space-lg sm:p-space-xl shadow-md border-t-4 border-primary">
                    {/* Bank header */}
                    <div className="flex items-center gap-space-md mb-space-md">
                        <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-[24px]">account_balance</span>
                        </div>
                        <div className="min-w-0">
                            <span className="font-label-md text-label-md uppercase tracking-wider text-text-muted block">
                                Direct Bank Blessing
                            </span>
                            <h3 className="font-headline-sm text-headline-sm text-on-surface">
                                {wedding.bank.name}
                            </h3>
                        </div>
                    </div>

                    {/* Account details */}
                    <div className="bg-surface-ivory p-space-md rounded-lg mb-space-lg space-y-space-sm">
                        <div>
                            <span className="font-label-md text-label-md uppercase tracking-wider text-text-muted block">
                                Account Name
                            </span>
                            <p className="font-body-md sm:font-body-lg text-body-md sm:text-body-lg font-semibold text-on-surface break-words">
                                {wedding.bank.accountName}
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-space-sm pt-space-sm border-t border-gold-border/30">
                            <div>
                                <span className="font-label-md text-label-md uppercase tracking-wider text-text-muted block">
                                    Account Number
                                </span>
                                <p className="font-headline-sm sm:font-headline-md text-headline-sm sm:text-headline-md text-primary font-mono font-bold tracking-wider">
                                    {wedding.bank.accountNumber}
                                </p>
                            </div>
                            <CopyButton
                                value={wedding.bank.accountNumber}
                                defaultLabel="Copy Number"
                                className="inline-flex items-center justify-center gap-space-xs px-space-md py-space-xs rounded bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary-container transition-colors shadow-sm self-stretch sm:self-auto"
                            />
                        </div>
                    </div>

                    <p className="font-body-sm text-body-sm text-center text-text-muted italic">
                        May the Almighty God who replenishes all good works bless you abundantly for your generosity.
                    </p>
                </div>
            </div>
        </section>
    );
}
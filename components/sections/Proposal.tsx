import { wedding } from "@/lib/wedding";
import { ProposalVideo } from "@/components/UI/ProposalVideo";

export function Proposal() {
    return (
        <section id="proposal" className="w-full bg-surface py-space-2xl">
            <div className="max-w-[1120px] mx-auto px-margin lg:px-margin-desktop">
                <div className="text-center max-w-xl mx-auto mb-space-2xl">
                    <span className="font-label-lg text-label-lg uppercase tracking-widest text-tertiary">
                        A Moment to Remember
                    </span>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-xs mb-space-sm">
                        The Proposal
                    </h2>
                    <div className="w-16 h-px bg-gold-border mx-auto mb-space-md" />
                    <p className="font-body-md text-body-md text-on-surface-variant">
                        The moment she said yes — captured forever.
                    </p>
                </div>

                <ProposalVideo
                    src={wedding.video.src}
                    poster={wedding.video.poster}
                    caption={wedding.video.caption}
                    orientation={wedding.video.orientation}
                />
            </div>
        </section>
    );
}
"use client";
import { useState } from "react";

// Card size in mm, matching the design's aspect ratio (620 x 398)
const CARD_W = 155;
const CARD_H = 99.5;

// Name plate, as fractions of the card (0-1). Tweak to nudge it around.
const PLATE_CENTER = { x: 0.565, y: 0.925 }; // aligned under "THIS CARD ADMITS ONE"
const PLATE_H = CARD_H * 0.062;
const PLATE_MIN_W = CARD_W * 0.34;
const PLATE_MAX_W = CARD_W * 0.52;
const PLATE_PADDING = 8; // mm of space left+right of the name inside the plate

const NAME_COLOR: [number, number, number] = [51, 71, 15];     // dark green
const PLATE_FILL: [number, number, number] = [251, 247, 236];  // cream
const PLATE_BORDER: [number, number, number] = [201, 168, 106]; // gold

async function toDataUrl(url: string): Promise<string> {
    const blob = await (await fetch(url)).blob();
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
}

async function downloadAccessCards(names: string[]) {
    const { jsPDF } = await import("jspdf");
    const bg = await toDataUrl("/design2_back.png");

    const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: [CARD_W, CARD_H] });

    names.forEach((name, i) => {
        if (i > 0) doc.addPage([CARD_W, CARD_H], "landscape");
        doc.addImage(bg, "PNG", 0, 0, CARD_W, CARD_H);

        // Pick the largest font size (max 11pt) that fits inside the plate
        doc.setFont("times", "bold");
        let size = 11;
        doc.setFontSize(size);
        while (doc.getTextWidth(name) + PLATE_PADDING > PLATE_MAX_W && size > 7) {
            size -= 0.5;
            doc.setFontSize(size);
        }

        // Plate grows with the name, within min/max bounds
        const plateW = Math.min(
            PLATE_MAX_W,
            Math.max(PLATE_MIN_W, doc.getTextWidth(name) + PLATE_PADDING)
        );
        const cx = CARD_W * PLATE_CENTER.x;
        const cy = CARD_H * PLATE_CENTER.y;

        // Draw the plate (fully rounded ends)
        doc.setFillColor(...PLATE_FILL);
        doc.setDrawColor(...PLATE_BORDER);
        doc.setLineWidth(0.3);
        doc.roundedRect(cx - plateW / 2, cy - PLATE_H / 2, plateW, PLATE_H, PLATE_H / 2, PLATE_H / 2, "FD");

        // Name, centred in the plate
        doc.setTextColor(...NAME_COLOR);
        doc.text(name, cx, cy, { align: "center", baseline: "middle" });
    });

    const fileName = names[0].trim().replace(/\s+/g, "-").toLowerCase();
    doc.save(`access-card-${fileName}.pdf`);
}

const inputCls =
    "w-full bg-surface-ivory border-b border-gold-border px-space-md py-space-sm rounded text-body-md text-on-surface focus:outline-none focus:border-primary";
const labelCls =
    "block font-label-md text-label-md uppercase tracking-wider text-text-muted mb-1";

export function RsvpForm() {
    const [status, setStatus] = useState("attending");
    const [count, setCount] = useState(1);
    const [names, setNames] = useState<string[]>([""]);
    const [phone, setPhone] = useState("");
    const [note, setNote] = useState("");
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState<{ names: string[]; status: string } | null>(null);

    const attending = status === "attending";
    const seats = attending ? count : 1;

    const handleCountChange = (n: number) => {
        setCount(n);
        setNames((prev) => Array.from({ length: n }, (_, i) => prev[i] ?? ""));
    };

    const updateName = (i: number, value: string) =>
        setNames((prev) => prev.map((n, idx) => (idx === i ? value : n)));

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const guestNames = names.slice(0, seats).map((n) => n.trim());

        setLoading(true);
        try {
            // TODO: send { names: guestNames, phone, status, note } to your backend here

            if (attending) await downloadAccessCards(guestNames);
            setSubmitted({ names: guestNames, status });

            setNames([""]);
            setCount(1);
            setPhone("");
            setNote("");
            setStatus("attending");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="space-y-space-md" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1">
                {/* <div>
                    <label htmlFor="attendance-status" className={labelCls}>Will You Attend?</label>
                    <select id="attendance-status" value={status}
                        onChange={(e) => setStatus(e.target.value)} className={inputCls}>
                        <option value="attending">Joyfully Accepting</option>
                        <option value="declining">Regretfully Declining</option>
                    </select>
                </div> */}
                {/* {attending && (
                    <div>
                        <label htmlFor="guest-count" className={labelCls}>Number of Seats</label>
                        <select id="guest-count" value={count}
                            onChange={(e) => handleCountChange(Number(e.target.value))} className={inputCls}>
                            {[1, 2, 3, 4].map((n) => (
                                <option key={n} value={n}>{n} {n === 1 ? "Person" : "Persons"}</option>
                            ))}
                        </select>
                    </div>
                )} */}
            </div>

            {Array.from({ length: seats }, (_, i) => (
                <div key={i}>
                    <label htmlFor={`guest-name-${i}`} className={labelCls}>
                        {seats === 1 ? "Full Name" : `Guest ${i + 1} Full Name`}
                    </label>
                    <input id={`guest-name-${i}`} type="text" required
                        value={names[i] ?? ""}
                        onChange={(e) => updateName(i, e.target.value)}
                        placeholder="e.g. Mr. Adeleke Johnson"
                        className={inputCls} />
                </div>
            ))}

            {/* <div>
                <label htmlFor="guest-phone" className={labelCls}>Phone / WhatsApp Number</label>
                <input id="guest-phone" type="tel" required value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +234 800 000 0000" className={inputCls} />
            </div> */}

            {/* <div>
                <label htmlFor="guest-note" className={labelCls}>Prayer / Note for the Couple</label>
                <textarea id="guest-note" rows={3} value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Share a prayer, scripture, or congratulatory message..."
                    className={inputCls} />
            </div> */}

            <button type="submit" disabled={loading}
                className="w-full py-space-sm rounded-lg bg-primary text-on-primary font-label-lg text-label-lg uppercase tracking-wider hover:bg-primary-container transition-colors shadow-sm mt-space-sm disabled:opacity-60">
                {loading ? "Preparing your card..." : attending ? "Download Access Card" : "Submit Response"}
            </button>

            {submitted && (
                <div className="text-center text-primary font-medium text-body-sm pt-2 space-y-2">
                    <p>
                        Thank you, {submitted.names.join(" & ")}! Your response has been registered with gratitude.
                    </p>
                    {submitted.status === "attending" && (
                        <button type="button" className="underline"
                            onClick={() => downloadAccessCards(submitted.names)}>
                            Didn&apos;t download? Click here to download your access card again
                        </button>
                    )}
                </div>
            )}
        </form>
    );
}
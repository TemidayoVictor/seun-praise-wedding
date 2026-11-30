"use client";
import { useState } from "react";

export function RsvpForm() {
    const [submitted, setSubmitted] = useState<{ name: string; status: string; count: string } | null>(null);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        setSubmitted({
            name: String(data.get("name") ?? ""),
            status: String(data.get("status") ?? ""),
            count: String(data.get("count") ?? ""),
        });
        form.reset();
    };

    return (
        <form className="space-y-space-md" onSubmit={handleSubmit}>
            <div>
                <label htmlFor="guest-name" className="block font-label-md text-label-md uppercase tracking-wider text-text-muted mb-1">Full Name(s)</label>
                <input id="guest-name" name="name" type="text" required placeholder="e.g. Mr. & Mrs. Adeleke"
                    className="w-full bg-surface-ivory border-b border-gold-border px-space-md py-space-sm rounded text-body-md text-on-surface focus:outline-none focus:border-primary" />
            </div>
            <div>
                <label htmlFor="guest-phone" className="block font-label-md text-label-md uppercase tracking-wider text-text-muted mb-1">Phone / WhatsApp Number</label>
                <input id="guest-phone" name="phone" type="tel" required placeholder="e.g. +234 800 000 0000"
                    className="w-full bg-surface-ivory border-b border-gold-border px-space-md py-space-sm rounded text-body-md text-on-surface focus:outline-none focus:border-primary" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                <div>
                    <label htmlFor="attendance-status" className="block font-label-md text-label-md uppercase tracking-wider text-text-muted mb-1">Will You Attend?</label>
                    <select id="attendance-status" name="status"
                        className="w-full bg-surface-ivory border-b border-gold-border px-space-md py-space-sm rounded text-body-md text-on-surface focus:outline-none focus:border-primary">
                        <option value="attending">Joyfully Accepting</option>
                        <option value="declining">Regretfully Declining</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="guest-count" className="block font-label-md text-label-md uppercase tracking-wider text-text-muted mb-1">Number of Seats</label>
                    <select id="guest-count" name="count"
                        className="w-full bg-surface-ivory border-b border-gold-border px-space-md py-space-sm rounded text-body-md text-on-surface focus:outline-none focus:border-primary">
                        {[1, 2, 3, 4].map((n) => (
                            <option key={n} value={n}>{n} {n === 1 ? "Person" : "Persons"}</option>
                        ))}
                    </select>
                </div>
            </div>
            <div>
                <label htmlFor="guest-note" className="block font-label-md text-label-md uppercase tracking-wider text-text-muted mb-1">Prayer / Note for the Couple</label>
                <textarea id="guest-note" name="note" rows={3} placeholder="Share a prayer, scripture, or congratulatory message..."
                    className="w-full bg-surface-ivory border-b border-gold-border px-space-md py-space-sm rounded text-body-md text-on-surface focus:outline-none focus:border-primary" />
            </div>
            <button type="submit"
                className="w-full py-space-sm rounded-lg bg-primary text-on-primary font-label-lg text-label-lg uppercase tracking-wider hover:bg-primary-container transition-colors shadow-sm mt-space-sm">
                Confirm RSVP Submission
            </button>
            {submitted && (
                <p className="text-center text-primary font-medium text-body-sm pt-2">
                    Thank you, {submitted.name}! Your response ({submitted.status}, {submitted.count} guest(s)) has been registered with gratitude.
                </p>
            )}
        </form>
    );
}
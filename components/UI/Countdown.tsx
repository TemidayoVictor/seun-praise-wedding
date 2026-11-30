"use client";
import { useEffect, useState } from "react";

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };
const pad = (n: number) => String(n).padStart(2, "0");
const UNITS: { key: keyof TimeLeft; label: string }[] = [
    { key: "days", label: "Days" },
    { key: "hours", label: "Hours" },
    { key: "minutes", label: "Mins" },
    { key: "seconds", label: "Secs" },
];

export function Countdown({ targetISO }: { targetISO: string }) {
    const [time, setTime] = useState<TimeLeft | null>(null);

    useEffect(() => {
        const target = new Date(targetISO).getTime();
        const update = () => {
            const diff = target - Date.now();
            if (diff <= 0) { setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 }); return; }
            setTime({
                days: Math.floor(diff / 86_400_000),
                hours: Math.floor((diff % 86_400_000) / 3_600_000),
                minutes: Math.floor((diff % 3_600_000) / 60_000),
                seconds: Math.floor((diff % 60_000) / 1000),
            });
        };
        update();
        const id = setInterval(update, 1000);
        return () => clearInterval(id);
    }, [targetISO]);

    return (
        <div className="grid grid-cols-4 gap-space-sm sm:gap-space-md">
            {UNITS.map(({ key, label }) => (
                <div key={key} className="flex flex-col items-center p-space-sm bg-surface-ivory rounded-lg">
                    <span className="font-headline-lg text-headline-lg text-primary font-semibold">
                        {time ? pad(time[key]) : "--"}
                    </span>
                    <span className="font-label-md text-label-md uppercase tracking-wider text-text-muted">
                        {label}
                    </span>
                </div>
            ))}
        </div>
    );
}
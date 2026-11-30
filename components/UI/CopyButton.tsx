"use client";
import { useState } from "react";

interface CopyButtonProps {
    value: string;
    defaultLabel: string;
    copiedLabel?: string;
    icon?: string;
    className?: string;
    iconClassName?: string;
}

export function CopyButton({
    value,
    defaultLabel,
    copiedLabel = "Copied!",
    icon = "content_copy",
    className = "",
    iconClassName = "text-[16px]",
}: CopyButtonProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            alert(value);
        }
    };

    return (
        <button type="button" onClick={handleCopy} className={className}>
            <span className={`material-symbols-outlined ${iconClassName}`}>
                {copied ? "check" : icon}
            </span>
            <span>{copied ? copiedLabel : defaultLabel}</span>
        </button>
    );
}
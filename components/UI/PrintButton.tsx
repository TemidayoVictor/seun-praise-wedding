"use client";

export function PrintButton() {
    return (
        <button
            type="button"
            onClick={() => window.print()}
            className="text-primary hover:underline font-label-md text-label-md uppercase font-semibold"
        >
            Print Programme
        </button>
    );
}
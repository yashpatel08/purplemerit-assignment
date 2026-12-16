"use client";

import { useState } from "react";
import { FlaskConical, X } from "lucide-react";

const states = [
    { label: "First-time user", hint: "Bookings intro screen", call: null },
    { label: "Call in 2h 15m", hint: "Join button locked", call: "later" },
    { label: "Call in 8 min", hint: "Join window open + notification", call: "soon" },
    { label: "Call is live", hint: "Started 2 min ago + notification", call: "live" },
];

function go(call: string | null) {
    if (call) return window.location.assign(`/bookings?call=${call}`);
    try {
        localStorage.removeItem("bookings-setup");
        sessionStorage.removeItem("call-start");
    } catch { }
    window.location.assign("/bookings");
}

export default function DemoControls() {
    const [open, setOpen] = useState(false);

    if (!open)
        return (
            <button type="button" onClick={() => setOpen(true)} aria-label="Demo states" className="fixed right-0 top-1/2 z-50 flex -translate-y-1/2 flex-col items-center gap-2 rounded-l-lg bg-violet-600 px-1.5 py-3 text-[10px] font-medium text-white shadow-lg hover:bg-violet-700">
                <FlaskConical className="size-4" />
                <span className="[writing-mode:vertical-rl]">Demo</span>
            </button>
        );

    return (
        <div role="dialog" aria-labelledby="demo-title" className="fixed right-3 top-1/2 z-50 w-60 -translate-y-1/2 rounded-xl border border-neutral-200 bg-white p-2 shadow-xl">
            <div className="flex items-center justify-between pl-2">
                <h2 id="demo-title" className="text-[11px] font-semibold text-neutral-900">Demo states</h2>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close demo states" className="grid size-9 place-items-center rounded-md text-neutral-500 hover:bg-neutral-100">
                    <X className="size-4" />
                </button>
            </div>
            <ul className="space-y-1">
                {states.map((s) => (
                    <li key={s.label}>
                        <button type="button" onClick={() => go(s.call)} className="w-full rounded-lg px-2 py-2 text-left hover:bg-violet-50">
                            <span className="block text-[11px] font-medium text-neutral-900">{s.label}</span>
                            <span className="mt-0.5 block text-[10px] text-neutral-500">{s.hint}</span>
                        </button>
                    </li>
                ))}
                <li>
                    <button type="button" onClick={() => window.location.assign("/bookings/availability")} className="w-full rounded-lg px-2 py-2 text-left hover:bg-violet-50">
                        <span className="block text-[11px] font-medium text-neutral-900">Availability &amp; pricing</span>
                        <span className="mt-0.5 block text-[10px] text-neutral-500">Weekly hours, copy, unavailable days, saving</span>
                    </button>
                </li>
            </ul>
        </div>
    );
}

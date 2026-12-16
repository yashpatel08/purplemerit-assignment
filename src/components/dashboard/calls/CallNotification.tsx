"use client";

import { useState } from "react";
import { Video, X } from "lucide-react";
import { useCall } from "./CallContext";

export default function CallNotification() {
    const { ready, phase, minutes } = useCall();
    const [dismissed, setDismissed] = useState<string | null>(null);
    const [snoozedUntil, setSnoozedUntil] = useState(0);

    if (!ready || (phase !== "soon" && phase !== "live") || dismissed === phase) return null;
    const live = phase === "live";
    if (!live && Date.now() < snoozedUntil) return null;

    const secondary = "h-9 rounded-lg border border-neutral-200 text-[10px] font-medium text-neutral-800 hover:bg-neutral-50";

    return (
        <div role="alert" className="fixed inset-x-4 top-16 z-40 rounded-xl border border-neutral-100 bg-white p-3 shadow-xl sm:left-auto sm:w-72 lg:top-4">
            <div className="flex items-start gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-neutral-100 text-[10px] font-medium">K</span>
                <div className="min-w-0 flex-1">
                    <p className={`flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-wider ${live ? "text-red-600" : "text-neutral-500"}`}>
                        {live && <span className="size-1.5 rounded-full bg-red-600" />}
                        {live ? "Live now" : `Starts in ${minutes} min`}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-neutral-900">
                        {live ? "Kabir is waiting — your call has started" : "Your call with Kabir is coming up"}
                    </p>
                    <p className="mt-0.5 text-[10px] text-neutral-500">Kabir Singh · Video · 30 min</p>
                </div>
                <button type="button" onClick={() => setDismissed(phase)} aria-label="Close notification" className="-mr-1 -mt-1 grid size-8 place-items-center rounded-md text-neutral-400 hover:bg-neutral-100">
                    <X className="size-3.5" />
                </button>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
                {live ? (
                    <button type="button" onClick={() => setDismissed(phase)} className={secondary}>Dismiss</button>
                ) : (
                    <button type="button" onClick={() => setSnoozedUntil(Date.now() + 5 * 60_000)} className={secondary}>Remind me in 5 min</button>
                )}
                <button type="button" className={`flex h-9 items-center justify-center gap-1.5 rounded-lg text-[10px] font-medium text-white ${live ? "bg-[#D94848] hover:bg-red-700" : "bg-neutral-900 hover:bg-neutral-700"}`}>
                    <Video className="size-3.5" />
                    {live ? "Join now" : "Open lobby"}
                </button>
            </div>
        </div>
    );
}
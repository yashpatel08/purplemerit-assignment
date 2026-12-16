"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";

// Minutes before the call when the join window and the notification open
export const NOTIFY_BEFORE_MIN = 10;
const CALL_LENGTH_MIN = 30;
const MIN = 60_000;

export type Phase = "scheduled" | "soon" | "live" | "ended";

type CallState = {
    ready: boolean;
    isSetUp: boolean;
    phase: Phase;
    minutes: number; // until the call if soon/scheduled, since it started if live
};

const CallContext = createContext<CallState>({ ready: false, isSetUp: false, phase: "scheduled", minutes: 0 });
export const useCall = () => useContext(CallContext);

function read(store: () => Storage, key: string) {
    try {
        return store().getItem(key);
    } catch {
        return null;
    }
}
function write(store: () => Storage, key: string, value: string) {
    try {
        store().setItem(key, value);
    } catch { }
}

export function CallProvider({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [start, setStart] = useState<number | null>(null);
    const [now, setNow] = useState(0);
    const [isSetUp, setIsSetUp] = useState(false);

    useEffect(() => {
        // Demo: ?call=later, ?call=soon or ?call=live resets the mock call time
        const demo = new URLSearchParams(window.location.search).get("call");
        const offsets: Record<string, number> = { later: 135, soon: 8, live: -2 };
        if (demo && demo in offsets) {
            write(() => sessionStorage, "call-start", String(Date.now() + offsets[demo] * MIN));
            write(() => localStorage, "bookings-setup", "done");
        }
        const stored = Number(read(() => sessionStorage, "call-start"));
        const value = stored || Date.now() + 45 * MIN;
        write(() => sessionStorage, "call-start", String(value));
        setStart(value);
        setNow(Date.now());
        const id = setInterval(() => setNow(Date.now()), 5000);
        return () => clearInterval(id);
    }, []);

    useEffect(() => {
        setIsSetUp(read(() => localStorage, "bookings-setup") === "done");
    }, [pathname, start]);

    let phase: Phase = "scheduled";
    let minutes = 0;
    if (start !== null) {
        const diff = start - now;
        if (diff > 0) {
            minutes = Math.ceil(diff / MIN);
            phase = minutes <= NOTIFY_BEFORE_MIN ? "soon" : "scheduled";
        } else {
            minutes = Math.floor(-diff / MIN);
            phase = minutes < CALL_LENGTH_MIN ? "live" : "ended";
        }
    }

    return (
        <CallContext.Provider value={{ ready: start !== null, isSetUp, phase, minutes }}>
            {children}
        </CallContext.Provider>
    );
}
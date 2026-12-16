"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, Calendar, ChevronLeft, ChevronRight, X } from "lucide-react";

export type BlockedRange = {
    id: string;
    start: string; // yyyy-mm-dd
    end: string;
    title: string;
};

const pad = (n: number) => String(n).padStart(2, "0");
const toKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromKey = (key: string) => new Date(`${key}T00:00:00`);
const fmt = (key: string, options: Intl.DateTimeFormatOptions) =>
    fromKey(key).toLocaleDateString("en-US", options);

export function describeRange({ start, end }: BlockedRange) {
    const month = fmt(start, { month: "short" });
    const a = fromKey(start).getDate();
    if (start === end) return { month, range: String(a) };
    const b = fromKey(end).getDate();
    return start.slice(0, 7) === end.slice(0, 7)
        ? { month, range: `${a}–${b}` }
        : { month: `${month} – ${fmt(end, { month: "short" })}`, range: `${a}–${b}` };
}

function mockBookedCalls() {
    const day = (offset: number) => {
        const d = new Date();
        d.setDate(d.getDate() + offset);
        return toKey(d);
    };
    return [
        { name: "Ananya Rao", date: day(5), time: "5:00 PM", type: "Video" },
        { name: "Mamaearth", date: day(6), time: "3:00 PM", type: "Video" },
    ];
}

type Props = {
    blocked: BlockedRange[];
    onAdd: (range: BlockedRange) => void;
    onClose: () => void;
};

export default function AddUnavailableDays({ blocked, onAdd, onClose }: Props) {
    const today = toKey(new Date());
    const [view, setView] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
    const [start, setStart] = useState<string | null>(null);
    const [end, setEnd] = useState<string | null>(null);
    const [note, setNote] = useState("");
    const [calls] = useState(mockBookedCalls);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [onClose]);

    const isBlocked = (key: string) => blocked.some((b) => key >= b.start && key <= b.end);

    const select = (key: string) => {
        if (!start || end || key < start || blocked.some((b) => b.start <= key && b.end >= start)) {
            setStart(key);
            setEnd(null);
        } else setEnd(key);
    };

    const last = end ?? start;
    const count = start && last ? Math.round((fromKey(last).getTime() - fromKey(start).getTime()) / 86400000) + 1 : 0;
    const conflicts = start && last ? calls.filter((c) => c.date >= start && c.date <= last) : [];
    const label = (key: string) => fmt(key, { weekday: "short", month: "short", day: "numeric" });

    const year = view.getFullYear();
    const month = view.getMonth();
    const offset = (view.getDay() + 6) % 7; // week starts Monday
    const keys = Array.from({ length: new Date(year, month + 1, 0).getDate() }, (_, i) => toKey(new Date(year, month, i + 1)));
    const atCurrentMonth = toKey(view).slice(0, 7) <= today.slice(0, 7);
    const navBtn = "grid size-9 place-items-center rounded-md text-neutral-500 hover:bg-neutral-100 disabled:opacity-30 disabled:hover:bg-transparent";

    return (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-black/40" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className="pointer-events-none flex min-h-full items-center justify-center p-2">
                <div role="dialog" aria-modal="true" aria-labelledby="unavailable-title" className="pointer-events-auto w-full max-w-[26rem] rounded-2xl bg-white p-4 shadow-xl">
                    <div className="flex items-start justify-between gap-1">
                        <div>
                            <h2 id="unavailable-title" className="text-sm font-semibold text-neutral-900">Add unavailable days</h2>
                            <p className="mt-1 text-[10px] text-neutral-500">Pick the days you&apos;re not available. No one can book you on these days.</p>
                        </div>
                        <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 -mt-2 grid size-9 place-items-center rounded-md text-neutral-500 hover:bg-neutral-100">
                            <X className="size-4" />
                        </button>
                    </div>

                    <div className="mt-2 rounded-xl border border-neutral-200 p-1">
                        <div className="flex items-center justify-between">
                            <button type="button" aria-label="Previous month" disabled={atCurrentMonth} onClick={() => setView(new Date(year, month - 1, 1))} className={navBtn}>
                                <ChevronLeft className="size-4" />
                            </button>
                            <p aria-live="polite" className="text-[11px] font-semibold">
                                {view.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                            </p>
                            <button type="button" aria-label="Next month" onClick={() => setView(new Date(year, month + 1, 1))} className={navBtn}>
                                <ChevronRight className="size-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-7 gap-y-1 text-center text-[10px]">
                            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                                <span key={d} className="py-1 text-[9px] text-neutral-500">{d}</span>
                            ))}
                            {Array.from({ length: offset }, (_, i) => <span key={`empty-${i}`} />)}
                            {keys.map((key) => {
                                const isEdge = key === start || key === last;
                                const inRange = !!start && !!last && key > start && key < last;
                                return (
                                    <button
                                        key={key}
                                        type="button"
                                        disabled={key < today || isBlocked(key)}
                                        onClick={() => select(key)}
                                        aria-label={label(key)}
                                        aria-pressed={isEdge || inRange}
                                        className={`h-9 transition-colors disabled:cursor-not-allowed disabled:text-neutral-300 ${isEdge ? "rounded-lg bg-neutral-900 text-white" : inRange ? "bg-neutral-200" : "rounded-lg enabled:hover:bg-neutral-100"
                                            }`}
                                    >
                                        {fromKey(key).getDate()}
                                    </button>
                                );
                            })}
                        </div>

                        {blocked.map((b) => {
                            const d = describeRange(b);
                            return (
                                <p key={b.id} className="mt-2 px-1 text-[9px] text-neutral-400">
                                    {d.month} {d.range} is already unavailable ({b.title})
                                </p>
                            );
                        })}
                    </div>

                    {start && last && (
                        <p className="mt-1.5 flex items-center gap-2 rounded-lg bg-stone-100 px-3 py-2.5 text-[10px] font-medium text-neutral-800">
                            <Calendar className="size-3.5 shrink-0" />
                            {start === last ? label(start) : `${label(start)} – ${label(last)}`} · {count} {count === 1 ? "day" : "days"} unavailable
                        </p>
                    )}

                    <label className="mt-1.5 block text-[10px] font-medium text-neutral-800">
                        Note for yourself (optional)
                        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Goa shoot" className="mt-1.5 h-10 w-full rounded-lg border border-neutral-200 px-3 text-base font-normal outline-none placeholder:text-neutral-400 focus:border-neutral-400 sm:text-[11px]" />
                    </label>

                    {conflicts.length > 0 && (
                        <div role="alert" className="mt-1.5 rounded-xl bg-amber-50 p-3 text-[10px]">
                            <p className="flex items-center gap-1 font-semibold text-amber-700">
                                <AlertTriangle className="size-3.5" />
                                {conflicts.length} booked {conflicts.length === 1 ? "call falls" : "calls fall"} on these days
                            </p>
                            <ul className="mt-2 space-y-1.5">
                                {conflicts.map((c) => (
                                    <li key={c.name} className="flex flex-wrap gap-x-2">
                                        <span className="font-semibold text-neutral-800">{c.name}</span>
                                        <span className="text-neutral-500">{label(c.date)} · {c.time} · {c.type}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-1 text-amber-700">
                                These calls stay booked. If you can&apos;t make one, cancel it from Bookings — they&apos;ll get your booking link to pick another time.
                            </p>
                        </div>
                    )}

                    <div className="mt-1 flex justify-end gap-2">
                        <button type="button" onClick={onClose} className="h-10 rounded-lg border border-neutral-200 px-4 text-[11px] font-medium hover:bg-neutral-50">
                            Cancel
                        </button>
                        <button
                            type="button"
                            disabled={!start || !last}
                            onClick={() => {
                                if (!start || !last) return;
                                onAdd({ id: crypto.randomUUID?.() ?? String(Date.now()), start, end: last, title: note.trim() || "Unavailable" });
                                onClose();
                            }}
                            className="h-10 rounded-lg bg-neutral-900 px-4 text-[11px] font-medium text-white hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400"
                        >
                            Add unavailable days
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
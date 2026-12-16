"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import CopyHours from "./CopyHours";
import { Check, ChevronDown, Plus, ShieldCheck, X } from "lucide-react";
import { TIMES, endOptions, formatTime, isInUse, type Day, type Slot } from "./time";

type SelectProps = {
    label: string;
    value: number;
    options: number[];
    isDisabled?: (t: number) => boolean;
    onChange: (t: number) => void;
};

function TimeSelect({ label, value, options, isDisabled, onChange }: SelectProps) {
    const [open, setOpen] = useState(false);
    const root = useRef<HTMLDivElement>(null);
    const list = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const selected = list.current?.querySelector<HTMLElement>("[aria-selected=true]");
        if (selected && list.current) list.current.scrollTop = selected.offsetTop - 64;
        const onPointerDown = (e: PointerEvent) => {
            if (!root.current?.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener("pointerdown", onPointerDown);
        return () => document.removeEventListener("pointerdown", onPointerDown);
    }, [open]);

    return (
        <div ref={root} className="relative" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
            <button type="button" onClick={() => setOpen(!open)} aria-haspopup="listbox" aria-expanded={open} aria-label={label} className={`flex h-8 items-center gap-1 rounded-lg border bg-white px-2 text-[11px] ${open ? "border-neutral-900" : "border-neutral-200"}`}>
                {formatTime(value)}
                <ChevronDown className="size-3 text-neutral-500" />
            </button>
            {open && (
                <div className="absolute left-0 top-full z-20 mt-1 w-36 rounded-xl border border-neutral-200 bg-white p-1 shadow-lg">
                    <div ref={list} role="listbox" aria-label={label} className="relative max-h-52 overflow-y-auto">
                        {options.map((t) => {
                            const disabled = isDisabled?.(t) ?? false;
                            return (
                                <button
                                    key={t}
                                    type="button"
                                    role="option"
                                    aria-selected={t === value}
                                    disabled={disabled}
                                    onClick={() => {
                                        onChange(t);
                                        setOpen(false);
                                    }}
                                    className="flex h-8 w-full items-center justify-between rounded-md px-2 text-[11px] hover:bg-neutral-100 aria-selected:bg-neutral-100 disabled:cursor-not-allowed disabled:text-neutral-300 disabled:hover:bg-transparent"
                                >
                                    {formatTime(t)}
                                    {disabled ? <span className="text-[9px]">In use</span> : t === value && <Check className="size-3" />}
                                </button>
                            );
                        })}
                    </div>
                    <p className="border-t border-neutral-100 px-2 pb-1 pt-2 text-[9px] text-neutral-500">
                        Times already in your hours are greyed out.
                    </p>
                </div>
            )}
        </div>
    );
}

function AddSlot({ slots, onAdd, onCancel }: { slots: Slot[]; onAdd: (s: Slot) => void; onCancel: () => void }) {
    const free = (t: number) => !isInUse(t, slots) && endOptions(t, slots).length > 0;
    const [start, setStart] = useState(() => {
        const last = Math.max(0, ...slots.map((s) => s.end));
        const candidates = TIMES.filter(free);
        return candidates.find((t) => t >= (last ? last + 60 : 540)) ?? candidates[0];
    });
    const [end, setEnd] = useState(() => {
        if (start === undefined) return 0;
        const ends = endOptions(start, slots);
        return ends.filter((t) => t <= start + 120).at(-1) ?? ends[0];
    });

    if (start === undefined)
        return (
            <span className="flex items-center gap-2 text-[11px] text-neutral-500">
                No free time left
                <button type="button" onClick={onCancel} aria-label="Cancel" className="grid size-8 place-items-center"><X className="size-3.5" /></button>
            </span>
        );

    return (
        <div className="flex w-fit flex-wrap items-center gap-1.5 rounded-lg bg-neutral-100 p-1">
            <TimeSelect
                label="Start time"
                value={start}
                options={TIMES}
                isDisabled={(t) => !free(t)}
                onChange={(t) => {
                    setStart(t);
                    const ends = endOptions(t, slots);
                    if (!ends.includes(end)) setEnd(ends[0]);
                }}
            />
            <span className="text-[11px] text-neutral-500">–</span>
            <TimeSelect label="End time" value={end} options={endOptions(start, slots)} onChange={setEnd} />
            <button type="button" onClick={() => onAdd({ start, end })} aria-label="Confirm hours" className="grid size-8 place-items-center rounded-lg bg-neutral-900 text-white hover:bg-neutral-700">
                <Check className="size-3.5" />
            </button>
            <button type="button" onClick={onCancel} aria-label="Cancel" className="grid size-8 place-items-center rounded-lg text-neutral-500 hover:bg-neutral-200">
                <X className="size-3.5" />
            </button>
        </div>
    );
}

export default function WeeklyHours({ days, onChange }: { days: Day[]; onChange: (days: Day[]) => void }) {
    const [adding, setAdding] = useState<string | null>(null);
    const [copying, setCopying] = useState<string | null>(null);
    const closeCopy = useCallback(() => setCopying(null), []);
    const update = (name: string, patch: Partial<Day>) =>
        onChange(days.map((d) => (d.name === name ? { ...d, ...patch } : d)));

    return (
        <section className="rounded-xl border border-neutral-200 p-4">
            <h2 className="text-xs font-semibold text-neutral-900">Weekly hours</h2>
            <p className="mt-1.5 text-[11px] text-neutral-500">
                Set when you&apos;re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent&apos;s hours while it&apos;s on.
            </p>

            <ul className="mt-3 divide-y divide-neutral-100">
                {days.map((day) => (
                    <li key={day.name} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 py-2.5 md:grid-cols-[7.5rem_1fr_auto]">
                        <label className={`flex min-h-8 items-center gap-3 text-[11px] font-medium ${day.enabled ? "text-neutral-900" : "text-neutral-400"}`}>
                            <input
                                type="checkbox"
                                checked={day.enabled}
                                onChange={(e) => {
                                    update(day.name, { enabled: e.target.checked });
                                    if (adding === day.name) setAdding(null);
                                }}
                                className="size-4 accent-neutral-900"
                            />
                            {day.name}
                        </label>

                        <div className="order-last col-span-2 min-w-0 space-y-2 md:order-none md:col-span-1">
                            {day.enabled ? (
                                <>
                                    <div className="flex flex-wrap items-center gap-2">
                                        {day.slots.map((s) => (
                                            <span key={s.start} className="flex h-8 items-center rounded-lg border border-neutral-200 px-2.5 text-[11px]">
                                                {formatTime(s.start)} – {formatTime(s.end)}
                                            </span>
                                        ))}
                                        {adding !== day.name && (
                                            <button type="button" onClick={() => setAdding(day.name)} aria-label={`Add hours on ${day.name}`} className="grid size-8 place-items-center rounded-lg border border-neutral-200 hover:bg-neutral-100">
                                                <Plus className="size-3.5" />
                                            </button>
                                        )}
                                    </div>
                                    {adding === day.name && (
                                        <AddSlot
                                            slots={day.slots}
                                            onCancel={() => setAdding(null)}
                                            onAdd={(s) => {
                                                update(day.name, { slots: [...day.slots, s].sort((a, b) => a.start - b.start) });
                                                setAdding(null);
                                            }}
                                        />
                                    )}
                                </>
                            ) : (
                                <span className="text-[11px] text-neutral-400">Unavailable</span>
                            )}
                        </div>

                        <div className="relative">
                            <button
                                type="button"
                                disabled={!day.enabled || day.slots.length === 0}
                                onClick={() => setCopying(day.name)}
                                aria-haspopup="dialog"
                                aria-expanded={copying === day.name}
                                aria-label={`Copy ${day.name}'s hours`}
                                className="h-8 px-1 text-[10px] text-neutral-500 hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Copy
                            </button>
                            {copying === day.name && (
                                <CopyHours
                                    source={day}
                                    days={days}
                                    onClose={closeCopy}
                                    onCopy={(targets) => {
                                        setAdding(null);
                                        onChange(days.map((d) => targets.includes(d.name) ? { ...d, enabled: true, slots: day.slots.map((s) => ({ ...s })) } : d));
                                    }}
                                />
                            )}
                        </div>
                    </li>
                ))}
            </ul>

            <p className="mt-2 flex items-start gap-2 rounded-lg bg-stone-100 p-3 text-[10px] text-neutral-600">
                <ShieldCheck className="size-3.5 shrink-0" />
                Changes to your hours only apply to new bookings — calls already booked won&apos;t change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.
            </p>
        </section>
    );
}
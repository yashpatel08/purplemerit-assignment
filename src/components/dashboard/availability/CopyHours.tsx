"use client";

import { useEffect, useRef, useState } from "react";
import { formatTime, type Day } from "./time";

type Props = {
    source: Day;
    days: Day[];
    onCopy: (targets: string[]) => void;
    onClose: () => void;
};

const weekend = ["Saturday", "Sunday"];

const hasSameHours = (a: Day, b: Day) =>
    b.enabled &&
    a.slots.length === b.slots.length &&
    a.slots.every((s, i) => s.start === b.slots[i].start && s.end === b.slots[i].end);

function joinNames(names: string[]) {
    const short = names.map((n) => n.slice(0, 3));
    return short.length === 1 ? short[0] : `${short.slice(0, -1).join(", ")} and ${short.at(-1)}`;
}

export default function CopyHours({ source, days, onCopy, onClose }: Props) {
    const ref = useRef<HTMLDivElement>(null);
    const targets = days.filter((d) => d.name !== source.name);
    const matching = targets.filter((d) => hasSameHours(source, d)).map((d) => d.name);
    const [picked, setPicked] = useState(() => {
        const open = targets.filter((d) => d.enabled && !matching.includes(d.name));
        const weekdays = open.filter((d) => !weekend.includes(d.name));
        return (weekdays.length ? weekdays : open).map((d) => d.name);
    });

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        const onPointerDown = (e: PointerEvent) => {
            if (!ref.current?.contains(e.target as Node)) onClose();
        };
        document.addEventListener("keydown", onKey);
        document.addEventListener("pointerdown", onPointerDown);
        return () => {
            document.removeEventListener("keydown", onKey);
            document.removeEventListener("pointerdown", onPointerDown);
        };
    }, [onClose]);

    const toggle = (name: string) =>
        setPicked(picked.includes(name) ? picked.filter((n) => n !== name) : [...picked, name]);

    return (
        <div
            ref={ref}
            role="dialog"
            aria-labelledby="copy-hours-title"
            className="fixed inset-x-4 bottom-4 z-30 rounded-xl border border-neutral-200 bg-white p-4 text-left shadow-xl md:absolute md:inset-x-auto md:bottom-auto md:right-0 md:top-full md:mt-1 md:w-64"
        >
            <h3 id="copy-hours-title" className="text-[11px] font-semibold text-neutral-900">
                Copy {source.name}&apos;s hours to
            </h3>
            <p className="mt-1.5 text-[10px] text-neutral-500">
                {source.slots.map((s) => `${formatTime(s.start)} – ${formatTime(s.end)}`).join(", ")}
            </p>

            {matching.length > 0 && (
                <p className="mt-2 rounded-lg bg-stone-100 p-2 text-[10px] text-neutral-700">
                    {joinNames(matching)} already {matching.length === 1 ? "has" : "have"} these hours — nothing to copy there.
                </p>
            )}

            <ul className="mt-2">
                {targets.map((d) => {
                    const same = matching.includes(d.name);
                    return (
                        <li key={d.name}>
                            <label className={`flex h-9 items-center gap-3 text-[11px] ${same ? "cursor-not-allowed text-neutral-400" : "cursor-pointer text-neutral-800"}`}>
                                <input
                                    type="checkbox"
                                    checked={same || picked.includes(d.name)}
                                    disabled={same}
                                    onChange={() => toggle(d.name)}
                                    className="size-4 accent-neutral-900"
                                />
                                {d.name}
                                {(same || !d.enabled) && (
                                    <span className="ml-auto text-[9px] text-neutral-400">{same ? "Same hours" : "Turns it on"}</span>
                                )}
                            </label>
                        </li>
                    );
                })}
            </ul>

            <p className="mt-2 text-[9px] text-neutral-500">Replaces the hours on the days you pick.</p>

            <div className="mt-3 flex justify-end gap-2">
                <button type="button" onClick={onClose} className="h-9 rounded-lg border border-neutral-200 px-3 text-[10px] font-medium hover:bg-neutral-50">
                    Cancel
                </button>
                <button
                    type="button"
                    disabled={picked.length === 0}
                    onClick={() => {
                        onCopy(picked);
                        onClose();
                    }}
                    className="h-9 rounded-lg bg-neutral-900 px-3 text-[10px] font-medium text-white hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400"
                >
                    {picked.length === 1 ? `Copy to ${picked[0]}` : `Copy to ${picked.length} days`}
                </button>
            </div>
        </div>
    );
}
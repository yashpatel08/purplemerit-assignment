"use client";

import { useEffect } from "react";
import { Calendar, Clock, Phone, Video, Wallet, X } from "lucide-react";
import { firstName, type Request } from "./requests";

type Props = {
    request: Request;
    onClose: () => void;
    onAccept: () => void;
    onDecline: () => void;
};

const iconBox = "grid size-8 shrink-0 place-items-center rounded-lg bg-neutral-100 text-neutral-600";

export default function RequestSidePanel({ request: r, onClose, onAccept, onDecline }: Props) {
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [onClose]);

    const rows = [
        { icon: r.type === "Video" ? Video : Phone, label: "Call", value: `${r.type} call · ${r.length}` },
        { icon: Calendar, label: "When", value: `${r.when} IST`, hint: r.conflict?.replace(" · ", " — ") },
        { icon: Wallet, label: "Payment", value: `${r.price} paid`, hint: `Held safely until you accept. Refunded to ${firstName(r.name)} automatically if you decline.` },
    ];

    return (
        <div className="fixed inset-0 z-[60] bg-black/30" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div role="dialog" aria-modal="true" aria-labelledby="request-title" className="ml-auto flex h-full w-full flex-col bg-white shadow-xl sm:w-[22rem] sm:rounded-l-2xl">
                <div className="flex-1 overflow-y-auto p-4">
                    <div className="flex items-start gap-3 border-b border-neutral-100 pb-4">
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-neutral-100 text-xs font-medium">{r.name[0]}</span>
                        <div className="min-w-0 flex-1">
                            <h2 id="request-title" className="text-xs font-semibold text-neutral-900">{r.name}</h2>
                            <p className="mt-0.5 text-[10px] text-neutral-500">
                                {r.handle}{r.fanSince && ` · Fan since ${r.fanSince}`}
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2 text-[9px]">
                                <span className="rounded-full bg-neutral-100 px-2 py-1">{r.note}</span>
                                <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-amber-700">
                                    <Clock className="size-2.5" /> Respond in {r.respondIn}
                                </span>
                            </div>
                        </div>
                        <button type="button" onClick={onClose} aria-label="Close" autoFocus className="-mr-1 -mt-1 grid size-9 place-items-center rounded-md text-neutral-500 hover:bg-neutral-100">
                            <X className="size-4" />
                        </button>
                    </div>

                    <dl className="mt-4 space-y-4">
                        {rows.map(({ icon: Icon, label, value, hint }) => (
                            <div key={label} className="flex gap-3">
                                <span className={iconBox}><Icon className="size-4" /></span>
                                <div className="min-w-0">
                                    <dt className="text-[9px] text-neutral-500">{label}</dt>
                                    <dd className="mt-0.5 text-[11px] font-semibold text-neutral-900">{value}</dd>
                                    {hint && <dd className="mt-1 text-[10px] text-neutral-500">{hint}</dd>}
                                </div>
                            </div>
                        ))}
                    </dl>

                    <div className="mt-4 rounded-xl bg-neutral-100 p-3">
                        <p className="text-[9px] text-neutral-500">Message from {firstName(r.name)}</p>
                        <p className="mt-2 text-[11px] leading-relaxed text-neutral-800">“{r.message}”</p>
                    </div>
                </div>

                <div className="mx-4 flex justify-end gap-2 border-t border-neutral-100 py-3">
                    <button type="button" onClick={onDecline} className="h-10 rounded-lg border border-red-300 px-4 text-[11px] font-medium text-red-600 hover:bg-red-50">Decline</button>
                    <button type="button" onClick={onAccept} className="h-10 rounded-lg bg-neutral-900 px-4 text-[11px] font-medium text-white hover:bg-neutral-700">Accept</button>
                </div>
            </div>
        </div>
    );
}

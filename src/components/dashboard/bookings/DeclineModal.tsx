"use client";

import { useEffect, useState } from "react";
import { Wallet, X } from "lucide-react";
import { firstName, type Request } from "./requests";

const reasons = ["I'm not available then", "Not something I offer", "Fully booked this week", "Other"];

type Props = {
    request: Request;
    onClose: () => void;
    onDecline: (details: { reason: string; message: string; sendLink: boolean }) => void;
};

export default function DeclineModal({ request: r, onClose, onDecline }: Props) {
    const [reason, setReason] = useState(reasons[0]);
    const [message, setMessage] = useState("");
    const [sendLink, setSendLink] = useState(true);
    const name = firstName(r.name);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [onClose]);

    return (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-black/40" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className="pointer-events-none flex min-h-full items-center justify-center p-4">
                <form
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="decline-title"
                    onSubmit={(e) => {
                        e.preventDefault();
                        onDecline({ reason, message: message.trim(), sendLink });
                    }}
                    className="pointer-events-auto w-full max-w-[25rem] rounded-2xl bg-white p-5 shadow-xl"
                >
                    <div className="flex items-start justify-between gap-3">
                        <div>
                            <h2 id="decline-title" className="text-sm font-semibold text-neutral-900">Decline {name}&apos;s request?</h2>
                            <p className="mt-1 text-[10px] text-neutral-500">{r.when} · {r.type} · {r.length} · {r.price}</p>
                        </div>
                        <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 -mt-2 grid size-9 place-items-center rounded-md text-neutral-500 hover:bg-neutral-100">
                            <X className="size-4" />
                        </button>
                    </div>

                    <fieldset className="mt-4">
                        <legend className="text-[10px] font-medium text-neutral-800">Reason</legend>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {reasons.map((option) => (
                                <label key={option} className="flex h-9 cursor-pointer items-center rounded-full border border-neutral-200 px-3 text-[10px] has-checked:border-neutral-900 has-checked:bg-neutral-900 has-checked:text-white has-focus-visible:outline-2">
                                    <input type="radio" name="reason" value={option} checked={reason === option} onChange={() => setReason(option)} className="sr-only" />
                                    {option}
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    <label className="mt-4 block text-[10px] font-medium text-neutral-800">
                        Message for {name} <span className="font-normal text-neutral-400">(optional)</span>
                        <span className="mt-1.5 block font-normal text-neutral-500">{name} will see this. A short note on why helps.</span>
                        <span className="relative mt-2 block">
                            <textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                maxLength={300}
                                rows={3}
                                autoFocus
                                placeholder={`e.g. "So sorry ${name}, I'm travelling that day — would love to chat another time"`}
                                className="w-full resize-none rounded-xl border border-neutral-200 p-3 pb-6 text-base font-normal text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-neutral-900 sm:text-[11px]"
                            />
                            <span className="absolute bottom-3 right-3 text-[9px] font-normal text-neutral-400">{message.length} / 300</span>
                        </span>
                    </label>

                    <label className="mt-3 flex cursor-pointer items-start gap-3">
                        <input type="checkbox" checked={sendLink} onChange={(e) => setSendLink(e.target.checked)} className="mt-0.5 size-4 accent-neutral-900" />
                        <span>
                            <span className="block text-[10px] font-medium text-neutral-900">Send my booking link so {name} can pick another time</span>
                            <span className="mt-1 block text-[9px] text-neutral-500">They&apos;ll see your open times for the next 30 days.</span>
                        </span>
                    </label>

                    <p className="mt-4 flex items-center gap-2 rounded-lg bg-neutral-100 p-2.5 text-[10px] text-neutral-700">
                        <Wallet className="size-3.5 shrink-0" />
                        {name} gets {r.price} back automatically. The slot opens up for others.
                    </p>

                    <div className="mt-4 flex justify-end gap-2">
                        <button type="button" onClick={onClose} className="h-10 rounded-lg border border-neutral-200 px-4 text-[11px] font-medium hover:bg-neutral-50">Cancel</button>
                        <button type="submit" className="h-10 rounded-lg bg-red-600 px-4 text-[11px] font-medium text-white hover:bg-red-700">Decline request</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

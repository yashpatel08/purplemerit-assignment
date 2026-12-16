"use client";

import { useEffect } from "react";

type Props = {
    intent: "leave" | "switch";
    saving: boolean;
    onDiscard: () => void;
    onSave: () => void;
    onStay: () => void;
};

const copy = {
    leave: {
        body: "You changed your availability. If you leave now, these changes won't be saved.",
        save: "Save and leave",
        stay: "Keep editing",
    },
    switch: {
        body: "You changed your availability. Save the changes before you switch to Pricing, or they'll be lost.",
        save: "Save availability",
        stay: "Stay on Availability",
    },
};

export default function UnsavedChangesModal({ intent, saving, onDiscard, onSave, onStay }: Props) {
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && !saving && onStay();
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [saving, onStay]);

    const t = copy[intent];

    return (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-black/40 p-4" onClick={(e) => e.target === e.currentTarget && !saving && onStay()}>
            <div role="alertdialog" aria-modal="true" aria-labelledby="unsaved-title" aria-describedby="unsaved-body" className="w-full max-w-80 rounded-2xl bg-white p-5 shadow-xl">
                <h2 id="unsaved-title" className="text-xs font-semibold text-neutral-900">Save changes to availability?</h2>
                <p id="unsaved-body" className="mt-2 text-[11px] text-neutral-500">{t.body}</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                    <button type="button" disabled={saving} onClick={onDiscard} className="h-10 rounded-lg border border-neutral-200 text-[11px] font-medium hover:bg-neutral-50 disabled:opacity-50">
                        Discard
                    </button>
                    <button type="button" autoFocus disabled={saving} onClick={onSave} className="h-10 rounded-lg bg-neutral-900 text-[11px] font-medium text-white hover:bg-neutral-700 disabled:opacity-70">
                        {saving ? "Saving..." : t.save}
                    </button>
                </div>
                <button type="button" disabled={saving} onClick={onStay} className="mt-1 h-9 w-full text-[10px] font-medium text-neutral-700 hover:text-neutral-900 disabled:opacity-50">
                    {t.stay}
                </button>
            </div>
        </div>
    );
}
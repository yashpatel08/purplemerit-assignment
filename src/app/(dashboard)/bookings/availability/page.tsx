"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import UnsavedChangesModal from "@/components/dashboard/availability/UnsavedChangesModal";
import AddUnavailableDays, { describeRange, type BlockedRange } from "@/components/dashboard/availability/AddUnavailableDays";
import { ArrowLeft, ArrowUpRight, Calendar, Check, CircleDollarSign, Globe, X } from "lucide-react";
import WeeklyHours from "@/components/dashboard/availability/WeeklyHours";
import { initialDays } from "@/components/dashboard/availability/time";

const recommended = { gap: "15 min", notice: "24 hours", ahead: "30 days ahead" };
const rules = [
    { key: "gap", label: "Break between calls", options: ["None", "15 min", "30 min", "1 hour"] },
    { key: "notice", label: "Notice before a booking", options: ["2 hours", "12 hours", "24 hours", "48 hours"] },
    { key: "ahead", label: "Book up to", options: ["7 days ahead", "14 days ahead", "30 days ahead", "60 days ahead"] },
] as const;

const card = "rounded-xl border border-neutral-200 p-4";
const travelling: BlockedRange[] = [{ id: "1", start: "2026-10-15", end: "2026-10-18", title: "Travelling" }];

export default function AvailabilityPage() {
    const initial = {
        days: initialDays,
        timezone: "Asia/Kolkata (IST)",
        blocked: travelling,
        rules: { ...recommended },
    };
    const [saved, setSaved] = useState(initial);
    const [form, setForm] = useState(initial);
    const [copied, setCopied] = useState(false);
    const [adding, setAdding] = useState(false);
    const closeModal = useCallback(() => setAdding(false), []);
    const dirty = JSON.stringify(form) !== JSON.stringify(saved);

    const router = useRouter();
    const [tab, setTab] = useState<"availability" | "pricing">("availability");
    const [saving, setSaving] = useState(false);
    const [toast, setToast] = useState(false);
    const [pending, setPending] = useState<{ type: "leave"; href: string } | { type: "switch" } | null>(null);
    const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
    const stay = useCallback(() => setPending(null), []);

    useEffect(() => () => clearTimeout(toastTimer.current), []);

    useEffect(() => {
        if (!dirty) return;
        const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
        const onClick = (e: MouseEvent) => {
            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const link = (e.target as Element).closest?.("a[href]");
            if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
            const url = new URL(link.href);
            if (url.origin !== location.origin || url.pathname === location.pathname) return;
            e.preventDefault();
            e.stopPropagation();
            setPending({ type: "leave", href: url.pathname + url.search + url.hash });
        };
        window.addEventListener("beforeunload", onBeforeUnload);
        document.addEventListener("click", onClick, true);
        return () => {
            window.removeEventListener("beforeunload", onBeforeUnload);
            document.removeEventListener("click", onClick, true);
        };
    }, [dirty]);

    const save = async () => {
        setSaving(true);
        await new Promise((r) => setTimeout(r, 900)); // mock API call
        setSaved(form);
        try {
            localStorage.setItem("bookings-setup", "done");
        } catch { }
        setSaving(false);
        setToast(true);
        clearTimeout(toastTimer.current);
        toastTimer.current = setTimeout(() => setToast(false), 3000);
    };

    const proceed = () => {
        if (pending?.type === "leave") router.push(pending.href);
        if (pending?.type === "switch") setTab("pricing");
        setPending(null);
    };

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText("https://creator.link/aisha");
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch { }
    };

    return (
        <div className="pb-20">
            <Link href="/bookings" className="inline-flex items-center gap-1.5 py-1 text-[10px] text-neutral-600 hover:text-neutral-900">
                <ArrowLeft className="size-3" /> Bookings
            </Link>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-base font-semibold text-neutral-900">Availability &amp; pricing</h1>
                    <p className="mt-1 text-[11px] text-neutral-500">Set when people can book you, and what your calls cost.</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    <label className="flex h-9 items-center gap-2 rounded-lg border border-neutral-200 px-2.5 text-[10px]">
                        <Globe className="size-3.5" />
                        <select aria-label="Timezone" value={form.timezone} onChange={(e) => setForm({ ...form, timezone: e.target.value })} className="bg-transparent outline-none">
                            {["Asia/Kolkata (IST)", "Asia/Dubai (GST)", "Europe/London (GMT)", "America/New_York (ET)"].map((tz) => <option key={tz}>{tz}</option>)}
                        </select>
                    </label>
                    <button type="button" disabled={!dirty || saving} onClick={save} className={`h-9 rounded-lg bg-neutral-900 px-4 text-[11px] font-medium text-white hover:bg-neutral-700 ${saving ? "cursor-wait opacity-80" : "disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-neutral-400"}`}>
                        {saving ? "Saving..." : "Save availability"}
                    </button>
                </div>
            </div>

            <div role="tablist" className="mt-4 flex gap-2">
                {([["availability", "Availability", Calendar], ["pricing", "Pricing", CircleDollarSign]] as const).map(([id, label, Icon]) => (
                    <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={tab === id}
                        onClick={() => (id === "pricing" && dirty ? setPending({ type: "switch" }) : setTab(id))}
                        className="flex h-9 items-center gap-1.5 rounded-lg border border-neutral-200 px-3 text-[10px] font-medium text-neutral-700 aria-selected:border-neutral-900 aria-selected:bg-neutral-900 aria-selected:text-white"
                    >
                        <Icon className="size-3.5" />
                        {label}
                    </button>
                ))}
            </div>

            {tab === "pricing" ? (
                <div role="tabpanel" className="mt-4 grid min-h-64 place-items-center rounded-xl border border-dashed border-neutral-200 text-[11px] text-neutral-400">
                    Pricing
                </div>
            ) : (
                <div role="tabpanel" inert={saving} className="mt-4 grid items-start gap-3 xl:grid-cols-[minmax(0,1fr)_16rem]">
                    <WeeklyHours days={form.days} onChange={(days) => setForm({ ...form, days })} />

                    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-1">
                        <section className={card}>
                            <h2 className="text-[11px] font-semibold text-neutral-900">Unavailable days</h2>
                            <p className="mt-2 text-[10px] text-neutral-500">No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>
                            <ul className="mt-3 space-y-2">
                                {form.blocked.map((b) => (
                                    <li key={b.id} className="flex items-center gap-3 rounded-lg bg-neutral-100 p-2">
                                        <div className="text-center">
                                            <p className="text-[8px] uppercase text-neutral-500">{describeRange(b).month}</p>
                                            <p className="text-[11px] font-semibold">{describeRange(b).range}</p>
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-[10px] font-medium">{b.title}</p>
                                            <p className="text-[9px] text-neutral-500">Unavailable all day</p>
                                        </div>
                                        <button type="button" aria-label={`Remove ${b.title}`} onClick={() => setForm({ ...form, blocked: form.blocked.filter((x) => x.id !== b.id) })} className="grid size-8 place-items-center rounded-md text-neutral-500 hover:bg-neutral-200">
                                            <X className="size-3.5" />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                            <button type="button" onClick={() => setAdding(true)} className="mt-3 h-9 w-full rounded-lg border border-neutral-200 text-[10px] font-medium hover:bg-neutral-50">
                                Add unavailable days
                            </button>
                        </section>

                        <section className={card}>
                            <h2 className="text-[11px] font-semibold text-neutral-900">Booking rules</h2>
                            <p className="mt-2 text-[10px] text-neutral-500">Recommended settings — most creators keep these.</p>
                            <div className="mt-3 space-y-2">
                                {rules.map((r) => (
                                    <label key={r.key} className="flex items-center justify-between gap-2 text-[10px]">
                                        {r.label}
                                        <select value={form.rules[r.key]} onChange={(e) => setForm({ ...form, rules: { ...form.rules, [r.key]: e.target.value } })} className="h-8 rounded-lg bg-neutral-100 px-2 outline-none">
                                            {r.options.map((o) => <option key={o}>{o}</option>)}
                                        </select>
                                    </label>
                                ))}
                            </div>
                            <button type="button" onClick={() => setForm({ ...form, rules: { ...recommended } })} className="mt-2 py-1.5 text-[10px] font-medium text-neutral-700 hover:text-neutral-900">
                                Reset to recommended
                            </button>
                        </section>

                        <section className={card}>
                            <h2 className="text-[11px] font-semibold text-neutral-900">Barter collaborations</h2>
                            <p className="mt-2 text-[10px] text-neutral-500">Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.</p>
                            <p className="mt-2 flex items-center gap-2 text-[10px] font-medium">
                                <span className="size-1.5 shrink-0 rounded-full bg-neutral-900" />
                                Available to you — under 10,000 Instagram followers
                            </p>
                            <p className="mt-2 text-[10px] text-neutral-500">AI never takes a barter call, even if your AI agent is on. You&apos;ll handle those yourself.</p>
                        </section>
                    </div>
                </div>
            )}

            {pending && (
                <UnsavedChangesModal
                    intent={pending.type}
                    saving={saving}
                    onStay={stay}
                    onDiscard={() => {
                        setForm(saved);
                        proceed();
                    }}
                    onSave={async () => {
                        await save();
                        proceed();
                    }}
                />
            )}

            {toast && (
                <div role="status" className="fixed inset-x-4 bottom-20 z-40 mx-auto flex w-fit items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-[11px] font-medium text-white shadow-lg sm:bottom-4">
                    <Check className="size-3.5 shrink-0" />
                    Availability saved. Your booked calls stay as they are.
                </div>
            )}

            {adding && (
                <AddUnavailableDays
                    blocked={form.blocked}
                    onClose={closeModal}
                    onAdd={(range) => setForm({ ...form, blocked: [...form.blocked, range].sort((a, b) => a.start.localeCompare(b.start)) })}
                />
            )}

            <div className="fixed bottom-4 left-4 right-4 z-20 flex items-center gap-3 rounded-full border border-neutral-100 bg-white py-1.5 pl-4 pr-1.5 shadow-lg sm:left-auto">
                <Globe className="size-3.5 shrink-0" />
                <div className="min-w-0 flex-1">
                    <p className="text-[9px] text-neutral-500">Your booking page</p>
                    <p className="truncate text-[10px] font-semibold">creator.link/aisha</p>
                </div>
                <button type="button" onClick={copyLink} className="h-9 rounded-full border border-neutral-100 px-3 text-[10px] font-medium hover:bg-neutral-50">
                    {copied ? "Copied" : "Copy"}
                </button>
                <a href="https://creator.link/aisha" target="_blank" rel="noopener noreferrer" className="flex h-9 items-center gap-1.5 rounded-full bg-neutral-900 px-4 text-[10px] font-medium text-white hover:bg-neutral-700">
                    <ArrowUpRight className="size-3.5" /> Open
                </a>
            </div>
        </div>
    );
}
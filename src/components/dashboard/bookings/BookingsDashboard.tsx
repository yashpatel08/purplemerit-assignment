"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import DeclineModal from "./DeclineModal";
import RequestSidePanel from "./RequestSidePanel";
import { firstName, initialRequests, type CallType, type Request } from "./requests";
import {
    Calendar, Check, ChevronRight, Clock, MoreHorizontal, Phone, Radio,
    Sparkles, TrendingUp, Video,
} from "lucide-react";
import { useCall } from "@/components/dashboard/calls/CallContext";

type Upcoming = {
    id: string; name: string; type: CallType; length: string; price: string;
    day: string; date: string; time: string;
};

const stats = ["Total live streams", "Total video calls", "Total audio calls", "Total bookings"];

const initialUpcoming: Upcoming[] = [
    { id: "kabir", name: "Kabir Singh", type: "Video", length: "30 min", price: "₹1,500", day: "Today", date: "5", time: "4:00 – 4:30 PM" },
    { id: "ananya", name: "Ananya Rao", type: "Voice", length: "15 min", price: "₹800", day: "Wed", date: "7", time: "6:00 – 6:15 PM" },
    { id: "meera", name: "Meera Iyer", type: "Video", length: "30 min", price: "₹1,500", day: "Sat", date: "10", time: "12:00 – 12:30 PM" },
];

const NEXT_ID = "kabir";
const icons = { Video, Voice: Phone };
const outline = "flex h-9 items-center justify-center rounded-lg border border-neutral-200 px-3 text-[10px] font-medium hover:bg-neutral-50";
const avatar = "grid size-7 shrink-0 place-items-center rounded-full bg-neutral-100 text-[10px] font-medium";
const count = "rounded-full bg-neutral-100 px-2 py-0.5 text-[9px]";

function until(minutes: number) {
    const h = Math.floor(minutes / 60);
    return h ? `${h}h ${minutes % 60}m` : `${minutes} min`;
}

function NextCallCard() {
    const { phase, minutes } = useCall();
    if (phase === "ended") return null;
    const live = phase === "live";
    return (
        <div className="rounded-xl bg-[#19181d] p-3 text-white">
            <div className="flex items-center justify-between text-[9px]">
                <span className="rounded-full bg-white/10 px-2.5 py-1">{live ? "Live now" : "Next call"}</span>
                <span className="text-neutral-300">
                    {live ? (minutes < 1 ? "Started just now" : `Started ${minutes} min ago`) : `in ${until(minutes)}`}
                </span>
            </div>
            <div className="mt-3 flex items-center gap-3">
                <span className="grid size-8 place-items-center rounded-full bg-white/10 text-[11px]">K</span>
                <div>
                    <p className="text-[11px] font-semibold">Kabir Singh</p>
                    <p className="mt-0.5 text-[9px] text-neutral-400">Today · 4:00 PM · Video · 30 min</p>
                </div>
            </div>
            <button type="button" disabled={phase === "scheduled"} className={`mt-3 h-9 w-full rounded-lg text-[10px] font-medium disabled:cursor-not-allowed disabled:opacity-40 ${live ? "bg-red-600 text-white hover:bg-red-700" : "bg-white text-neutral-900 hover:bg-neutral-200"}`}>
                {live ? "Join now" : phase === "scheduled" ? "Opens at 3:50 PM" : "Join call"}
            </button>
            <p className="mt-3 text-[9px] text-neutral-500">
                {live ? "Kabir is waiting for you." : phase === "scheduled" ? "You can join 10 minutes before the call." : "Check your camera and mic in the lobby before Kabir joins."}
            </p>
        </div>
    );
}

function UpcomingRow({ call, onMore }: { call: Upcoming; onMore: () => void }) {
    const { phase, minutes } = useCall();
    const Icon = icons[call.type];
    const isNext = call.id === NEXT_ID;
    const live = isNext && phase === "live";
    const soon = isNext && phase === "soon";
    return (
        <li className="flex flex-wrap items-center gap-3 p-3">
            <div className={`grid size-11 shrink-0 place-content-center rounded-lg text-center ${isNext ? "bg-[#19181d] text-white" : "bg-neutral-100 text-neutral-900"}`}>
                <span className="text-[8px] uppercase opacity-70">{call.day}</span>
                <span className="text-xs font-semibold">{call.date}</span>
            </div>
            <span className={avatar}>{call.name[0]}</span>
            <div className="min-w-0 flex-1 basis-32">
                <p className="text-[11px] font-semibold text-neutral-900">{call.name}</p>
                <p className="mt-1 flex items-center gap-1.5 text-[9px] text-neutral-500">
                    <Icon className="size-3 shrink-0" />
                    {call.time} · {call.type} · {call.length} · {call.price}
                </p>
            </div>
            <div className="ml-auto flex items-center gap-2">
                {soon && (
                    <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] text-emerald-700">
                        <Clock className="size-3" /> Starts in {minutes} min
                    </span>
                )}
                {live && (
                    <span className="flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-[9px] text-red-600">
                        <span className="size-1.5 rounded-full bg-red-600" /> Live
                    </span>
                )}
                {isNext && phase === "scheduled" ? (
                    <span className="flex items-center gap-1.5 text-[9px] text-neutral-500">
                        <Clock className="size-3" /> Starts in {until(minutes)}
                    </span>
                ) : soon || live ? (
                    <button type="button" className={`flex h-9 items-center gap-1.5 rounded-lg px-3 text-[10px] font-medium text-white ${live ? "bg-red-600 hover:bg-red-700" : "bg-neutral-900 hover:bg-neutral-700"}`}>
                        <Video className="size-3.5" /> {live ? "Join now" : "Join"}
                    </button>
                ) : (
                    <button type="button" className={outline}>Details</button>
                )}
                <button type="button" onClick={onMore} aria-label={`More options for ${call.name}`} className="grid size-9 place-items-center rounded-lg text-neutral-500 hover:bg-neutral-100">
                    <MoreHorizontal className="size-4" />
                </button>
            </div>
        </li>
    );
}

export default function BookingsDashboard() {
    const [requests, setRequests] = useState(initialRequests);
    const [upcoming, setUpcoming] = useState(initialUpcoming);

    const [viewing, setViewing] = useState<Request | null>(null);
    const [declining, setDeclining] = useState<Request | null>(null);
    const [showCancelAll, setShowCancelAll] = useState(false);
    const [toast, setToast] = useState<{ text: string; undo: () => void } | null>(null);
    const closePanel = useCallback(() => setViewing(null), []);
    const closeDecline = useCallback(() => setDeclining(null), []);

    useEffect(() => {
        if (!toast) return;
        const id = setTimeout(() => setToast(null), 6000);
        return () => clearTimeout(id);
    }, [toast]);

    const accept = (r: Request) => {
        setViewing(null);
        setToast(null);
        setRequests(requests.filter((x) => x.id !== r.id));
        setUpcoming([...upcoming, r]);
    };
    const openDecline = (r: Request) => {
        setViewing(null);
        setDeclining(r);
    };
    // Mock only: in production, delay the refund until the undo window closes
    const decline = (r: Request) => {
        const before = requests;
        setDeclining(null);
        setRequests(requests.filter((x) => x.id !== r.id));
        setToast({
            text: `Request declined. ${firstName(r.name)} is refunded ${r.price}.`,
            undo: () => setRequests(before),
        });
    };
    const cancelAll = () => {
        const before = upcoming;
        setShowCancelAll(false);
        setUpcoming([]);
        setToast({ text: "All upcoming calls cancelled.", undo: () => setUpcoming(before) });
    };

    return (
        <>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-lg font-semibold text-neutral-900">Bookings</h1>
                    <p className="mt-1 text-[11px] text-neutral-500">Manage 1:1 call requests from fans and brands, and your upcoming calls.</p>
                </div>
                <Link href="/bookings/availability" className={`${outline} gap-2 sm:w-fit`}>
                    <Calendar className="size-3.5" /> Manage availability &amp; Pricing
                </Link>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
                {stats.map((label) => (
                    <div key={label} className="rounded-xl border border-neutral-100 p-2">
                        <div className="rounded-lg bg-stone-100 p-2">
                            <p className="flex items-center gap-1.5 text-[10px] text-neutral-500">
                                <Radio className="size-3 shrink-0 text-violet-500" /> {label}
                            </p>
                            <p className="mt-1 text-xs font-semibold text-neutral-900">1,000</p>
                        </div>
                        <p className="mt-3 flex items-center gap-1.5 px-1 pb-1 text-[10px] text-neutral-400">
                            <TrendingUp className="size-3 text-emerald-600" />
                            <span className="font-medium text-emerald-600">+12</span> from last week
                        </p>
                    </div>
                ))}
            </div>

            <div className="mt-4 grid items-start gap-3 border-t border-neutral-100 pt-4 xl:grid-cols-[minmax(0,1fr)_16rem]">
                <div className="order-last min-w-0 xl:order-none">
                    <div className="flex justify-end">
                        <button type="button" className="flex h-8 items-center gap-1 text-[10px] font-medium">
                            Past calls <ChevronRight className="size-3" />
                        </button>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                        <h2 className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-wider text-neutral-600">
                            Needs your response <span className={count}>{requests.length}</span>
                        </h2>
                        <p className="text-[9px] text-neutral-400">Unanswered requests expire after 48h, or 2h before the call</p>
                    </div>

                    <ul className="mt-2 space-y-2">
                        {requests.length === 0 && (
                            <li className="rounded-xl border border-dashed border-neutral-200 p-6 text-center text-[11px] text-neutral-400">You&apos;re all caught up.</li>
                        )}
                        {requests.map((r) => {
                            const Icon = icons[r.type];
                            return (
                                <li key={r.id} className="rounded-xl border border-neutral-200 p-3">
                                    <div className="flex items-start gap-3">
                                        <span className={avatar}>{r.name[0]}</span>
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                                <p className="text-[11px] font-semibold text-neutral-900">{r.name}</p>
                                                <span className="flex items-center gap-1 text-[9px] text-neutral-600">
                                                    <Icon className="size-3" /> {r.type} · {r.length}
                                                </span>
                                            </div>
                                            <p className="mt-1 text-[9px] text-neutral-500">{r.handle} · {r.note}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[11px] font-semibold">{r.price}</p>
                                            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-[9px] text-amber-700">
                                                <Clock className="size-2.5" /> Respond in {r.respondIn}
                                            </span>
                                        </div>
                                    </div>
                                    <p className="mt-2 flex items-center gap-2 text-[10px] text-neutral-700">
                                        <Calendar className="size-3" /> {r.when}
                                    </p>
                                    {r.conflict && (
                                        <p className="mt-2 flex w-fit items-center gap-1.5 rounded-md bg-neutral-100 px-2 py-1 text-[9px] text-neutral-600">
                                            <Clock className="size-2.5 shrink-0" /> {r.conflict}
                                        </p>
                                    )}
                                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                                        <button type="button" onClick={() => setViewing(r)} className="flex h-9 items-center gap-1 text-[10px] font-medium">
                                            View details <ChevronRight className="size-3" />
                                        </button>
                                        <div className="ml-auto flex gap-2">
                                            <button type="button" onClick={() => openDecline(r)} className={outline}>Decline</button>
                                            <button type="button" onClick={() => accept(r)} className="h-9 rounded-lg bg-neutral-900 px-3 text-[10px] font-medium text-white hover:bg-neutral-700">Accept</button>
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>

                    <h2 className="mt-4 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-wider text-neutral-600">
                        Upcoming <span className={count}>{upcoming.length}</span>
                    </h2>
                    <ul className="mt-2 divide-y divide-neutral-100 rounded-xl border border-neutral-200">
                        {upcoming.length === 0 && (
                            <li className="p-6 text-center text-[11px] text-neutral-400">No upcoming calls.</li>
                        )}
                        {upcoming.map((call) => <UpcomingRow key={call.id} call={call} onMore={() => setShowCancelAll(!showCancelAll)} />)}
                    </ul>
                    {showCancelAll && upcoming.length > 0 && (
                        <div className="mt-4 flex justify-center">
                            <button type="button" onClick={cancelAll} className="h-10 rounded-lg bg-red-600 px-4 text-[10px] font-medium text-white hover:bg-red-700">
                                Cancel all upcoming calls
                            </button>
                        </div>
                    )}
                </div>

                <aside className="space-y-2">
                    {upcoming.some((c) => c.id === NEXT_ID) && <NextCallCard />}
                    <div className="flex items-center gap-2 rounded-xl border border-neutral-200 p-3 text-[10px]">
                        <Sparkles className="size-3.5 shrink-0" />
                        <p className="min-w-0 flex-1 font-medium">Your AI agent spoke with 2 brands — Zomato and Lenskart</p>
                        <button type="button" className="flex h-8 items-center gap-0.5 font-medium">
                            View all <ChevronRight className="size-3" />
                        </button>
                    </div>
                </aside>
            </div>

            {viewing && (
                <RequestSidePanel request={viewing} onClose={closePanel} onAccept={() => accept(viewing)} onDecline={() => openDecline(viewing)} />
            )}
            {declining && (
                <DeclineModal request={declining} onClose={closeDecline} onDecline={() => decline(declining)} />
            )}
            {toast && (
                <div role="status" className="fixed inset-x-4 bottom-4 z-40 mx-auto flex w-fit items-center gap-2 rounded-lg bg-emerald-600 py-1 pl-4 pr-2 text-[11px] font-medium text-white shadow-lg">
                    <Check className="size-3.5 shrink-0" />
                    <span>{toast.text}</span>
                    <button
                        type="button"
                        onClick={() => {
                            toast.undo();
                            setToast(null);
                        }}
                        className="h-9 px-2 underline"
                    >
                        Undo
                    </button>
                </div>
            )}
        </>
    );
}

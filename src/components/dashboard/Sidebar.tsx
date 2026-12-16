"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
    BarChart3, BookOpen, Calendar, ChevronRight, ChevronsUpDown, Handshake,
    House, Images, Menu, MessageCircle, Wallet, X, Zap, type LucideIcon,
} from "lucide-react";

type Item = { label: string; icon: LucideIcon; href?: string; badge?: number };

const groups: { title: string; items: Item[] }[] = [
    {
        title: "Overview",
        items: [
            { label: "Home", icon: House },
            { label: "Bookings", icon: Calendar, href: "/bookings" },
            { label: "Messages", icon: MessageCircle },
            { label: "Analytics", icon: BarChart3 },
        ],
    },
    {
        title: "Main",
        items: [
            { label: "Brands & Work", icon: Handshake, badge: 3 },
            { label: "DM Automation", icon: Zap },
            { label: "Scheduling Posts", icon: Images },
        ],
    },
    {
        title: "More",
        items: [
            { label: "Wallet & Earnings", icon: Wallet },
            { label: "Learn & Earn", icon: BookOpen },
        ],
    },
];

export default function Sidebar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);

    return (
        <>
            <div className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-neutral-200 bg-[#FFFFFF] px-4 lg:hidden">
                <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" className="grid size-10 place-items-center rounded-md hover:bg-neutral-100">
                    <Menu className="size-5" />
                </button>
                <span className="text-sm font-semibold">Creators.app</span>
            </div>

            {open && <div onClick={close} className="fixed inset-0 z-40 bg-black/30 lg:hidden" />}

            <aside className={`fixed inset-y-0 left-0 z-50 flex w-60 flex-col  border-r border-neutral-200 bg-[#f5f6fa] p-3 transition-[translate,visibility] lg:visible lg:sticky lg:top-0 lg:z-auto lg:h-dvh lg:w-56 lg:shrink-0 lg:translate-x-0 ${open ? "visible translate-x-0" : "invisible -translate-x-full"}`}>
                <div className="flex items-center gap-2 px-1 py-1">
                    <span className="size-5 rounded-md bg-neutral-900" />
                    <span className="text-xs font-semibold text-neutral-900">Creators.app</span>
                    <button type="button" onClick={close} aria-label="Close menu" className="ml-auto grid size-9 place-items-center rounded-md hover:bg-neutral-200 lg:hidden">
                        <X className="size-4" />
                    </button>
                </div>

                <p className="mt-3 px-1 text-[9px] uppercase tracking-wider text-neutral-500">Your website</p>
                <div className="mt-2 flex items-center gap-2 rounded-lg border border-neutral-200 bg-white p-2">
                    <span className="grid size-7 place-items-center rounded-full bg-neutral-800 text-[9px] text-white">AK</span>
                    <span className="min-w-0 flex-1 truncate text-[10px] text-black">creators.app/aanya</span>
                    <ChevronRight className="size-3.5 text-neutral-500" />
                </div>

                {groups.map((group) => (
                    <nav key={group.title} aria-label={group.title} className="mt-3">
                        <p className="px-2 text-[9px] uppercase tracking-wider text-neutral-500">{group.title}</p>
                        <ul className="mt-2 space-y-0.5">
                            {group.items.map(({ label, icon: Icon, href, badge }) => {
                                const active = !!href && pathname.startsWith(href);
                                const cls = `flex h-9 w-full items-center gap-2.5 rounded-lg border px-2 text-left text-[11px] text-neutral-700 ${active ? "border-neutral-200 bg-white" : "border-transparent hover:bg-neutral-200/50"}`;
                                const content = (
                                    <>
                                        <Icon className="size-3.5" />
                                        <span className="flex-1">{label}</span>
                                        {badge && <span className="grid size-4 place-items-center rounded-full bg-red-500 text-[9px] text-white">{badge}</span>}
                                    </>
                                );
                                return (
                                    <li key={label}>
                                        {href ? (
                                            <Link href={href} onClick={close} aria-current={active ? "page" : undefined} className={cls}>{content}</Link>
                                        ) : (
                                            <button type="button" className={cls}>{content}</button>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                ))}

                <div className="mt-auto pt-6">
                    <div className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-white p-2">
                        <span className="grid size-7 place-items-center rounded-full bg-neutral-800 text-[9px] text-white">KD</span>
                        <div className="min-w-0 flex-1">
                            <p className="text-[10px] font-medium">Karina Dang</p>
                            <p className="truncate text-[9px] text-neutral-500">karinadang.design@gmail.com</p>
                        </div>
                        <ChevronsUpDown className="size-3.5 text-neutral-500" />
                    </div>
                </div>
            </aside>
        </>
    );
}

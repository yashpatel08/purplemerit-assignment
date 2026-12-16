"use client";

import { DM_Sans, Figtree, Geist, Inter } from "next/font/google";
import { useState } from "react";
import type { Profile } from "./ProfileStep";

const geist = Geist({ subsets: ["latin"] });
const figtree = Figtree({ subsets: ["latin"] });
const dmSans = DM_Sans({ subsets: ["latin"] });
const inter = Inter({ subsets: ["latin"] });

const colors = [
    { name: "Purple", value: "#5b2eff" },
    { name: "Charcoal", value: "#000000" },
    { name: "Orange", value: "#ff5200" },
    { name: "Red", value: "#e8281e" },
];

const fonts = [
    { name: "Geist", font: geist },
    { name: "Figtree", font: figtree },
    { name: "DM Sans", font: dmSans },
    { name: "Inter", font: inter },
];

const perks = [
    { text: "Post exclusive content for your subscribers", icon: "M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5" },
    { text: "Sell memberships & one-off unlocks", icon: "M3 6h18v12H3zM3 10h18" },
    { text: "Replace every other bio link with this one", icon: "M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1" },
];

const tile = "bg-[#d0cec9]";

type Props = {
    profile: Profile;
    onComplete: () => void;
    onSkip: () => void;
};

export default function WebsitePreview({ profile, onComplete, onSkip }: Props) {
    const [color, setColor] = useState(colors[0].value);
    const [font, setFont] = useState(fonts[0].name);
    const selectedFont = (fonts.find((f) => f.name === font) ?? fonts[0]).font;
    const accent = { backgroundColor: color };

    return (
        <div role="dialog" aria-modal="true" aria-labelledby="website-title" className="fixed inset-0 z-[60] overflow-y-auto bg-white">
            <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
                <header className="text-center">
                    <h1 id="website-title" className="text-2xl font-bold text-neutral-800">Here&apos;s your website</h1>
                    <p className="mt-1.5 text-sm text-neutral-500">Preview and customize the look — you can always change this later.</p>
                </header>

                <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
                    <div className="min-w-0 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm">
                        <div className="flex h-10 items-center gap-3 bg-stone-100 px-4">
                            <div className="flex gap-1.5">
                                {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-stone-300" />)}
                            </div>
                            <span className="min-w-0 truncate rounded-full bg-white px-3 py-1 text-[10px] text-neutral-500">
                                creators.app/{profile.username}
                            </span>
                        </div>

                        <div className={`${selectedFont.className} @container max-h-[34rem] overflow-y-auto text-neutral-800`}>
                            <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-2 text-[10px]">
                                <div className="flex gap-4">
                                    <span className="border-b border-neutral-800 py-1 font-semibold">Home</span>
                                    <span className="py-1 text-neutral-500">Discussion</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span>Log In</span>
                                    <span style={accent} className="rounded-md px-3 py-1.5 text-white">Join</span>
                                </div>
                            </div>

                            <div className="grid gap-3 p-4 @xl:grid-cols-[1fr_1.45fr] @3xl:grid-cols-[1.25fr_1.8fr_1fr]">
                                <aside className="space-y-3">
                                    <div className="overflow-hidden rounded-xl bg-stone-100">
                                        <div className="aspect-[4/3] rounded-b-xl bg-gradient-to-b from-slate-500 via-rose-200 to-slate-800 @xl:aspect-square" />
                                        <div className="px-3 pb-3 text-center">
                                            <div className="relative mx-auto -mt-7 size-14 overflow-hidden rounded-full border-2 bg-neutral-200" style={{ borderColor: color }}>
                                                {profile.avatar ? (
                                                    // eslint-disable-next-line @next/next/no-img-element
                                                    <img src={profile.avatar} alt="" className="size-full object-cover" />
                                                ) : (
                                                    <span className="grid size-full place-items-center text-lg text-neutral-500">{profile.firstName[0]?.toUpperCase()}</span>
                                                )}
                                            </div>
                                            <p className="mt-2 break-words text-xs font-semibold">{profile.firstName} {profile.lastName}</p>
                                            <p className="mt-1.5 text-[9px] leading-relaxed text-neutral-500">Sharing my work, behind-the-scenes moments and exclusive content with my community.</p>
                                            <div className="mt-3 grid grid-cols-2 gap-2 text-[9px]">
                                                <span style={accent} className="rounded-md py-1.5 text-white">Send Message</span>
                                                <span className="rounded-md bg-white py-1.5">Connect →</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="rounded-xl bg-stone-100 p-3">
                                        <p className="text-[10px] font-semibold">Highlights</p>
                                        <div className="mt-2 grid grid-cols-5 gap-1.5">
                                            {[0, 1, 2, 3, 4].map((i) => <span key={i} className="aspect-[3/4] rounded-md bg-stone-200/60" />)}
                                        </div>
                                    </div>
                                </aside>

                                <section className="min-w-0">
                                    <div className="flex flex-wrap gap-2 text-[9px]">
                                        <span className="rounded-full bg-neutral-800 px-3 py-1.5 text-white">All</span>
                                        <span className="rounded-full border border-neutral-200 px-3 py-1.5">Subscriber only</span>
                                        <span className="rounded-full border border-neutral-200 px-3 py-1.5">Locked</span>
                                    </div>
                                    <p className="mt-2 text-[9px] text-neutral-500">Pinned</p>
                                    <div className="mt-2 grid aspect-[8/5] grid-cols-[2.8fr_1fr_1fr] grid-rows-2 gap-0.5 overflow-hidden rounded-lg">
                                        <span className={`${tile} row-span-2`} />
                                        <span className={tile} /><span className={tile} /><span className={tile} />
                                        <span className="grid place-items-center bg-neutral-600 text-[10px] text-white">+3</span>
                                    </div>
                                    <p className="mt-2 border-b border-neutral-100 pb-3 text-[9px]">Sunday market day — here&apos;s everything I picked up this week</p>
                                    <p className="mt-3 text-[9px] leading-relaxed">Three things I wish someone had told me before my first year of creating: post consistently, talk to your audience and charge earlier than feels comfortable.</p>
                                    <div className="mt-3 grid aspect-[8/5] grid-cols-[1.4fr_1fr] grid-rows-2 gap-0.5 overflow-hidden rounded-lg">
                                        <span className={`${tile} row-span-2`} />
                                        <span className={tile} /><span className={tile} />
                                    </div>
                                </section>

                                <aside className="space-y-2 @xl:col-span-2 @3xl:col-span-1">
                                    <div className="flex aspect-[16/10] flex-col justify-end rounded-xl p-3 text-white @3xl:aspect-[14/13]" style={{ background: `linear-gradient(135deg, ${color}, #1c1530)` }}>
                                        <p className="text-[10px] font-semibold leading-snug">Live Q&amp;A: Building a Daily Morning Routine</p>
                                        <span className="mt-2 w-fit rounded-md bg-white px-2 py-1 text-[8px] text-neutral-800">Save my spot</span>
                                    </div>
                                    <div className="flex items-center justify-between py-1 text-[9px]">
                                        <span className="font-semibold">Membership tiers</span><span>View all →</span>
                                    </div>
                                    {[["Community", "₹199"], ["Inner Circle", "₹499"]].map(([name, price]) => (
                                        <div key={name} className="rounded-xl bg-stone-100 p-2.5">
                                            <p className="text-[9px]">{name}</p>
                                            <p className="mt-1 text-[11px] font-semibold">{price}<span className="text-[8px] font-normal text-neutral-500"> /mo</span></p>
                                            <span style={accent} className="mt-2 block rounded-md py-1.5 text-center text-[9px] text-white">Subscribe</span>
                                        </div>
                                    ))}
                                </aside>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="rounded-xl border border-neutral-200 p-5 shadow-sm">
                            <h2 className="text-base font-semibold text-neutral-800">Make it yours</h2>
                            <p className="mt-2 text-xs text-neutral-500">Pick a look for your site. You can change this anytime.</p>

                            <fieldset className="mt-5">
                                <legend className="text-xs text-neutral-500">Color</legend>
                                <div className="mt-3 flex flex-wrap gap-3">
                                    {colors.map((c) => (
                                        <label key={c.name} className="flex w-14 cursor-pointer flex-col items-center gap-1.5">
                                            <input type="radio" name="color" value={c.value} checked={color === c.value} onChange={() => setColor(c.value)} className="peer sr-only" />
                                            <span style={{ backgroundColor: c.value }} className="size-9 rounded-full ring-offset-2 peer-checked:ring-2 peer-checked:ring-neutral-800 peer-focus-visible:outline-2" />
                                            <span className="text-[10px] text-neutral-500">{c.name}</span>
                                        </label>
                                    ))}
                                </div>
                            </fieldset>

                            <fieldset className="mt-5">
                                <legend className="text-xs text-neutral-500">Font</legend>
                                <div className="mt-3 space-y-2">
                                    {fonts.map((f) => (
                                        <label key={f.name} className="flex h-11 cursor-pointer items-center gap-4 rounded-lg border border-transparent bg-stone-100 px-4 text-xs has-checked:border-neutral-700 has-focus-visible:outline-2">
                                            <input type="radio" name="font" value={f.name} checked={font === f.name} onChange={() => setFont(f.name)} className="sr-only" />
                                            <span className={`${f.font.className} text-sm`}>Aa</span>
                                            <span className={f.font.className}>{f.name}</span>
                                        </label>
                                    ))}
                                </div>
                            </fieldset>
                        </div>

                        <ul className="space-y-4 rounded-xl border border-neutral-200 p-5 shadow-sm">
                            {perks.map((p) => (
                                <li key={p.text} className="flex items-center gap-3 text-xs text-neutral-500">
                                    <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d={p.icon} />
                                    </svg>
                                    {p.text}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <button type="button" onClick={onComplete} style={accent} className="h-11 rounded-lg px-6 text-sm font-medium text-white transition-opacity hover:opacity-90">
                        Complete Building the Website
                    </button>
                    <button type="button" onClick={onSkip} className="h-11 rounded-lg border border-neutral-200 bg-neutral-50 px-6 text-sm font-medium text-neutral-700 hover:bg-neutral-100">
                        Skip to Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
}
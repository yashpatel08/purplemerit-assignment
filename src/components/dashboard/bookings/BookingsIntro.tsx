import Link from "next/link";

const href = "/bookings/availability";

export default function BookingsIntro() {
    return (
        <>
            <h1 className="text-lg font-semibold text-neutral-900">Bookings</h1>
            <p className="mt-1 text-xs text-neutral-500">Get booked for 1:1 calls by fans and brands.</p>

            <section className="relative mt-4 overflow-hidden rounded-2xl bg-[#19181d] px-6 py-10 text-white sm:px-9 md:py-14">
                <div aria-hidden="true" className="pointer-events-none absolute right-[-60px] top-1/2 hidden -translate-y-1/2 md:block">
                    {[440, 320, 200].map((size) => (
                        <span key={size} style={{ width: size, height: size }} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
                    ))}
                </div>

                <div className="relative flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
                    <div className="max-w-md">
                        <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-400">Bookings · 1:1 calls</p>
                        <h2 className="mt-4 text-2xl font-semibold leading-tight sm:text-3xl">
                            Get paid for your time, and let brands come to you
                        </h2>
                        <p className="mt-4 text-xs leading-relaxed text-neutral-300">
                            Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.
                        </p>
                        <Link href={href} className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-xs font-medium text-neutral-900 hover:bg-neutral-200">
                            Set up bookings <span aria-hidden="true">↗</span>
                        </Link>
                        <p className="mt-4 text-[10px] text-neutral-500">Takes about 3 minutes. Nothing goes live until you share your link.</p>
                    </div>

                    <div aria-hidden="true" className="mx-auto w-full max-w-60 md:mx-0 md:mr-6">
                        <div className="rotate-3 rounded-xl bg-white p-3 text-neutral-900 shadow-lg">
                            <div className="flex items-center gap-2">
                                <span className="grid size-6 place-items-center rounded-full bg-neutral-100 text-[10px]">P</span>
                                <div className="min-w-0 flex-1">
                                    <p className="text-[11px] font-medium">Priya Sharma</p>
                                    <p className="text-[9px] text-neutral-500">Video · 30 min · Thu 4:00 PM</p>
                                </div>
                                <span className="text-xs font-semibold">₹1,500</span>
                            </div>
                            <div className="mt-3 grid grid-cols-2 gap-1.5 text-center text-[10px] font-medium">
                                <span className="rounded-md border border-neutral-200 py-1.5">Decline</span>
                                <span className="rounded-md bg-neutral-900 py-1.5 text-white">Accept</span>
                            </div>
                        </div>
                        <div className="ml-auto mt-4 w-fit rounded-full bg-white px-3 py-1.5 text-[10px] font-medium text-neutral-800">
                            🤝 Nike wants a collab call
                        </div>
                    </div>
                </div>
            </section>

            <section className="mt-3 rounded-2xl border border-neutral-200">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 px-4 py-3 text-[10px]">
                    <p className="font-medium uppercase tracking-wider text-neutral-500">Get started · 2 steps + 2 s optional</p>
                    <div className="flex items-center gap-2 text-neutral-600">
                        <span className="h-0.5 w-4 rounded bg-neutral-200" />
                        <span className="h-0.5 w-4 rounded bg-neutral-200" />
                        0 of 2 done
                    </div>
                </div>
                <div className="grid divide-y divide-neutral-200 md:grid-cols-2 md:divide-x md:divide-y-0">
                    <div className="p-4">
                        <span className="grid size-6 place-items-center rounded-md bg-neutral-100 text-[10px] font-medium">1</span>
                        <h3 className="mt-3 text-xs font-semibold text-neutral-900">Set your hours &amp; prices</h3>
                        <p className="mt-2 text-[11px] text-neutral-500">Pick when people can book you and what each call costs — all on one page.</p>
                        <Link href={href} className="mt-4 inline-flex h-9 items-center rounded-lg bg-neutral-900 px-3 text-[11px] font-medium text-white hover:bg-neutral-700">
                            Set hours &amp; prices
                        </Link>
                    </div>
                    <div className="p-4">
                        <span className="grid size-6 place-items-center rounded-md bg-neutral-100 text-[10px] font-medium">2</span>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                            <h3 className="text-xs font-semibold text-neutral-900">Let AI take brand calls</h3>
                            <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[9px] text-neutral-500">Optional</span>
                        </div>
                        <p className="mt-2 text-[11px] text-neutral-500">Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.</p>
                    </div>
                </div>
            </section>
        </>
    );
}

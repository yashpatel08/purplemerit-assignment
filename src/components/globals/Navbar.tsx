"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import AuthModal from "@/components/auth/AuthModal";

const navLinks = [
    { label: "Nav 1", href: "#" },
    { label: "Nav 2", href: "#" },
    { label: "Nav 3", href: "#" },
    { label: "Nav 4", href: "#" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [authOpen, setAuthOpen] = useState(false);
    const close = () => setOpen(false);
    const openAuth = () => {
        setOpen(false);
        setAuthOpen(true);
    };
    const closeAuth = useCallback(() => setAuthOpen(false), []);

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-neutral-200 bg-[#fafafa]">
                <div className="relative flex h-14 items-center justify-between px-4 sm:px-6">
                    <Link href="/" aria-label="Home" className="h-5 w-24 bg-neutral-300" />

                    <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 lg:flex">
                        {navLinks.map(({ label, href }) => (
                            <Link key={label} href={href} className="text-sm text-neutral-500 transition-colors hover:text-neutral-900">
                                {label}
                            </Link>
                        ))}
                    </nav>

                    <div className="hidden items-center gap-5 md:flex">
                        <button type="button" onClick={openAuth} className="text-sm font-medium text-neutral-900 hover:text-neutral-600">
                            Sign in
                        </button>
                        <button type="button" onClick={openAuth} className="rounded-md bg-neutral-900 px-4 py-2 text-sm text-white transition-colors hover:bg-neutral-700">
                            Join as a Creator
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={() => setOpen(!open)}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? "Close menu" : "Open menu"}
                        className="grid size-10 place-items-center rounded-md hover:bg-neutral-100 lg:hidden"
                    >
                        <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
                        </svg>
                    </button>
                </div>

                {open && (
                    <div id="mobile-menu" className="border-t border-neutral-200 px-4 py-3 sm:px-6 lg:hidden">
                        <nav className="flex flex-col">
                            {navLinks.map(({ label, href }) => (
                                <Link key={label} href={href} onClick={close} className="py-2.5 text-sm text-neutral-600">
                                    {label}
                                </Link>
                            ))}
                        </nav>
                        <div className="mt-2 flex flex-col gap-2 md:hidden">
                            <button type="button" onClick={openAuth} className="rounded-md border border-neutral-300 py-2.5 text-center text-sm font-medium">
                                Sign in
                            </button>
                            <button type="button" onClick={openAuth} className="rounded-md bg-neutral-900 py-2.5 text-center text-sm text-white">
                                Join as a Creator
                            </button>
                        </div>
                    </div>
                )}
            </header>
            {authOpen && <AuthModal onClose={closeAuth} />}
        </>
    );
}

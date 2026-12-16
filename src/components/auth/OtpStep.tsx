"use client";

import { FormEvent, useEffect, useState } from "react";
import FieldError from "./FieldError";
import { checkOtp } from "./Mock";

const LENGTH = 6;
const COOLDOWN = 30;

type Props = {
    phone: string;
    onBack: () => void;
    onVerify: (code: string) => void;
};

export default function OtpStep({ phone, onBack, onVerify }: Props) {
    const [code, setCode] = useState("");
    const [focused, setFocused] = useState(false);
    const [error, setError] = useState(false);
    const [seconds, setSeconds] = useState(COOLDOWN);
    const isValid = code.length === LENGTH;

    useEffect(() => {
        if (seconds <= 0) return;
        const id = setTimeout(() => setSeconds(seconds - 1), 1000);
        return () => clearTimeout(id);
    }, [seconds]);

    const digits = phone.replace(/\D/g, "").slice(-10);
    const displayPhone = `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!isValid) return;
        if (!checkOtp(code)) return setError(true);
        onVerify(code);
    };

    return (
        <form onSubmit={handleSubmit} className="p-6 sm:p-8">
            <button type="button" onClick={onBack} aria-label="Back" className="-ml-2 grid size-9 place-items-center rounded-md text-neutral-500 hover:bg-neutral-100">
                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19 12H5m6-6l-6 6 6 6" />
                </svg>
            </button>

            <h2 id="auth-title" className="mt-3 text-sm font-medium text-neutral-800">
                Enter verification code
            </h2>
            <p className="mt-1.5 text-xs text-neutral-500">
                We sent a 6-digit code to {displayPhone}.
            </p>

            <div className="relative mt-5">
                <div className="grid grid-cols-6 gap-2 sm:gap-4" aria-hidden="true">
                    {Array.from({ length: LENGTH }, (_, i) => (
                        <div
                            key={i}
                            className={`grid h-11 place-items-center rounded-lg border text-sm font-medium text-neutral-900 ${error
                                    ? "border-red-500"
                                    : focused && i === Math.min(code.length, LENGTH - 1)
                                        ? "border-neutral-500"
                                        : "border-neutral-200"
                                }`}
                        >
                            {code[i]}
                        </div>
                    ))}
                </div>
                <input
                    value={code}
                    onChange={(e) => {
                        setCode(e.target.value.replace(/\D/g, "").slice(0, LENGTH));
                        setError(false);
                    }}
                    aria-invalid={error}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    aria-label="Verification code"
                    autoFocus
                    className="absolute inset-0 size-full text-base opacity-0"
                />
            </div>

            {error && <FieldError message="That code didn't match. Try again." />}

            <p className="mt-4 text-center text-[11px] text-neutral-500">
                Didn&apos;t get a code?{" "}
                {seconds > 0 ? (
                    <span>Resend in 0:{String(seconds).padStart(2, "0")}</span>
                ) : (
                    <button
                        type="button"
                        onClick={() => {
                            setCode("");
                            setError(false);
                            setSeconds(COOLDOWN);
                        }}
                        className="font-semibold text-neutral-900"
                    >
                        Resend
                    </button>
                )}
            </p>

            <button type="submit" disabled={!isValid} className="mt-4 h-10 w-full rounded-lg bg-neutral-900 text-xs font-medium text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400">
                Verify
            </button>
        </form>
    );
}
"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import ProfileStep, { type Profile } from "./ProfileStep";
import WebsitePreview from "./WebsitePreview";
import OtpStep from "./OtpStep";
import CheckInboxStep from "./CheckInboxStep";
import PasswordStep from "./PasswordStep";
import FieldError from "./FieldError";
import { EXISTING_EMAILS } from "./Mock";

const socialBtn =
    "flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-100";

export default function AuthModal({ onClose }: { onClose: () => void }) {
    const [mode, setMode] = useState<"email" | "phone">("email");
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [step, setStep] = useState<"identify" | "password" | "inbox" | "otp" | "profile">("identify");
    const [profile, setProfile] = useState<Profile | null>(null);
    const [emailError, setEmailError] = useState(false);
    const isPhone = mode === "phone";
    const isValid = isPhone
        ? /^(\+91)?[6-9]\d{9}$/.test(phone.replace(/[\s-]/g, ""))
        : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape" && !profile) onClose();
        };
        document.addEventListener("keydown", onKeyDown);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = "";
        };
    }, [onClose, profile]);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!isValid) {
            if (!isPhone) setEmailError(true);
            return;
        }
        setStep(isPhone ? "otp" : "password");
    };

    if (profile) {
        return (
            <WebsitePreview
                profile={profile}
                onComplete={() => {
                    // TODO: website builder screen
                }}
                onSkip={() => router.push("/bookings")}
            />
        );
    }

    return (
        <div
            className={`fixed inset-0 z-[60] overflow-y-auto bg-white/75 ${step !== "identify" ? "backdrop-blur-sm" : ""}`}
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div
                className="pointer-events-none flex min-h-full items-center justify-center p-4"
            >
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="auth-title"
                    className="pointer-events-auto w-full max-w-[400px] overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-lg"
                >
                    {step === "password" ? (
                        <PasswordStep
                            email={email}
                            isExisting={EXISTING_EMAILS.includes(email.toLowerCase())}
                            onBack={() => setStep("identify")}
                            onForgotPassword={() => setStep("inbox")}
                            onSubmit={() => setStep("profile")}
                        />
                    ) : step === "inbox" ? (
                        <CheckInboxStep
                            email={email}
                            onBack={() => setStep("password")}
                            onEdit={() => setStep("identify")}
                            onResend={() => {
                                // TODO: screen after "Resend link"
                            }}
                        />
                    ) : step === "otp" ? (
                        <OtpStep
                            phone={phone}
                            onBack={() => setStep("identify")}
                            onVerify={() => setStep("profile")}
                        />
                    ) : step === "profile" ? (
                        <ProfileStep
                            onSubmit={setProfile}
                        />
                    ) : (
                        <>
                            <div className="px-6 pb-6 pt-8 sm:px-8">
                                <div className="mx-auto size-12 rounded-full bg-[repeating-conic-gradient(#e5e5e5_0_25%,#f5f5f5_0_50%)] bg-[length:6px_6px]" />

                                <h2 id="auth-title" className="mt-6 text-center text-base font-semibold text-neutral-800">
                                    Welcome to Creators.app
                                </h2>
                                <p className="mt-1 text-center text-xs text-neutral-500">
                                    Please sign in or sign up below.
                                </p>

                                <form noValidate onSubmit={handleSubmit} className="mt-5">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <label htmlFor={mode} className="text-xs font-semibold text-neutral-800">
                                            {isPhone ? "Mobile number" : "Email"}
                                        </label>
                                        <button type="button" onClick={() => setMode(isPhone ? "email" : "phone")} className="flex items-center gap-1.5 py-1 text-xs font-medium text-neutral-700 hover:text-neutral-950">
                                            <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                                                {isPhone ? (
                                                    <>
                                                        <rect x="2" y="5" width="20" height="14" rx="2" />
                                                        <path d="M3 7l9 6 9-6" />
                                                    </>
                                                ) : (
                                                    <>
                                                        <rect x="6" y="2" width="12" height="20" rx="2" />
                                                        <path d="M11 18h2" />
                                                    </>
                                                )}
                                            </svg>
                                            {isPhone ? "Use Email" : "Use Mobile Number"}
                                        </button>
                                    </div>

                                    <input
                                        key={mode}
                                        id={mode}
                                        type={isPhone ? "tel" : "email"}
                                        inputMode={isPhone ? "tel" : "email"}
                                        autoComplete={isPhone ? "tel" : "email"}
                                        autoFocus
                                        value={isPhone ? phone : email}
                                        onChange={(e) =>
                                            isPhone
                                                ? setPhone(e.target.value.replace(/[^\d+\s-]/g, ""))
                                                : (setEmail(e.target.value), setEmailError(false))
                                        }
                                        aria-invalid={!isPhone && emailError}
                                        aria-describedby={!isPhone && emailError ? "email-error" : undefined}
                                        placeholder={isPhone ? "+91 00000 00000" : "you@email.com"}
                                        className="mt-2 h-11 w-full rounded-lg border border-neutral-200 px-3 text-base text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-neutral-400 aria-invalid:border-red-500 sm:text-sm"
                                    />
                                    {!isPhone && emailError && (
                                        <FieldError id="email-error" message="Please enter a valid email address." />
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isPhone ? !isValid : !email.trim()}
                                        className="mt-4 h-10 w-full rounded-lg bg-neutral-900 text-sm font-medium text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400"
                                    >
                                        {isPhone ? "Send Code" : "Continue with Email"}
                                    </button>
                                </form>
                            </div>

                            {!isPhone && (
                                <div className="space-y-2 border-t border-neutral-100 px-6 py-5 sm:px-8">
                                    <button type="button" className={socialBtn}>
                                        <svg className="size-4" viewBox="0 0 48 48" aria-hidden="true">
                                            <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.9-6.9C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l8 6.2C12.4 13.7 17.7 9.5 24 9.5z" />
                                            <path fill="#4285F4" d="M47 24.6c0-1.6-.2-3.1-.4-4.6H24v9h12.9c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 7.2-10.4 7.2-17.6z" />
                                            <path fill="#FBBC05" d="M10.5 28.6c-.5-1.5-.8-3-.8-4.6s.3-3.1.8-4.6l-8-6.2C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.9-6.2z" />
                                            <path fill="#34A853" d="M24 48c6.500 0 11.9-2.100 15.9-5.800l-7.7-6c-2.200 1.400-4.900 2.300-8.200 2.300-6.300 0-11.6-4.200-13.500-9.900l-8 6.200C6.500 42.6 14.600 48 24 48z" />
                                        </svg>
                                        Sign in with Google
                                    </button>
                                    <button type="button" className={socialBtn}>
                                        <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                                        </svg>
                                        Sign in with Apple
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

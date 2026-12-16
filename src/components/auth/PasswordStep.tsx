"use client";

import { FormEvent, useState } from "react";
import FieldError from "./FieldError";
import { checkPassword } from "./Mock";

type Props = {
    email: string;
    isExisting: boolean;
    onBack: () => void;
    onForgotPassword: () => void;
    onSubmit: (password: string) => void;
};

export default function PasswordStep({
    email,
    isExisting,
    onBack,
    onForgotPassword,
    onSubmit,
}: Props) {
    const [password, setPassword] = useState("");
    const [show, setShow] = useState(false);
    const [touched, setTouched] = useState(false);
    const [wrong, setWrong] = useState(false);

    const isValid = isExisting
        ? password.length > 0
        : password.length >= 8 &&
        /[A-Za-z]/.test(password) &&
        /\d/.test(password) &&
        /[^A-Za-z0-9\s]/.test(password);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!isValid) return;
        if (isExisting && !checkPassword(password)) return setWrong(true);
        onSubmit(password);
    };

    const error = isExisting
        ? wrong && "Incorrect password. Try again or reset it."
        : touched && password !== "" && !isValid &&
        "Password must be 8+ characters and include a letter, a number, and a symbol.";

    const title = isExisting ? "Enter your password" : "Create a password";

    return (
        <div className="p-6 sm:p-8">
            <button
                type="button"
                onClick={onBack}
                aria-label="Back"
                className="-ml-2 grid size-9 place-items-center rounded-md text-neutral-500 hover:bg-neutral-100"
            >
                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19 12H5m6-6l-6 6 6 6" />
                </svg>
            </button>

            <div className="mt-1 flex h-10 items-center gap-3 rounded-lg bg-stone-100 px-3">
                <span className="min-w-0 flex-1 truncate text-xs text-neutral-800">{email}</span>
                <button type="button" onClick={onBack} className="py-2 text-xs font-semibold text-neutral-900 hover:text-neutral-600">
                    Edit
                </button>
            </div>

            <h2 id="auth-title" className="mt-6 text-sm font-medium text-neutral-800">
                {title}
            </h2>
            <p className="mt-1.5 text-xs text-neutral-500">
                {isExisting
                    ? "Welcome back! Enter your password to continue."
                    : "You're creating a new Creators.app account."}
            </p>

            <form noValidate onSubmit={handleSubmit} className="mt-4">
                <div className="relative">
                    <input
                        type={show ? "text" : "password"}
                        aria-label={title}
                        autoComplete={isExisting ? "current-password" : "new-password"}
                        autoFocus
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value);
                            setWrong(false);
                        }}
                        onBlur={() => setTouched(true)}
                        aria-invalid={!!error}
                        aria-describedby={error ? "password-error" : undefined}
                        placeholder={title}
                        className="h-10 w-full rounded-lg border border-neutral-200 pl-3 pr-11 text-base text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-neutral-400 aria-invalid:border-red-500 sm:text-xs"
                    />
                    <button
                        type="button"
                        onClick={() => setShow(!show)}
                        aria-label={show ? "Hide password" : "Show password"}
                        className="absolute inset-y-0 right-0 grid w-11 place-items-center text-neutral-500 hover:text-neutral-800"
                    >
                        <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                            <circle cx="12" cy="12" r="3" />
                            {show && <path d="M3 3l18 18" />}
                        </svg>
                    </button>
                </div>

                {error && <FieldError id="password-error" message={error} />}

                {isExisting ? (
                    <div className="mt-1.5 flex justify-end">
                        <button type="button" onClick={onForgotPassword} className="py-1 text-xs font-semibold text-neutral-900 hover:text-neutral-600">
                            Forgot password?
                        </button>
                    </div>
                ) : error ? null : (
                    <p className="mt-2 text-[11px] text-neutral-500">
                        Use 8+ characters with a mix of letters, numbers &amp; symbols.
                    </p>
                )}

                <button
                    type="submit"
                    disabled={!isValid}
                    className="mt-4 h-10 w-full rounded-lg bg-neutral-900 text-xs font-medium text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400"
                >
                    {isExisting ? "Log In" : "Create Account"}
                </button>
            </form>
        </div>
    );
}
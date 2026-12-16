"use client";

type Props = {
    email: string;
    onBack: () => void;
    onEdit: () => void;
    onResend: () => void;
};

export default function CheckInboxStep({ email, onBack, onEdit, onResend }: Props) {
    return (
        <div className="p-6 sm:p-8">
            <button type="button" onClick={onBack} aria-label="Back" className="-ml-2 grid size-9 place-items-center rounded-md text-neutral-500 hover:bg-neutral-100">
                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19 12H5m6-6l-6 6 6 6" />
                </svg>
            </button>

            <div className="mt-1 flex h-10 items-center gap-3 rounded-lg bg-stone-100 px-3">
                <span className="min-w-0 flex-1 truncate text-xs text-neutral-800">{email}</span>
                <button type="button" onClick={onEdit} className="py-2 text-xs font-semibold text-neutral-900 hover:text-neutral-600">
                    Edit
                </button>
            </div>

            <h2 id="auth-title" className="mt-6 text-sm font-medium text-neutral-800">
                Check your inbox
            </h2>
            <p className="mt-1.5 break-words text-xs text-neutral-500">
                We&apos;ve sent a password reset link to {email}.
            </p>

            <button type="button" onClick={onBack} className="mt-5 h-10 w-full rounded-lg bg-neutral-900 text-xs font-medium text-white transition-colors hover:bg-neutral-700">
                Back to Log In
            </button>

            <p className="mt-4 text-[11px] text-neutral-500">
                Didn&apos;t get it?{" "}
                <button type="button" onClick={onResend} className="font-semibold text-neutral-700 hover:text-neutral-900">
                    Resend link
                </button>
            </p>
        </div>
    );
}

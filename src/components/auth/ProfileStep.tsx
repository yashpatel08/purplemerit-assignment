"use client";

import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import CropPhoto from "./CropPhoto";
import FieldError from "./FieldError";
import { isUsernameTaken } from "./Mock";

const MAX_SIZE = 5 * 1024 * 1024;

export type Profile = {
    firstName: string;
    lastName: string;
    username: string;
    avatar: string | null;
};

const inputClass =
    "mt-1.5 h-10 w-full min-w-0 rounded-lg border border-neutral-200 px-3 text-base text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-neutral-400 aria-invalid:border-red-500 sm:text-xs";
const labelClass = "block text-[11px] font-medium text-neutral-800";

export default function ProfileStep({
    onSubmit,
}: {
    onSubmit: (profile: Profile) => void;
}) {
    const fileRef = useRef<HTMLInputElement>(null);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [username, setUsername] = useState("");
    const [avatar, setAvatar] = useState<string | null>(null);
    const [cropSrc, setCropSrc] = useState<string | null>(null);
    const [fileName, setFileName] = useState("");
    const [photoError, setPhotoError] = useState("");
    const [taken, setTaken] = useState(false);

    useEffect(() => {
        return () => {
            if (cropSrc) URL.revokeObjectURL(cropSrc);
        };
    }, [cropSrc]);

    const isValid =
        firstName.trim() !== "" &&
        lastName.trim() !== "" &&
        /^[a-z0-9._]{3,30}$/.test(username);

    const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        e.target.value = ""; // allow picking the same file again
        if (!file) return;
        if (!["image/png", "image/jpeg"].includes(file.type))
            return setPhotoError("Unsupported file. Please use a PNG or JPG.");
        if (file.size > MAX_SIZE)
            return setPhotoError("This file is too large. Please use a PNG or JPG under 5MB.");
        setPhotoError("");
        setFileName(file.name);
        setCropSrc(URL.createObjectURL(file));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!isValid) return;
        if (!avatar) return setPhotoError(photoError || "A profile photo is required.");
        if (isUsernameTaken(username)) return setTaken(true);
        onSubmit({
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            username,
            avatar,
        });
    };

    if (cropSrc) {
        return (
            <CropPhoto
                src={cropSrc}
                fileName={fileName}
                onCancel={() => setCropSrc(null)}
                onSave={(dataUrl) => {
                    setAvatar(dataUrl);
                    setCropSrc(null);
                }}
            />
        );
    }

    return (
        <form onSubmit={handleSubmit} className="p-6 sm:p-8">
            <h2 id="auth-title" className="text-center text-lg font-semibold text-neutral-800">
                Complete your profile
            </h2>
            <p className="mt-2 text-center text-xs text-neutral-500">
                This is how fans will see you.
            </p>

            <button
                type="button"
                onClick={() => fileRef.current?.click()}
                aria-label="Upload profile photo"
                className={`relative mx-auto mt-5 grid size-16 place-items-center rounded-full bg-neutral-200 text-neutral-500 transition-colors hover:bg-neutral-300 ${photoError ? "ring-1 ring-red-500" : ""}`}
            >
                {avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={avatar} alt="Profile preview" className="size-full rounded-full object-cover" />
                ) : (
                    <svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="8" r="4" />
                        <path d="M5 21v-1a5 5 0 015-5h4a5 5 0 015 5v1" />
                    </svg>
                )}
                {!avatar && (
                    <span className="absolute bottom-0 right-0 grid size-5 place-items-center rounded-full border-2 border-white bg-neutral-900 text-white">
                        <svg className="size-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" aria-hidden="true">
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                    </span>
                )}
            </button>
            {avatar && (
                <button type="button" onClick={() => setAvatar(null)} className="mx-auto mt-2 block py-1 text-[11px] text-neutral-500 underline hover:text-neutral-800">
                    Remove Photo
                </button>
            )}
            <input ref={fileRef} type="file" accept="image/png,image/jpeg" onChange={handleFile} className="hidden" />

            {photoError && (
                <div className="flex justify-center">
                    <FieldError message={photoError} />
                </div>
            )}

            <div className="mt-5 grid grid-cols-2 gap-2">
                <label className={labelClass}>
                    First Name
                    <input className={inputClass} value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First name" autoComplete="given-name" autoFocus />
                </label>
                <label className={labelClass}>
                    Last Name
                    <input className={inputClass} value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Last name" autoComplete="family-name" />
                </label>
            </div>

            <label className={`${labelClass} mt-4`}>
                Username
                <input
                    className={inputClass}
                    value={username}
                    onChange={(e) => {
                        setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9._]/g, ""));
                        setTaken(false);
                    }}
                    aria-invalid={taken}
                    placeholder="Choose a username"
                    maxLength={30}
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                />
            </label>

            {taken && (
                <>
                    <FieldError message="This username is already taken." />
                    <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px] text-neutral-500">
                        Try:
                        {[`${username}.${lastName.trim().toLowerCase().replace(/[^a-z0-9]/g, "") || "official"}`, `${username}_hq`, `the${username}`]
                            .map((s) => s.slice(0, 30))
                            .map((s) => (
                                <button
                                    key={s}
                                    type="button"
                                    onClick={() => {
                                        setUsername(s);
                                        setTaken(false);
                                    }}
                                    className="rounded-full bg-neutral-100 px-2.5 py-1 text-neutral-700 hover:bg-neutral-200"
                                >
                                    {s}
                                </button>
                            ))}
                    </div>
                </>
            )}

            <p className="mt-4 break-all text-center text-[11px] text-neutral-500">
                creators.app/{username || "username"}
            </p>

            <button
                type="submit"
                disabled={!isValid}
                className={`mt-4 h-10 w-full rounded-lg ${photoError ? "bg-neutral-500" : avatar ? "bg-[#5b2eff] hover:bg-[#4a20e0]" : "bg-neutral-900 hover:bg-neutral-700"} text-xs font-medium text-white transition-colors disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400`}
            >
                Continue
            </button>
        </form>
    );
}
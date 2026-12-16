"use client";

import { useState } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { uploadAvatar } from "./Mock";

async function cropToDataUrl(src: string, area: Area, size = 320) {
    const img = new Image();
    img.src = src;
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas is not supported");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, size, size);
    ctx.drawImage(img, area.x, area.y, area.width, area.height, 0, 0, size, size);
    return canvas.toDataURL("image/jpeg", 0.9);
}

type Props = {
    src: string;
    fileName: string;
    onCancel: () => void;
    onSave: (dataUrl: string) => void;
};

export default function CropPhoto({ src, fileName, onCancel, onSave }: Props) {
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [area, setArea] = useState<Area | null>(null);
    const [failed, setFailed] = useState(false);
    const [saving, setSaving] = useState(false);
    const [attempt, setAttempt] = useState(1);

    const save = async () => {
        if (!area || saving) return;
        setSaving(true);
        try {
            const dataUrl = await cropToDataUrl(src, area);
            await uploadAvatar(fileName, attempt);
            onSave(dataUrl);
        } catch {
            setFailed(true);
            setAttempt(attempt + 1);
            setSaving(false);
        }
    };

    if (failed) {
        return (
            <div className="p-6">
                <h2 id="auth-title" className="text-center text-sm font-semibold text-neutral-800">
                    Upload failed
                </h2>
                <p className="mt-2 text-center text-[11px] text-neutral-500">
                    Check your connection and try again.
                </p>
                <div role="alert" className="mt-4 grid aspect-square w-full place-content-center justify-items-center gap-3 rounded-lg bg-stone-100 text-neutral-600">
                    <span className="grid size-12 place-items-center rounded-full bg-white">
                        <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 3L2 21h20L12 3zM12 10v5M12 18h.01" />
                        </svg>
                    </span>
                    <span className="text-[11px]">Upload failed</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                    <button type="button" onClick={onCancel} className="h-10 rounded-lg text-xs font-medium text-neutral-700 hover:bg-neutral-100">
                        Cancel
                    </button>
                    <button type="button" onClick={() => { setFailed(false); save(); }} className="h-10 rounded-lg bg-neutral-900 text-xs font-medium text-white hover:bg-neutral-700">
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <h2 id="auth-title" className="text-center text-sm font-semibold text-neutral-800">
                Crop your photo
            </h2>
            <p className="mt-2 text-center text-[11px] text-neutral-500">
                For best results, use a PNG or JPG image at least 320 × 320px.
            </p>

            <div className="relative mt-4 aspect-square w-full overflow-hidden rounded-lg bg-neutral-900">
                <Cropper
                    image={src}
                    crop={crop}
                    zoom={zoom}
                    aspect={1}
                    cropShape="round"
                    showGrid={false}
                    onCropChange={setCrop}
                    onZoomChange={setZoom}
                    onCropComplete={(_, pixels) => setArea(pixels)}
                />
            </div>

            <div className="mt-4 flex items-center gap-3 text-neutral-500">
                <span aria-hidden="true">−</span>
                <input
                    type="range"
                    min={1}
                    max={3}
                    step={0.01}
                    value={zoom}
                    onChange={(e) => setZoom(Number(e.target.value))}
                    aria-label="Zoom"
                    className="h-6 flex-1 accent-neutral-900"
                />
                <span aria-hidden="true">+</span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
                <button type="button" onClick={onCancel} className="h-10 rounded-lg text-xs font-medium text-neutral-700 hover:bg-neutral-100">
                    Cancel
                </button>
                <button type="button" onClick={save} disabled={saving} className="h-10 rounded-lg bg-neutral-900 text-xs font-medium text-white hover:bg-neutral-700 disabled:opacity-60">
                    {saving ? "Saving..." : "Save Photo"}
                </button>
            </div>
        </div>
    );
}

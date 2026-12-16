export default function FieldError({ id, message }: { id?: string; message: string }) {
    return (
        <p id={id} role="alert" className="mt-2 flex items-start gap-1.5 text-[11px] text-red-600">
            <svg className="mt-px size-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3L2 21h20L12 3zM12 10v5M12 18h.01" />
            </svg>
            <span>{message}</span>
        </p>
    );
}

export type Slot = { start: number; end: number }; // minutes from midnight
export type Day = { name: string; enabled: boolean; slots: Slot[] };

const h = (hours: number) => hours * 60;
const slot = (start: number, end: number): Slot => ({ start: h(start), end: h(end) });

export const initialDays: Day[] = [
    { name: "Monday", enabled: true, slots: [slot(10, 13), slot(15, 18)] },
    { name: "Tuesday", enabled: true, slots: [slot(10, 13), slot(14, 18)] },
    { name: "Wednesday", enabled: true, slots: [slot(10, 18)] },
    { name: "Thursday", enabled: true, slots: [slot(11, 13), slot(14, 18)] },
    { name: "Friday", enabled: true, slots: [slot(10, 16)] },
    { name: "Saturday", enabled: true, slots: [slot(11, 14)] },
    { name: "Sunday", enabled: false, slots: [] },
];

export const TIMES = Array.from({ length: 48 }, (_, i) => i * 30);

export function formatTime(minutes: number) {
    const hour = Math.floor(minutes / 60);
    return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
}

export const isInUse = (t: number, slots: Slot[]) =>
    slots.some((s) => t >= s.start && t <= s.end);

export function endOptions(start: number, slots: Slot[]) {
    const limit = Math.min(1440, ...slots.filter((s) => s.start > start).map((s) => s.start));
    return TIMES.filter((t) => t > start && t < limit);
}

export type CallType = "Video" | "Voice";

export type Request = {
    id: string; name: string; handle: string; note: string;
    type: CallType; length: string; price: string;
    when: string; respondIn: string; day: string; date: string; time: string;
    message: string; fanSince?: string; conflict?: string;
};

export const firstName = (name: string) => name.split(" ")[0];

export const initialRequests: Request[] = [
    {
        id: "priya", name: "Priya Sharma", handle: "@priya.wellness", note: "First-time booking", fanSince: "Aug 2026",
        type: "Video", length: "30 min", price: "₹1,500", respondIn: "22h",
        when: "Thu, Oct 8 · 4:00 – 4:30 PM", day: "Thu", date: "8", time: "4:00 – 4:30 PM",
        conflict: "1 other request for this time · the first one you accept gets the slot",
        message: "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
    },
    {
        id: "rohan", name: "Rohan Mehta", handle: "@rohan.lifts", note: "Booked 2 calls before",
        type: "Voice", length: "15 min", price: "₹800", respondIn: "40h",
        when: "Fri, Oct 9 · 11:00 – 11:15 AM", day: "Fri", date: "9", time: "11:00 – 11:15 AM",
        message: "Quick fitness Q&A, following up on your last reel.",
    },
];

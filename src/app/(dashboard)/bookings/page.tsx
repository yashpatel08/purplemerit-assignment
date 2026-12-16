"use client";

import BookingsDashboard from "@/components/dashboard/bookings/BookingsDashboard";
import BookingsIntro from "@/components/dashboard/bookings/BookingsIntro";
import { useCall } from "@/components/dashboard/calls/CallContext";

export default function BookingsPage() {
    const { ready, isSetUp } = useCall();
    if (!ready) return null;
    return isSetUp ? <BookingsDashboard /> : <BookingsIntro />;
}
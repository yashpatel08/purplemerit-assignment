import DemoControls from "@/components/dashboard/DemoControls";
import Sidebar from "@/components/dashboard/Sidebar";
import { CallProvider } from "@/components/dashboard/calls/CallContext";
import CallNotification from "@/components/dashboard/calls/CallNotification";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <CallProvider>
            <div className="flex min-h-dvh flex-1 flex-col bg-white text-black lg:flex-row">
                <Sidebar />
                <main className="min-w-0 flex-1 px-4 py-6 sm:px-6">{children}</main>
            </div>
            <CallNotification />
            <DemoControls />
        </CallProvider>
    );
}
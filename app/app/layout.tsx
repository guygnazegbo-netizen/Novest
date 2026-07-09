import { Sidebar } from "@/components/novest/app/Sidebar";
import { MobileTabBar } from "@/components/novest/app/MobileTabBar";
import { AppHeader } from "@/components/novest/app/AppHeader";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <MobileTabBar />
        <AppHeader />
        <main className="flex-1 px-4 md:px-8 py-6">{children}</main>
      </div>
    </div>
  );
}

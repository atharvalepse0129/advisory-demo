import { ReactNode } from "react";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { TopHeader } from "@/components/layout/top-header";

interface AppShellProps {
  title: string;
  description: string;
  actions?: ReactNode;
  children: ReactNode;
}

export function AppShell({ title, description, actions, children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(190,160,110,0.16),_transparent_24%),linear-gradient(180deg,#f8f3eb_0%,#f2ede3_100%)] text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-6 px-4 py-4 lg:px-6">
        <SidebarNav />
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <TopHeader title={title} description={description} actions={actions} />
          <main className="space-y-6">{children}</main>
        </div>
      </div>
    </div>
  );
}

import Header from "@/components/header";
import { SidebarNav } from "@/components/sidebar-nav";
import {
  SidebarProvider,
  Sidebar,
  SidebarRail,
  SidebarInset,
} from "@/components/ui/sidebar";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      {/* Flex ensures sidebar and page content are side-by-side */}
      <div className="min-h-screen flex">
        <Sidebar collapsible="icon">
          <SidebarNav />
        </Sidebar>

        <SidebarRail />

        <div className="flex flex-col group-has-[data-variant=inset]:bg-sidebar flex-1">
          <Header />

          <SidebarInset>
            <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
              <div className="mx-auto w-full max-w-6xl">{children}</div>
            </main>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}

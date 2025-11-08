import { AppSidebar } from "@/components/nav-ui/app-sidebar";
import { SiteHeader } from "@/components/nav-ui/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import "@/global.css";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="">
        <div className="[--header-height:calc(theme(spacing.14))]">
              <SidebarProvider className="flex flex-col">
                <SiteHeader />
                <div className="flex flex-1">
                  <div className="md:hidden block"><AppSidebar /></div>
                  <SidebarInset>
                    {children}
                  </SidebarInset>
                </div>
              </SidebarProvider>
            </div>
      </body>
    </html>
  );
}

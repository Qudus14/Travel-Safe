import HomePage from "@/app/home/page";
import { SidebarInset, SidebarProvider } from "../ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import { SiteHeader } from "./site-header";

function Navbar() {
	return (
		<div className="[--header-height:calc(theme(spacing.14))]">
      <SidebarProvider className="flex flex-col">
        <SiteHeader />
        <div className="flex flex-1">
          <div className="md:hidden block"><AppSidebar /></div>
          <SidebarInset className="px-3">
            <HomePage/>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </div>
	);
}

export default Navbar;

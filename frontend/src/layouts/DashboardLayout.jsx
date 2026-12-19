
import { Outlet } from "react-router-dom";
import { Bell } from "lucide-react";

import DesktopSidebar from "../components/navigation/DesktopSidebar";
import MobileBottomNav from "../components/navigation/MobileBottomNav";
import BrandLogo from "../components/common/BrandLogo";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#F8F5EF]">

      <DesktopSidebar />

      {/* Main Area */}
      <div className="lg:ml-64 xl:ml-72 min-h-screen">

        {/* Header */}
        <header className="h-[76px] bg-white border-b border-[#E9DFD4] px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">

          <div className="lg:hidden">
            <BrandLogo />
          </div>

          <div className="hidden lg:block">
            <p className="text-sm text-[#9A8C82]">
              Tere Haath Mein Meri Kaynat
            </p>
            <p className="font-semibold text-[#49352C]">
              Personal Dashboard
            </p>
          </div>

          <button
            type="button"
            aria-label="Notifications"
            className="w-10 h-10 rounded-full border border-[#E9DFD4] bg-[#F8F5EF] flex items-center justify-center text-[#795548]"
          >
            <Bell size={19} />
          </button>

        </header>

        {/* Page Content */}
        <main className="p-4 sm:p-6 lg:p-8 pb-28 lg:pb-8 max-w-[1600px] mx-auto">
          <Outlet />
        </main>

      </div>

      <MobileBottomNav />

    </div>
  );
}

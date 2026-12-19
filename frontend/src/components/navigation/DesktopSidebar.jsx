

import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  CalendarDays,
  LockKeyhole,
  UserRound,
  LogOut,
  Heart
} from "lucide-react";

import BrandLogo from "../common/BrandLogo";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/assessment", label: "My Assessment", icon: ClipboardList },
  { to: "/counseling", label: "My Counseling", icon: CalendarDays },
  { to: "/vault", label: "My Vault", icon: LockKeyhole },
  { to: "/profile", label: "My Profile", icon: UserRound },
];

export default function DesktopSidebar() {
  const navigate = useNavigate();

  return (
    <aside className="hidden lg:flex w-64 xl:w-72 fixed inset-y-0 left-0 bg-white border-r border-[#E9DFD4] flex-col z-40">

      <div className="px-6 py-7 border-b border-[#E9DFD4]">
        <BrandLogo />
      </div>

      <div className="px-4 py-7 flex-1">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-[#A99A8F] px-3 mb-4">
          Main Menu
        </p>

        <nav className="space-y-2">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? "bg-[#49352C] text-white shadow-sm"
                    : "text-[#796B61] hover:bg-[#F8F5EF]"
                }`
              }
            >
              <Icon size={19} />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-[#E9DFD4]">
        <button
          onClick={() => navigate("/login")}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm text-[#796B61] hover:bg-[#F8F5EF]"
        >
          <LogOut size={19} />
          Logout (Demo)
        </button>

        <div className="mt-4 p-4 bg-[#F8F5EF] rounded-xl">
          <Heart size={19} className="text-[#795548] mb-2" />
          <p className="text-xs text-[#49352C] font-medium">
            Your journey matters.
          </p>
          <p className="text-[10px] text-[#9A8C82] mt-1">
            Take one step at a time.
          </p>
        </div>
      </div>
    </aside>
  );
}

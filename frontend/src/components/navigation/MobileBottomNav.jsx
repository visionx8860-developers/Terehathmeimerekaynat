

import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  CalendarDays,
  LockKeyhole,
  UserRound
} from "lucide-react";

const links = [
  { to: "/dashboard", label: "Home", icon: LayoutDashboard },
  { to: "/assessment", label: "Assessment", icon: ClipboardList },
  { to: "/counseling", label: "Counseling", icon: CalendarDays },
  { to: "/vault", label: "Vault", icon: LockKeyhole },
  { to: "/profile", label: "Profile", icon: UserRound },
];

export default function MobileBottomNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-[#E9DFD4] px-1 pt-2 pb-[max(8px,env(safe-area-inset-bottom))]">

      <div className="flex items-center justify-around">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 min-w-0 flex-1 py-1 ${
                isActive ? "text-[#49352C]" : "text-[#A99A8F]"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={21}
                  strokeWidth={isActive ? 2.5 : 1.8}
                />
                <span className="text-[9px] sm:text-[10px] font-medium truncate max-w-full">
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>

    </nav>
  );
}

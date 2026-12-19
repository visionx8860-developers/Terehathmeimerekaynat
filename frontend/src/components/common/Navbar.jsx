
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  ArrowRight,
  UserRound,
  ChevronDown,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

const navLinks = [
  { name: "Home", path: "/home" },
  { name: "About Us", path: "/about" },
  { name: "Our Vision", path: "/our-vision" },
  { name: "Services", path: "/services" },
  { name: "How It Works", path: "/how-it-works" },
  { name: "FAQ & Contact", path: "/contact" },
];

export default function Navbar() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tmhmk_user") || "null");
    } catch {
      return null;
    }
  });

  const linkStyle = ({ isActive }) =>
    `whitespace-nowrap text-base font-semibold tracking-wide transition ${
      isActive
        ? "text-[#B18420]"
        : "text-[#111B52] hover:text-[#B18420]"
    }`;

  const closeMenus = () => {
    setMenuOpen(false);
    setAccountOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("tmhmk_user");
    setUser(null);
    closeMenus();
    navigate("/home");
  };

  const AccountMenu = () => (
    <div className="relative">
      <button
        type="button"
        onClick={() => setAccountOpen(!accountOpen)}
        className="flex items-center gap-2 rounded-full border border-[#E9D9B5] bg-white/70 px-3 py-2 text-[#111B52] transition hover:border-[#D6A52A]"
        aria-expanded={accountOpen}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111B52] text-[#E9C66D]">
          <UserRound size={18} />
        </span>

        <span className="max-w-[100px] truncate text-sm font-bold">
          {user?.name?.split(" ")[0] || "Account"}
        </span>

        <ChevronDown
          size={17}
          className={`transition-transform ${
            accountOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {accountOpen && (
        <div className="absolute right-0 top-full z-[60] mt-3 w-56 overflow-hidden rounded-2xl border border-[#E9D9B5] bg-white p-2 shadow-xl">
          <div className="border-b border-[#E9D9B5] px-3 py-3">
            <p className="truncate font-bold text-[#111B52]">
              {user?.name}
            </p>

            <p className="mt-1 truncate text-xs text-[#716B61]">
              {user?.email}
            </p>
          </div>

          <Link
            to="/dashboard"
            onClick={closeMenus}
            className="mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#111B52] hover:bg-[#F8F3E8]"
          >
            <LayoutDashboard size={18} className="text-[#B18420]" />
            Dashboard
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E9D9B5] bg-[#F8F3E8]/95 shadow-sm backdrop-blur-md">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-5">

        {/* BRAND LOGO */}
        <Link
          to="/home"
          onClick={closeMenus}
          className="flex min-w-0 shrink items-center gap-2 sm:gap-3"
        >
          <img
            src="/logo.png"
            alt="Tere Haath Mein Meri Kaynat"
            className="h-11 w-11 shrink-0 object-contain sm:h-14 sm:w-14"
          />

          <div className="flex min-w-0 flex-col leading-tight">
            <span className="whitespace-nowrap font-serif text-[12px] font-semibold tracking-[0.06em] text-[#111B52] sm:text-[15px]">
              TERE HAATH MEI
            </span>

            <span className="mt-1 whitespace-nowrap font-serif text-[12px] font-bold tracking-[0.06em] text-[#B18420] sm:text-[14px]">
              MERI KAYNAT
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-5 xl:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={linkStyle}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* DESKTOP ACCOUNT / GET STARTED */}
        <div className="hidden shrink-0 items-center xl:flex">
          {user ? (
            <AccountMenu />
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D6A52A] to-[#F0D47D] px-5 py-3 text-sm font-bold text-[#111B52] transition hover:-translate-y-1"
            >
              Get Started <ArrowRight size={17} />
            </Link>
          )}
        </div>

        {/* MOBILE HAMBURGER BUTTON */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(!menuOpen);
            setAccountOpen(false);
          }}
          className="ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D6A52A]/40 bg-white/80 text-[#111B52] shadow-sm transition hover:bg-[#F0D47D]/30 xl:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-[#E9D9B5] bg-[#F8F3E8] px-5 py-5 shadow-lg xl:hidden">
          <div className="flex flex-col gap-5">

            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenus}
                className={linkStyle}
              >
                {link.name}
              </NavLink>
            ))}

            <div className="border-t border-[#E9D9B5] pt-4">
              {user ? (
                <div className="space-y-3">
                  <p className="text-sm font-bold text-[#111B52]">
                    Welcome, {user.name}
                  </p>

                  <Link
                    to="/dashboard"
                    onClick={closeMenus}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#111B52] hover:bg-white"
                  >
                    <LayoutDashboard
                      size={19}
                      className="text-[#B18420]"
                    />
                    Dashboard
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={19} />
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={closeMenus}
                  className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D6A52A] to-[#F0D47D] px-5 py-3 font-bold text-[#111B52]"
                >
                  Get Started <ArrowRight size={17} />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}


import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  Heart,
} from "lucide-react";

const quickLinks = [
  { name: "Home", path: "/home" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "How It Works", path: "/how-it-works" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact Us", path: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B123A] text-white">

      {/* MAIN FOOTER */}
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-2 gap-x-6 gap-y-12 px-5 py-12 sm:gap-x-10 sm:px-8 lg:grid-cols-[1.25fr_0.8fr_1fr_1.25fr] lg:gap-x-12 lg:px-10 lg:py-16 xl:gap-x-16 xl:px-12">

        {/* BRAND SECTION */}
        <div className="col-span-2 min-w-0 lg:col-span-1 lg:pr-6">
          <Link to="/home" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Tere Haath Mein Meri Kaynat"
              className="h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16"
            />

            <div className="min-w-0 leading-tight">
              <p className="font-serif text-sm font-semibold tracking-wide text-white sm:text-base">
                TERE HAATH MEIN
              </p>
              <p className="mt-1 font-serif text-base font-bold tracking-wide text-[#E9C66D] sm:text-lg">
                MERI KAYNAT
              </p>
            </div>
          </Link>

          <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
            A thoughtful space to explore emotions, understand perspectives
            and discover the value of meaningful connections.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="min-w-0">
          <h3 className="text-base font-bold tracking-wide text-[#E9C66D] sm:text-lg">
            Quick Links
          </h3>

          <ul className="mt-6 space-y-4">
            {quickLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="break-words text-sm leading-6 text-white/70 transition-colors hover:text-[#E9C66D]"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* LEGAL LINKS */}
        <div className="min-w-0">
          <h3 className="text-base font-bold tracking-wide text-[#E9C66D] sm:text-lg">
            Legal Information
          </h3>

          <ul className="mt-6 space-y-4">
            <li>
              <Link
                to="/privacy"
                className="break-words text-sm leading-6 text-white/70 transition-colors hover:text-[#E9C66D]"
              >
                Privacy Policy
              </Link>
            </li>

            <li>
              <Link
                to="/terms"
                className="break-words text-sm leading-6 text-white/70 transition-colors hover:text-[#E9C66D]"
              >
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>

        {/* CONTACT INFORMATION */}
        <div className="col-span-2 min-w-0 lg:col-span-1">
          <h3 className="text-base font-bold tracking-wide text-[#E9C66D] sm:text-lg">
            Contact Information
          </h3>

          <div className="mt-6 space-y-5">
            <div className="flex items-start gap-3">
              <Mail size={19} className="mt-1 shrink-0 text-[#D6A52A]" />
              <p className="break-words text-sm leading-6 text-white/70">
                Email details will be updated soon.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <Phone size={19} className="mt-1 shrink-0 text-[#D6A52A]" />
              <p className="break-words text-sm leading-6 text-white/70">
                Phone details will be updated soon.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <MapPin size={19} className="mt-1 shrink-0 text-[#D6A52A]" />
              <p className="break-words text-sm leading-6 text-white/70">
                Address details will be updated soon.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-5 py-6 text-center sm:px-8 lg:flex-row lg:px-10 xl:px-12">

          <p className="text-xs leading-5 text-white/60 sm:text-sm">
            © {new Date().getFullYear()} Tere Haath Mein Meri Kaynat. All rights reserved.
          </p>

          <p className="flex flex-wrap items-center justify-center gap-1 text-xs text-white/60 sm:text-sm">
            Made with
            <Heart size={14} className="fill-[#D6A52A] text-[#D6A52A]" />
            for meaningful connections
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 text-sm font-semibold text-[#E9C66D] transition hover:text-white"
          >
            Back to Top <ArrowUp size={17} />
          </button>

        </div>
      </div>

    </footer>
  );
}

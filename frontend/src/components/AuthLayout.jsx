
import { Heart } from "lucide-react";

export default function AuthLayout({ children, type = "login" }) {
  return (
    <div className="min-h-screen bg-[#F8F5EF] flex flex-col lg:flex-row">

      {/* Left Side */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#49352C] text-white p-12 xl:p-16 flex-col justify-between relative overflow-hidden">

        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#795548]/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#A67C65]/30 rounded-full blur-3xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
              <Heart size={25} />
            </div>
            <div>
              <h2 className="font-semibold text-lg">
                Tere Haath Mein
              </h2>
              <p className="text-xs text-white/70">
                Meri Kaynat
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-lg">
          <span className="text-[#DCC4AE] text-sm tracking-[0.25em] uppercase">
            A Safe Space For You
          </span>

          <h1 className="text-5xl xl:text-6xl font-serif leading-tight mt-6">
            Your feelings
            <br />
            deserve to be
            <br />
            <span className="italic text-[#DCC4AE]">
              understood.
            </span>
          </h1>

          <p className="text-white/70 leading-8 mt-7 text-lg">
            Every heart has a story. Take your time,
            express yourself and find a space where
            you can feel heard without judgment.
          </p>
        </div>

        <div className="relative z-10 text-white/50 text-sm">
          © 2026 Tere Haath Mein Meri Kaynat
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12">

        <div className="w-full max-w-md">

          <div className="lg:hidden text-center mb-10">
            <div className="inline-flex w-14 h-14 rounded-full bg-[#49352C] text-white items-center justify-center mb-3">
              <Heart size={28} />
            </div>
            <h2 className="font-semibold text-xl text-[#49352C]">
              Tere Haath Mein Meri Kaynat
            </h2>
          </div>

          {children}

          <p className="text-center text-xs text-[#9A8C82] mt-10">
            Your privacy matters. Your story deserves respect.
          </p>

        </div>
      </div>
    </div>
  );
}

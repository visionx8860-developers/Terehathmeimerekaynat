
import BrandLogo from "../components/common/BrandLogo";

export default function AuthLayout({ children }) {
  return (
    <main className="min-h-screen bg-[#F8F5EF] flex">

      {/* Desktop Branding */}
      <section className="hidden lg:flex lg:w-[48%] xl:w-1/2 bg-[#49352C] p-12 xl:p-16 flex-col justify-between relative overflow-hidden">

        <div className="absolute w-96 h-96 rounded-full bg-[#795548]/40 blur-3xl -top-32 -right-32" />

        <div className="relative z-10">
          <BrandLogo light />
        </div>

        <div className="relative z-10 max-w-lg">
          <p className="text-[#DCC4AE] text-sm uppercase tracking-[0.25em]">
            A Safe Space For You
          </p>

          <h1 className="font-serif text-5xl xl:text-6xl leading-tight mt-6 text-white">
            Every heart
            <br />
            deserves to be
            <br />
            <span className="italic text-[#DCC4AE]">
              understood.
            </span>
          </h1>

          <p className="text-white/70 leading-8 mt-7 text-lg">
            Your story matters. Take your time, express
            your feelings and find a supportive space
            where you can be heard without judgment.
          </p>
        </div>

        <p className="relative z-10 text-white/40 text-xs">
          © 2026 Tere Haath Mein Meri Kaynat
        </p>
      </section>

      {/* Form Side */}
      <section className="flex-1 flex items-center justify-center px-5 py-8 sm:px-10 lg:px-12">

        <div className="w-full max-w-md">

          <div className="lg:hidden flex justify-center mb-9">
            <BrandLogo />
          </div>

          {children}

          <p className="text-center text-xs text-[#9A8C82] mt-9">
            Your privacy matters. Your story deserves respect.
          </p>

        </div>
      </section>
    </main>
  );
}

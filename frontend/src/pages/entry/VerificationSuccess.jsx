
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function VerificationSuccess() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F8F3E8] px-5 py-10">

      {/* Background Glow */}
      <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#D6A52A]/15 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-[#111B52]/10 blur-3xl" />

      {/* Success Card */}
      <div className="relative w-full max-w-lg rounded-[2rem] border border-[#E9D9B5] bg-white px-7 py-12 text-center shadow-xl shadow-[#111B52]/10 sm:px-12">

        {/* Logo */}
        <img
          src="/logo.png"
          alt="Tere Haath Mein Meri Kaynat"
          className="mx-auto mb-8 h-24 w-24 object-contain drop-shadow-[0_0_12px_rgba(214,165,42,0.25)]"
        />

        {/* Success Icon */}
        <div className="relative mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full border border-[#D6A52A]/40 bg-[#F8F3E8]">
          <div className="absolute inset-0 rounded-full bg-[#D6A52A]/15 blur-xl" />

          <CheckCircle2
            size={55}
            strokeWidth={1.6}
            className="relative text-[#167447]"
          />

          <Sparkles
            size={19}
            className="absolute -right-1 -top-1 text-[#D6A52A]"
          />
        </div>

        {/* Heading */}
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#B68A20]">
          Verification Complete
        </p>

        <h1 className="text-3xl font-bold text-[#111B52] sm:text-4xl">
          You're Verified!
        </h1>

        <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-[#716B61]">
          Welcome to Tere Haath Mein Meri Kaynat.
          Your verification has been completed successfully.
          You can now enter our website.
        </p>

        {/* Security Message */}
        <div className="mt-8 flex items-center justify-center gap-2 rounded-xl border border-[#E9D9B5] bg-[#F8F3E8] p-4">
          <ShieldCheck size={20} className="text-[#B68A20]" />
          <span className="text-xs font-medium text-[#111B52]">
            Your verification status is confirmed.
          </span>
        </div>

        {/* Enter Website Button */}
        <Link
          to="/home"
          className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#D6A52A] to-[#F0D47D] px-6 py-4 text-sm font-bold text-[#111B52] shadow-md shadow-[#D6A52A]/20 transition hover:-translate-y-1 hover:shadow-lg"
        >
          Enter Website
          <ArrowRight size={19} />
        </Link>

        <p className="mt-7 text-xs text-[#8A8177]">
          A space to be heard and understood.
        </p>

      </div>
    </main>
  );
}

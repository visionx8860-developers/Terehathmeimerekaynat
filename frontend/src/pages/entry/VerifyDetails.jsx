
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  ShieldCheck,
  LockKeyhole,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function VerifyDetails() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpRequested, setOtpRequested] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // SEND EMAIL OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    const cleanEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/api/auth/visitor/send-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: cleanEmail,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to send verification OTP."
        );
      }

      setEmail(cleanEmail);
      setOtpRequested(true);
      setOtp("");

      setMessage(
        "Verification OTP sent successfully. Please check your email inbox or spam folder."
      );

    } catch (err) {
      setError(
        err.message || "Unable to send OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // VERIFY EMAIL OTP
  const handleVerify = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!/^[0-9]{6}$/.test(otp)) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/api/auth/visitor/verify-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            otp,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Email verification failed."
        );
      }

      // Visitor verification status
      sessionStorage.setItem(
        "tmhmk_visitor_verified",
        "true"
      );

      sessionStorage.setItem(
        "tmhmk_visitor_email",
        email.trim().toLowerCase()
      );

      setMessage("Email verified successfully!");

      navigate("/verification-success", {
        replace: true,
      });

    } catch (err) {
      setError(
        err.message || "Unable to verify OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // RESEND OTP
  const handleResendOtp = async () => {
    await handleSendOtp({
      preventDefault: () => { },
    });
  };

  return (
    <main className="min-h-screen bg-[#F8F3E8] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto flex min-h-[85vh] max-w-6xl items-center justify-center">

        <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-[#E9D9B5] bg-white shadow-xl shadow-[#111B52]/10 lg:grid-cols-2">

          {/* LEFT BRANDING PANEL */}
          <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#111B52] via-[#18245E] to-[#080D2D] p-10 text-white lg:flex">

            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#D6A52A]/20 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#167447]/20 blur-3xl" />

            <div className="relative z-10">
              <img
                src="/logo.png"
                alt="Tere Haath Mein Meri Kaynat"
                className="h-28 w-28 object-contain drop-shadow-[0_0_16px_rgba(214,165,42,0.35)]"
              />

              <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#E9D9B5]">
                Tere Haath Mein
              </p>

              <h2 className="mt-2 text-3xl font-semibold leading-tight text-white">
                Meri Kaynat
              </h2>
            </div>

            <div className="relative z-10">
              <ShieldCheck
                size={34}
                className="mb-5 text-[#D6A52A]"
              />

              <h3 className="text-2xl font-semibold leading-snug text-white">
                Your journey begins with a simple step.
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#E9D9B5]">
                Verify your email address to enter your personal
                space and explore our website.
              </p>
            </div>

            <p className="relative z-10 text-xs text-[#E9D9B5]">
              A space to be heard and understood.
            </p>
          </section>

          {/* EMAIL VERIFICATION FORM */}
          <section className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">

            <Link
              to="/"
              className="mb-8 inline-flex w-fit items-center gap-2 text-sm font-medium text-[#716B61] transition hover:text-[#111B52]"
            >
              <ArrowLeft size={17} />
              Back to Welcome
            </Link>

            {/* MOBILE LOGO */}
            <div className="mb-8 lg:hidden">
              <img
                src="/logo.png"
                alt="Tere Haath Mein Meri Kaynat"
                className="mb-5 h-20 w-20 object-contain"
              />

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B68A20]">
                Tere Haath Mein Meri Kaynat
              </p>
            </div>

            {/* HEADING */}
            <div className="mb-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#E9D9B5] bg-[#F8F3E8] text-[#B68A20]">
                <ShieldCheck size={25} />
              </div>

              <h1 className="text-3xl font-semibold text-[#111B52]">
                Welcome to Your Space
              </h1>

              <p className="mt-3 text-sm leading-7 text-[#716B61]">
                Enter your email address to receive a verification
                code and continue to our website.
              </p>
            </div>

            {/* EMAIL FORM */}
            <form
              onSubmit={handleSendOtp}
              className="space-y-5"
            >

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#25233A]"
                >
                  Email Address
                </label>

                <div className="flex items-center rounded-xl border border-[#E9D9B5] bg-[#FFFEFB] transition focus-within:border-[#D6A52A] focus-within:ring-2 focus-within:ring-[#D6A52A]/15">

                  <Mail
                    className="ml-4 shrink-0 text-[#B68A20]"
                    size={19}
                  />

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    disabled={otpRequested || loading}
                    className="w-full bg-transparent px-4 py-4 text-sm text-[#25233A] outline-none placeholder:text-[#9B958B] disabled:opacity-70"
                    required
                  />
                </div>
              </div>

              {!otpRequested && (
                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D6A52A] to-[#F0D47D] px-6 py-4 text-sm font-bold text-[#111B52] shadow-md shadow-[#D6A52A]/20 transition hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Sending OTP..." : "Send Verification Code"}

                  {!loading && <ArrowRight size={18} />}
                </button>
              )}

            </form>

            {/* OTP SECTION */}
            {otpRequested && (
              <form
                onSubmit={handleVerify}
                className="mt-6 space-y-5"
              >

                <div className="rounded-xl border border-[#E9D9B5] bg-[#F8F3E8] p-4">

                  <div className="flex items-center gap-2 text-sm font-semibold text-[#111B52]">
                    <CheckCircle2
                      size={18}
                      className="text-[#167447]"
                    />

                    Verification Code Sent
                  </div>

                  <p className="mt-2 break-all text-sm font-semibold text-[#B68A20]">
                    {email}
                  </p>

                  <p className="mt-2 text-xs leading-6 text-[#716B61]">
                    Please check your inbox or spam folder.
                    Your OTP is valid for 5 minutes.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="otp"
                    className="mb-2 block text-sm font-semibold text-[#25233A]"
                  >
                    Email Verification Code
                  </label>

                  <input
                    id="otp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    value={otp}
                    onChange={(e) =>
                      setOtp(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder="Enter 6-digit OTP"
                    className="w-full rounded-xl border border-[#E9D9B5] bg-[#FFFEFB] px-4 py-4 text-center text-xl font-bold tracking-[0.5em] text-[#111B52] outline-none transition focus:border-[#D6A52A] focus:ring-2 focus:ring-[#D6A52A]/15"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D6A52A] to-[#F0D47D] px-6 py-4 text-sm font-bold text-[#111B52] shadow-md shadow-[#D6A52A]/20 transition hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Verifying..." : "Verify & Continue"}

                  {!loading && <ArrowRight size={18} />}
                </button>

                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 py-2 text-sm font-semibold text-[#111B52] transition hover:text-[#B68A20] disabled:opacity-50"
                >
                  <RefreshCw size={15} />
                  Resend OTP
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOtpRequested(false);
                    setOtp("");
                    setMessage("");
                    setError("");
                  }}
                  disabled={loading}
                  className="w-full text-sm font-semibold text-[#716B61] transition hover:text-[#B68A20]"
                >
                  Edit Email Address
                </button>

              </form>
            )}

            {/* SUCCESS MESSAGE */}
            {message && (
              <p
                role="status"
                className="mt-5 rounded-lg border border-[#E9D9B5] bg-[#F8F3E8] p-3 text-xs leading-6 text-[#25233A]"
              >
                {message}
              </p>
            )}

            {/* ERROR MESSAGE */}
            {error && (
              <p
                role="alert"
                className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-xs leading-6 text-red-700"
              >
                {error}
              </p>
            )}

            {/* SECURITY FOOTER */}
            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-[#716B61]">
              <LockKeyhole
                size={14}
                className="text-[#B68A20]"
              />

              Visitor verification does not create an account.
            </div>

          </section>
        </div>
      </div>
    </main>
  );
}

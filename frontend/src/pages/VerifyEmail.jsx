
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Mail, ShieldCheck, ArrowLeft, RefreshCw } from "lucide-react";

import AuthLayout from "../layouts/AuthLayout";
import PrimaryButton from "../components/common/PrimaryButton";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function VerifyEmail() {
  const navigate = useNavigate();
  const location = useLocation();

  const savedRegistration = (() => {
    try {
      return JSON.parse(
        sessionStorage.getItem("tmhmk_pending_registration") || "null"
      );
    } catch {
      return null;
    }
  })();

  const registration = location.state?.clientId
    ? location.state
    : savedRegistration;

  const clientId = registration?.clientId;
  const email = registration?.email || "";

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setTimeout(() => {
      setCooldown((previous) => previous - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    setOtp(value);
    setError("");
  };

  // VERIFY OTP
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!clientId) {
      setError("Registration details not found. Please sign up again.");
      return;
    }

    if (!/^[0-9]{6}$/.test(otp)) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/api/auth/verify-email`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            client_id: clientId,
            otp,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Email verification failed.");
      }

      setSuccess("Your email has been verified successfully!");

      sessionStorage.removeItem("tmhmk_pending_registration");

      setTimeout(() => {
        navigate("/login", {
          replace: true,
          state: {
            email,
            verified: true,
          },
        });
      }, 1200);

    } catch (err) {
      setError(err.message || "Unable to verify OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // RESEND OTP
  const handleResendOtp = async () => {
    if (!clientId || !email || resendLoading || cooldown > 0) return;

    try {
      setResendLoading(true);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/api/auth/resend-verification-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            client_id: clientId,
            email,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to resend OTP.");
      }

      setOtp("");
      setSuccess("A new OTP has been sent to your email.");
      setCooldown(60);

    } catch (err) {
      setError(err.message || "Unable to resend OTP. Please try again.");
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div>
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F3E9DF]">
          <ShieldCheck size={28} className="text-[#795548]" />
        </div>

        <p className="mb-3 text-sm text-[#9A8172]">
          Account Verification
        </p>

        <h1 className="font-serif text-3xl text-[#49352C] sm:text-4xl">
          Verify Your Email
        </h1>

        <p className="mt-3 text-sm leading-6 text-[#9A8C82]">
          Enter the 6-digit verification code sent to your registered email.
        </p>
      </div>

      {registration ? (
        <div className="mt-6 flex items-center gap-3 rounded-xl border border-[#E9DDD2] bg-[#FBF7F2] p-4">
          <Mail size={20} className="shrink-0 text-[#9A8172]" />

          <div className="min-w-0">
            <p className="text-xs text-[#9A8C82]">
              Verification email sent to
            </p>
            <p className="break-all text-sm font-semibold text-[#49352C]">
              {email}
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Registration details not found. Please create your account again.
          <Link to="/signup" className="ml-1 font-semibold underline">
            Sign Up
          </Link>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div>
          <label
            htmlFor="otp"
            className="mb-2 block text-sm font-medium text-[#796B61]"
          >
            Enter 6-Digit OTP
          </label>

          <input
            id="otp"
            name="otp"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            placeholder="000000"
            value={otp}
            onChange={handleOtpChange}
            disabled={loading || !clientId}
            className="w-full rounded-xl border border-[#E5D8CD] bg-[#FFFCF8] px-4 py-4 text-center text-2xl font-semibold tracking-[0.6em] text-[#49352C] outline-none transition focus:border-[#B18420] focus:ring-2 focus:ring-[#D6A52A]/20 disabled:opacity-60"
          />

          <p className="mt-2 text-xs text-[#9A8C82]">
            Check your inbox and spam folder.
          </p>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {success && (
          <p
            role="status"
            className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
          >
            {success}
          </p>
        )}

        <PrimaryButton disabled={loading || !clientId || otp.length !== 6}>
          {loading ? "Verifying Email..." : "Verify Email"}
        </PrimaryButton>
      </form>

      <div className="mt-5 text-center">
        <button
          type="button"
          onClick={handleResendOtp}
          disabled={!clientId || resendLoading || cooldown > 0}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#795548] hover:underline disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw size={15} className={resendLoading ? "animate-spin" : ""} />
          {resendLoading
            ? "Sending OTP..."
            : cooldown > 0
              ? `Resend OTP in ${cooldown}s`
              : "Resend OTP"}
        </button>
      </div>

      <div className="mt-6 text-center">
        <Link
          to="/signup"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#795548] hover:underline"
        >
          <ArrowLeft size={16} />
          Back to Sign Up
        </Link>
      </div>
    </AuthLayout>
  );
}


import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft } from "lucide-react";

import AuthLayout from "../layouts/AuthLayout";
import AuthInput from "../components/common/AuthInput";
import PrimaryButton from "../components/common/PrimaryButton";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }

    setMessage("Email validated. Password reset will be enabled after backend integration.");
  };

  return (
    <AuthLayout>

      <Link
        to="/login"
        className="inline-flex items-center gap-2 text-sm text-[#795548] mb-8"
      >
        <ArrowLeft size={17} />
        Back to Login
      </Link>

      <h1 className="text-3xl font-serif text-[#49352C]">
        Forgot Password?
      </h1>

      <p className="text-sm text-[#9A8C82] mt-3 leading-6">
        Enter your registered email address to start the password recovery process.
      </p>

      {message && (
        <div role="status" className="mt-5 p-3 rounded-xl bg-green-50 text-green-800 text-sm">
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">

        <AuthInput
          label="Email Address"
          name="email"
          type="email"
          placeholder="you@example.com"
          icon={Mail}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={error}
        />

        <PrimaryButton>
          Continue
        </PrimaryButton>

      </form>

    </AuthLayout>
  );
}

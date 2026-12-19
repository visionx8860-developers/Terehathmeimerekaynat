
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserRound, Mail, Phone, Lock } from "lucide-react";

import AuthLayout from "../layouts/AuthLayout";
import AuthInput from "../components/common/AuthInput";
import PrimaryButton from "../components/common/PrimaryButton";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const updateField = (e) => {
    const { name, value, checked, type } = e.target;

    setForm((old) => ({
      ...old,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((old) => ({ ...old, [name]: "" }));
    setApiError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = {};

    const cleanName = form.name.trim();
    const cleanEmail = form.email.trim().toLowerCase();
    const cleanMobile = form.phone.replace(/\D/g, "");

    if (cleanName.length < 2) {
      nextErrors.name = "Please enter your full name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!/^[0-9]{10}$/.test(cleanMobile)) {
      nextErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    if (form.password.length < 8) {
      nextErrors.password = "Minimum 8 characters required.";
    }

    if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    if (!form.terms) {
      nextErrors.terms = "Please accept the Privacy Policy and Terms.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    try {
      setLoading(true);
      setApiError("");

      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          full_name: cleanName,
          email: cleanEmail,
          mobile: cleanMobile,
          password: form.password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Registration failed.");
      }

      // Keep only the pending registration reference.
      // Never store the user's password or OTP here.
      sessionStorage.setItem(
        "tmhmk_pending_registration",
        JSON.stringify({
          clientId: data.client.id,
          email: data.client.email,
          fullName: data.client.full_name,
        })
      );

      navigate("/verify-email", {
  state: {
    clientId: data.client.id,
    email: data.client.email,
    fullName: data.client.full_name,
  },
});
    } catch (error) {
      setApiError(
        error.message || "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div>
        <p className="mb-3 text-sm text-[#9A8172]">
          Start your journey
        </p>

        <h1 className="font-serif text-3xl text-[#49352C] sm:text-4xl">
          Create Account
        </h1>

        <p className="mt-3 text-sm text-[#9A8C82]">
          Create your personal account to get started.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
        <AuthInput
          label="Full Name"
          name="name"
          placeholder="Enter your full name"
          icon={UserRound}
          autoComplete="name"
          value={form.name}
          onChange={updateField}
          error={errors.name}
        />

        <AuthInput
          label="Email Address"
          name="email"
          type="email"
          placeholder="you@example.com"
          icon={Mail}
          autoComplete="email"
          value={form.email}
          onChange={updateField}
          error={errors.email}
        />

        <AuthInput
          label="Mobile Number"
          name="phone"
          type="tel"
          placeholder="Enter 10-digit mobile number"
          icon={Phone}
          autoComplete="tel"
          value={form.phone}
          onChange={updateField}
          error={errors.phone}
        />

        <AuthInput
          label="Password"
          name="password"
          type="password"
          placeholder="Minimum 8 characters"
          icon={Lock}
          autoComplete="new-password"
          value={form.password}
          onChange={updateField}
          error={errors.password}
        />

        <AuthInput
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          placeholder="Re-enter your password"
          icon={Lock}
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={updateField}
          error={errors.confirmPassword}
        />

        <div>
          <label className="flex items-start gap-3 text-xs text-[#796B61] sm:text-sm">
            <input
              type="checkbox"
              name="terms"
              checked={form.terms}
              onChange={updateField}
              className="mt-1 accent-[#D6A52A]"
            />

            <span>
              I agree to the{" "}
              <Link to="/privacy" className="text-[#B18420] underline">
                Privacy Policy
              </Link>{" "}
              and Terms & Conditions.
            </span>
          </label>

          {errors.terms && (
            <p className="mt-1 text-xs text-red-500">
              {errors.terms}
            </p>
          )}
        </div>

        {apiError && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {apiError}
          </p>
        )}

        <PrimaryButton disabled={loading}>
          {loading ? "Creating Account..." : "Create My Account"}
        </PrimaryButton>
      </form>

      <p className="mt-6 text-center text-sm text-[#9A8C82]">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-[#795548] hover:underline"
        >
          Login
        </Link>
      </p>
    </AuthLayout>
  );
}

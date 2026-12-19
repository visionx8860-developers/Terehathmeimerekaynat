
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Mail, Lock } from "lucide-react";

import AuthLayout from "../layouts/AuthLayout";
import AuthInput from "../components/common/AuthInput";
import PrimaryButton from "../components/common/PrimaryButton";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    email: location.state?.email || "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanEmail = form.email.trim().toLowerCase();

    const nextErrors = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!form.password) {
      nextErrors.password = "Password is required.";
    }

    setErrors(nextErrors);
    setMessage("");

    if (Object.keys(nextErrors).length > 0) return;

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: cleanEmail,
          password: form.password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Login failed.");
      }

      if (!data.token || !data.client?.id) {
        throw new Error("Invalid login response from server.");
      }

      // Store authentication token for the current browser session.
      sessionStorage.setItem("tmhmk_auth_token", data.token);

      sessionStorage.setItem(
        "tmhmk_user",
        JSON.stringify({
          id: data.client.id,
          name: data.client.full_name,
          email: data.client.email,
          registration_status: data.client.registration_status,
        })
      );

      // Dashboard will later resolve the user's payment,
      // consent and assessment status from the backend.
      navigate("/dashboard", { replace: true });

    } catch (error) {
      setMessage(
        error.message ||
        "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div>
        <p className="mb-3 text-sm text-[#9A8172]">
          Welcome back
        </p>

        <h1 className="font-serif text-3xl text-[#49352C] sm:text-4xl">
          Login to Account
        </h1>

        <p className="mt-3 text-sm text-[#9A8C82]">
          Continue your journey with us.
        </p>
      </div>

      {message && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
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
          autoComplete="email"
          value={form.email}
          onChange={(e) => {
            setForm({ ...form, email: e.target.value });
            setErrors({ ...errors, email: "" });
            setMessage("");
          }}
          error={errors.email}
        />

        <div>
          <AuthInput
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
            icon={Lock}
            autoComplete="current-password"
            value={form.password}
            onChange={(e) => {
              setForm({ ...form, password: e.target.value });
              setErrors({ ...errors, password: "" });
              setMessage("");
            }}
            error={errors.password}
          />

          <div className="mt-3 text-right">
            <Link
              to="/forgot-password"
              className="text-sm font-medium text-[#795548] hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
        </div>

        <PrimaryButton disabled={loading}>
          {loading ? "Logging in..." : "Login to Account"}
        </PrimaryButton>
      </form>

      <p className="mt-8 text-center text-sm text-[#9A8C82]">
        Don't have an account?{" "}
        <Link
          to="/signup"
          className="font-semibold text-[#795548] hover:underline"
        >
          Create Account
        </Link>
      </p>
    </AuthLayout>
  );
}

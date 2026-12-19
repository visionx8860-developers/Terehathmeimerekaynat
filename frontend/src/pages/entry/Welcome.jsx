
import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <main className="welcome-screen relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-10">

      {/* Background Glow */}
      <div className="welcome-bg-glow" />

      {/* Logo Glow Container */}
      <div className="logo-glow-wrapper relative flex items-center justify-center">

        {/* Animated Golden Glow */}
        <div className="logo-glow-ring" />

        {/* Original Logo */}
        <img
          src="/logo.png"
          alt="Tere Haath Mein Meri Kaynat"
          className="welcome-logo welcome-logo-rotate relative z-10 h-auto w-full object-contain"
        />
      </div>

      {/* Click Here Button */}
      <button
        type="button"
        onClick={() => navigate("/verify-details")}
        className="welcome-button mt-10 inline-flex items-center justify-center gap-3 rounded-full px-12 py-4 text-sm font-bold tracking-[0.18em] transition duration-300 sm:px-14 sm:py-5"
      >
        CLICK HERE
        <span className="text-lg">→</span>
      </button>

    </main>
  );
}

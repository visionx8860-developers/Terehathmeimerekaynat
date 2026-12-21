
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Entry Pages
import Welcome from "./pages/entry/Welcome";
import VerifyDetails from "./pages/entry/VerifyDetails";
import Consent from "./pages/entry/Consent";
import VerificationSuccess from "./pages/entry/VerificationSuccess";
import AssessmentSubmitted from "./pages/entry/AssessmentSubmitted";

// Authentication Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import VerifyEmail from "./pages/VerifyEmail";
import ForgotPassword from "./pages/ForgotPassword";

// User Pages
import Dashboard from "./pages/Dashboard";
import Assessment from "./pages/Assessment";

// Public Pages
import Home from "./pages/public/Home";
import About from "./pages/public/About";
import OurVision from "./pages/public/Ourvision";
import Services from "./pages/public/Services";
import HowItWorks from "./pages/public/HowItWorks";
import Contact from "./pages/public/Contact";

// Shared Background
import NatureBackground from "./components/common/NatureBackground";

export default function App() {
  return (
    <BrowserRouter>
      {/* Shared Nature Background */}
      <NatureBackground />

      <div className="relative z-10">
        <Routes>

          {/* ENTRY ROUTES */}
          <Route path="/" element={<Welcome />} />
          <Route path="/verify-details" element={<VerifyDetails />} />
          <Route
            path="/verification-success"
            element={<VerificationSuccess />}
          />
          <Route path="/consent" element={<Consent />} />
          <Route
            path="/assessment-submitted"
            element={<AssessmentSubmitted />}
          />

          {/* AUTHENTICATION ROUTES */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* USER ROUTES */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/assessment" element={<Assessment />} />

          {/* PUBLIC WEBSITE ROUTES */}
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/our-vision" element={<OurVision />} />
          <Route path="/services" element={<Services />} />
          <Route path="/how-it-works" element={<HowItWorks />} />

          {/* COMBINED FAQ + CONTACT PAGE */}
          <Route path="/contact" element={<Contact />} />

          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </div>
    </BrowserRouter>
  );
}

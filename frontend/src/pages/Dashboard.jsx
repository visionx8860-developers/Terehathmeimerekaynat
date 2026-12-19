
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  LogOut,
  LayoutDashboard,
  ClipboardList,
  CalendarDays,
  Clock,
  ShieldCheck,
  Wallet,
  Heart,
  ArrowRight,
  CheckCircle2,
  Mic,
  Headphones,
  LockKeyhole,
  UserRound,
  ChevronRight,
  AlertCircle,
  CreditCard,
  MessageCircle,
  FileText,
  Home,
  Sparkles,
} from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();

  const [user] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tmhmk_user")) || null;
    } catch {
      return null;
    }
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState("");

  const firstName = user?.name?.split(" ")[0] || "Guest";
  const fullName = user?.name || "Guest User";

  const handleLogout = () => {
    localStorage.removeItem("tmhmk_user");
    navigate("/home");
  };

  const openInfo = (title) => {
    setModal(title);
    setMenuOpen(false);
  };

  const menuItems = [
    { label: "Overview", icon: LayoutDashboard, href: "#overview" },
    { label: "My Assessment", icon: ClipboardList, href: "#assessment" },
    { label: "My Sessions", icon: CalendarDays, href: "#sessions" },
    { label: "My Progress", icon: Heart, href: "#progress" },
    { label: "My Payments", icon: Wallet, href: "#payments" },
    { label: "My Digital Vault", icon: LockKeyhole, href: "#vault" },
    { label: "Privacy Certificate", icon: ShieldCheck, href: "#privacy" },
  ];

  const journeySteps = [
    {
      number: "01",
      title: "Account & Registration",
      description: "Create your account and complete registration.",
      status: "Get Started",
      icon: UserRound,
    },
    {
      number: "02",
      title: "Introductory Call",
      description: "Book your 30-minute introductory call with Aarab.",
      status: "Upcoming",
      icon: Headphones,
    },
    {
      number: "03",
      title: "104 Personal Questions",
      description: "Share your answers through text or voice.",
      status: "Upcoming",
      icon: ClipboardList,
    },
    {
      number: "04",
      title: "Three-Day Personal Review",
      description: "Your submitted answers are reviewed in depth.",
      status: "Upcoming",
      icon: Clock,
    },
    {
      number: "05",
      title: "Five Private Sessions",
      description: "Begin your private guidance sessions and practical work.",
      status: "Upcoming",
      icon: Heart,
    },
  ];

  const sessions = [1, 2, 3, 4, 5];

  return (
    <div
      className="relative min-h-screen overflow-x-hidden text-white"
      id="overview"
    >
      {/* Dashboard Header */}
      <header className="sticky top-0 z-40 border-b border-[#E9C66D]/20 bg-[#07130F]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

          <Link to="/home" className="flex min-w-0 items-center gap-3">
            <img
              src="/logo.png"
              alt="Tere Haath Mein Meri Kaynat"
              className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12"
            />

            <div className="min-w-0">
              <h1 className="truncate font-serif text-xs font-bold tracking-wide text-white sm:text-sm">
                TERE HAATH MEIN
              </h1>
              <p className="font-serif text-xs font-bold tracking-wide text-[#F0CC78] sm:text-sm">
                MERI KAYNAT
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-4 md:flex">
            <div className="text-right">
              <p className="text-xs text-white/50">Welcome back</p>
              <p className="text-sm font-semibold text-[#F0CC78]">
                {firstName}
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E9C66D]/40 bg-[#183C2C]">
              <UserRound size={19} className="text-[#F0CC78]" />
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-full border border-[#E9C66D]/50 px-4 py-2 text-sm font-semibold text-[#F0CC78] transition hover:bg-[#F0CC78] hover:text-[#07130F]"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E9C66D]/30 bg-[#183C2C] text-[#F0CC78] md:hidden"
            aria-label="Toggle dashboard menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="border-t border-[#E9C66D]/20 bg-[#07130F] px-4 py-4 md:hidden">
            <div className="mb-4 flex items-center gap-3 rounded-xl bg-[#183C2C] p-3">
              <UserRound className="text-[#F0CC78]" />
              <div>
                <p className="text-xs text-white/60">Welcome back</p>
                <p className="text-sm font-bold text-white">{fullName}</p>
              </div>
            </div>

            <nav className="space-y-1">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-white/80 transition hover:bg-[#183C2C] hover:text-[#F0CC78]"
                >
                  <item.icon size={18} />
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              onClick={handleLogout}
              className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-300 hover:bg-red-500/10"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        )}
      </header>

      <div className="mx-auto grid max-w-[1600px] gap-6 px-4 py-6 pb-28 sm:px-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:px-8 lg:py-8 lg:pb-10">

        {/* Desktop Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-5">

            <div className="rounded-2xl border border-[#E9C66D]/25 bg-[#07130F]/85 p-5 shadow-xl backdrop-blur-xl">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#E9C66D]/40 bg-[#183C2C]">
                <UserRound size={24} className="text-[#F0CC78]" />
              </div>

              <p className="text-xs text-white/50">Welcome back</p>
              <h3 className="mt-1 break-words font-semibold text-white">
                {fullName}
              </h3>
              <p className="mt-2 text-xs text-[#F0CC78]">
                Your personal journey
              </p>
            </div>

            <div className="rounded-2xl border border-[#E9C66D]/25 bg-[#07130F]/85 p-3 shadow-xl backdrop-blur-xl">
              <p className="px-3 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F0CC78]/60">
                My Account
              </p>

              <nav className="space-y-1">
                {menuItems.map((item, index) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                      index === 0
                        ? "bg-[#F0CC78] text-[#07130F]"
                        : "text-white/75 hover:bg-[#183C2C] hover:text-[#F0CC78]"
                    }`}
                  >
                    <item.icon size={18} />
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="rounded-2xl border border-[#E9C66D]/20 bg-[#183C2C]/80 p-4 backdrop-blur-xl">
              <ShieldCheck size={25} className="mb-3 text-[#F0CC78]" />
              <h3 className="text-sm font-bold text-white">
                Your Privacy Matters
              </h3>
              <p className="mt-2 text-xs leading-6 text-white/60">
                Your personal information deserves care and confidentiality.
              </p>
            </div>
          </div>
        </aside>

        {/* Main Dashboard */}
        <main className="min-w-0 space-y-8">

          {/* Welcome Banner */}
          <section className="relative isolate overflow-hidden rounded-3xl border border-[#E9C66D]/30 bg-[#07130F]/85 p-6 shadow-2xl backdrop-blur-xl sm:p-8 lg:p-10">
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-[#E9C66D]/10" />
            <div className="pointer-events-none absolute -bottom-24 right-24 h-52 w-52 rounded-full bg-[#183C2C]/50 blur-3xl" />

            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E9C66D]/40 bg-[#183C2C]/70 px-4 py-2 text-xs font-semibold tracking-wider text-[#F0CC78]">
                <Heart size={15} />
                YOUR PERSONAL JOURNEY
              </span>

              <h2 className="mt-5 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Welcome, {firstName}
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
                A private space to share your thoughts, understand your
                relationship journey and receive personal guidance.
              </p>

              <a
                href="#assessment"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F0CC78] to-[#D6A52A] px-6 py-3 text-sm font-bold text-[#07130F] shadow-lg transition hover:scale-105"
              >
                Start Your Journey
                <ArrowRight size={18} />
              </a>
            </div>
          </section>

          {/* Quick Overview */}
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: "Personal Questions",
                value: "104",
                description: "Questions in your assessment",
                icon: ClipboardList,
              },
              {
                title: "Review Period",
                value: "3 Days",
                description: "After assessment submission",
                icon: Clock,
              },
              {
                title: "Private Sessions",
                value: "5",
                description: "Counselling sessions",
                icon: CalendarDays,
              },
              {
                title: "Practical Work",
                value: "5–7 Days",
                description: "After each session",
                icon: Heart,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E9C66D]/20 bg-[#07130F]/85 p-5 shadow-lg backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#E9C66D]/50"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/60">{item.title}</span>
                  <item.icon size={21} className="text-[#F0CC78]" />
                </div>
                <h3 className="mt-4 text-2xl font-bold text-[#F0CC78]">
                  {item.value}
                </h3>
                <p className="mt-1 text-xs text-white/50">
                  {item.description}
                </p>
              </div>
            ))}
          </section>

          {/* Assessment */}
          <section id="assessment" className="scroll-mt-28 space-y-5">
            <div>
              <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                Begin Your Assessment
              </h2>
              <p className="mt-2 text-sm leading-6 text-white/60">
                Take your time. Share your thoughts honestly and comfortably.
              </p>
            </div>

            <div className="relative isolate overflow-hidden rounded-3xl border-2 border-[#E9C66D]/50 bg-[#07130F]/90 p-6 shadow-xl backdrop-blur-xl sm:p-8">
              <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#183C2C]/60 blur-3xl" />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full border border-[#E9C66D]/40 bg-[#183C2C] px-4 py-2 text-xs font-bold tracking-wider text-[#F0CC78]">
                    PERSONAL ASSESSMENT
                  </span>
                  <ClipboardList size={28} className="text-[#F0CC78]" />
                </div>

                <h3 className="mt-6 font-serif text-2xl font-bold text-white">
                  104 Personal Questions
                </h3>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-white/65">
                  Answer 104 carefully prepared questions to help understand
                  your life, family, emotions and relationship situation.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <Mic size={20} className="mt-1 shrink-0 text-[#F0CC78]" />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Voice Answers
                      </p>
                      <p className="mt-1 text-xs leading-5 text-white/50">
                        Speak your answers where voice input is available.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FileText size={20} className="mt-1 shrink-0 text-[#F0CC78]" />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Text Answers
                      </p>
                      <p className="mt-1 text-xs leading-5 text-white/50">
                        Write your answers at your own pace.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Headphones size={20} className="mt-1 shrink-0 text-[#F0CC78]" />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Listen to Questions
                      </p>
                      <p className="mt-1 text-xs leading-5 text-white/50">
                        Audio assistance for listening to questions.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock size={20} className="mt-1 shrink-0 text-[#F0CC78]" />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Your Own Pace
                      </p>
                      <p className="mt-1 text-xs leading-5 text-white/50">
                        Take the time you need to complete your answers.
                      </p>
                    </div>
                  </div>
                </div>

                <Link
                  to="/assessment"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F0CC78] to-[#D6A52A] px-6 py-3.5 text-sm font-bold text-[#07130F] transition hover:brightness-110 sm:w-auto"
                >
                  Start Assessment
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </section>

          {/* Registration and Pricing */}
          <section className="space-y-5">
            <div>
              <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                Registration & Session Details
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Understand the registration and session charges.
              </p>
            </div>

            <div className="grid gap-5 xl:grid-cols-3">
              {/* Registration */}
              <div className="rounded-2xl border border-[#E9C66D]/30 bg-[#07130F]/85 p-6 backdrop-blur-xl">
                <Sparkles size={26} className="text-[#F0CC78]" />
                <h3 className="mt-5 text-lg font-bold text-white">
                  Registration
                </h3>
                <p className="mt-3 text-4xl font-extrabold text-[#F0CC78]">
                  ₹100
                </p>
                <p className="mt-3 text-sm leading-6 text-white/60">
                  Registration fee to begin your personal guidance journey.
                </p>
                <div className="mt-5 flex items-center gap-2 text-xs text-white/60">
                  <CheckCircle2 size={16} className="text-[#F0CC78]" />
                  Introductory call booking
                </div>
              </div>

              {/* Day */}
              <div className="rounded-2xl border border-[#E9C66D]/30 bg-[#07130F]/85 p-6 backdrop-blur-xl">
                <Clock size={26} className="text-[#F0CC78]" />
                <h3 className="mt-5 text-lg font-bold text-white">
                  Day Sessions
                </h3>
                <p className="mt-3 text-4xl font-extrabold text-[#F0CC78]">
                  ₹500
                </p>
                <p className="mt-2 text-xs text-white/50">
                  6:00 AM – 6:00 PM
                </p>
                <p className="mt-3 text-sm leading-6 text-white/60">
                  Daytime counselling package for five private sessions.
                </p>
              </div>

              {/* Night */}
              <div className="rounded-2xl border border-[#E9C66D]/50 bg-[#183C2C]/80 p-6 backdrop-blur-xl">
                <CalendarDays size={26} className="text-[#F0CC78]" />
                <h3 className="mt-5 text-lg font-bold text-white">
                  Night Sessions
                </h3>
                <p className="mt-3 text-4xl font-extrabold text-[#F0CC78]">
                  ₹1,000
                </p>
                <p className="mt-2 text-xs text-white/60">
                  6:00 PM – 6:00 AM
                </p>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  Five private sessions with an additional ₹500 night charge.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-[#E9C66D]/25 bg-[#183C2C]/70 p-4">
              <AlertCircle
                size={20}
                className="mt-0.5 shrink-0 text-[#F0CC78]"
              />
              <p className="text-xs leading-6 text-white/65">
                The ₹100 registration fee and counselling package charges are
                separate. Confirm the applicable package and payment terms
                before making a payment.
              </p>
            </div>
          </section>

          {/* Journey Timeline */}
          <section id="progress" className="scroll-mt-28 space-y-5">
            <div>
              <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                Your Counselling Journey
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Understand each step of your personal guidance process.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E9C66D]/25 bg-[#07130F]/85 p-5 shadow-xl backdrop-blur-xl sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#183C2C]">
                  <Heart size={23} className="text-[#F0CC78]" />
                </div>
                <div>
                  <h3 className="font-bold text-white">
                    Five-Step Journey
                  </h3>
                  <p className="text-xs text-white/50">
                    Your process overview
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {journeySteps.map((step, index) => (
                  <div key={step.number} className="relative flex gap-4">
                    {index !== journeySteps.length - 1 && (
                      <div className="absolute left-5 top-12 h-[calc(100%+4px)] w-px bg-[#E9C66D]/25" />
                    )}

                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E9C66D]/40 bg-[#183C2C]">
                      <step.icon size={18} className="text-[#F0CC78]" />
                    </div>

                    <div className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-white">
                          {step.number}. {step.title}
                        </h4>
                        <span className="rounded-full bg-[#183C2C] px-3 py-1 text-[10px] font-semibold text-[#F0CC78]">
                          {step.status}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-6 text-white/55">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-6 text-white/45">
                The steps above describe the service process. Your actual
                completion status and dates will be shown when connected
                to the account and booking system.
              </p>
            </div>
          </section>

          {/* Sessions */}
          <section id="sessions" className="scroll-mt-28 space-y-5">
            <div>
              <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                My Private Sessions
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Your five-session counselling plan.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E9C66D]/25 bg-[#07130F]/85 p-5 backdrop-blur-xl sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-white">
                    Session Overview
                  </h3>
                  <p className="mt-1 text-xs text-white/50">
                    Session status will update after activation.
                  </p>
                </div>
                <span className="rounded-full border border-[#E9C66D]/30 bg-[#183C2C] px-4 py-2 text-xs font-bold text-[#F0CC78]">
                  0 / 5 Completed
                </span>
              </div>

              <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-0 rounded-full bg-[#F0CC78]" />
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
                {sessions.map((number) => (
                  <div
                    key={number}
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-white">
                        Session {number}
                      </span>
                      <Clock size={17} className="text-[#F0CC78]" />
                    </div>
                    <p className="mt-3 text-xs text-white/45">
                      Awaiting activation
                    </p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => openInfo("Session Booking")}
                className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#E9C66D]/50 px-5 py-3 text-sm font-bold text-[#F0CC78] transition hover:bg-[#183C2C]"
              >
                View Session Details
                <ChevronRight size={18} />
              </button>
            </div>
          </section>

          {/* Payments */}
          <section id="payments" className="scroll-mt-28 space-y-5">
            <div>
              <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                My Payments
              </h2>
              <p className="mt-2 text-sm text-white/60">
                View your registration and counselling payment information.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E9C66D]/25 bg-[#07130F]/85 p-6 backdrop-blur-xl sm:p-7">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#183C2C]">
                  <CreditCard size={24} className="text-[#F0CC78]" />
                </div>
                <div>
                  <h3 className="font-bold text-white">
                    Payment History
                  </h3>
                  <p className="mt-1 text-xs text-white/50">
                    Your payment records will appear here after payment
                    system integration.
                  </p>
                </div>
              </div>

              <button
                onClick={() => openInfo("Payment History")}
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#F0CC78] hover:text-white"
              >
                View Payment Details
                <ChevronRight size={17} />
              </button>
            </div>
          </section>

          {/* Digital Vault */}
          <section id="vault" className="scroll-mt-28">
            <div className="rounded-2xl border border-[#E9C66D]/30 bg-[#07130F]/90 p-6 backdrop-blur-xl sm:p-8">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#183C2C]">
                    <LockKeyhole size={27} className="text-[#F0CC78]" />
                  </div>

                  <div>
                    <h3 className="font-serif text-xl font-bold text-white">
                      My Digital Vault
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-white/50">
                      Personal answers, documents and available session
                      records.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => openInfo("My Digital Vault")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E9C66D]/50 px-5 py-3 text-sm font-bold text-[#F0CC78] transition hover:bg-[#183C2C]"
                >
                  Open Vault
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </section>

          {/* Privacy Certificate */}
          <section id="privacy" className="scroll-mt-28">
            <div className="rounded-2xl border border-[#E9C66D]/30 bg-[#183C2C]/75 p-6 backdrop-blur-xl sm:p-7">
              <div className="flex items-start gap-4">
                <ShieldCheck
                  size={30}
                  className="mt-1 shrink-0 text-[#F0CC78]"
                />

                <div className="flex-1">
                  <h3 className="font-serif text-xl font-bold text-white">
                    Privacy Certificate
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-white/65">
                    Your privacy-related documents will be displayed here
                    when they have been generated and made available to
                    your account.
                  </p>

                  <button
                    onClick={() => openInfo("Privacy Certificate")}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#F0CC78] hover:text-white"
                  >
                    View Certificate
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Support */}
          <section className="relative isolate overflow-hidden rounded-3xl border border-[#E9C66D]/30 bg-[#07130F]/90 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#183C2C] blur-3xl" />

            <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-[#F0CC78]">
                  <MessageCircle size={20} />
                  <span className="text-xs font-bold uppercase tracking-widest">
                    We Are Here To Help
                  </span>
                </div>

                <h2 className="mt-3 font-serif text-2xl font-bold text-white">
                  Need Assistance?
                </h2>

                <p className="mt-2 max-w-lg text-sm leading-6 text-white/60">
                  Have questions about your journey? Contact our team for
                  assistance.
                </p>
              </div>

              <Link
                to="/contact"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F0CC78] to-[#D6A52A] px-6 py-3 text-sm font-bold text-[#07130F] transition hover:scale-105"
              >
                Contact Us
                <ArrowRight size={18} />
              </Link>
            </div>
          </section>

        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#E9C66D]/20 bg-[#07130F]/95 px-2 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-around">
          {[
            { label: "Home", icon: Home, href: "#overview" },
            { label: "Assessment", icon: ClipboardList, href: "#assessment" },
            { label: "Sessions", icon: CalendarDays, href: "#sessions" },
            { label: "Vault", icon: LockKeyhole, href: "#vault" },
            { label: "Profile", icon: UserRound, href: "#overview" },
          ].map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className={`flex min-w-0 flex-1 flex-col items-center gap-1 py-2 text-[10px] font-medium transition ${
                index === 0 ? "text-[#F0CC78]" : "text-white/55 hover:text-[#F0CC78]"
              }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      </nav>

      {/* Information Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setModal("")}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#E9C66D]/30 bg-[#07130F] p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#183C2C]">
                <AlertCircle size={23} className="text-[#F0CC78]" />
              </div>

              <button
                onClick={() => setModal("")}
                className="rounded-lg p-2 text-white/60 transition hover:bg-white/10 hover:text-white"
                aria-label="Close"
              >
                <X size={21} />
              </button>
            </div>

            <h3 className="mt-5 text-xl font-bold text-white">
              {modal}
            </h3>

            <p className="mt-3 text-sm leading-7 text-white/65">
              This section's frontend is ready. To make it fully functional,
              it needs to be connected to the backend and the required
              services.
            </p>

            <button
              onClick={() => setModal("")}
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-[#F0CC78] to-[#D6A52A] px-5 py-3 font-bold text-[#07130F] transition hover:brightness-110"
            >
              Okay
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-[#E9C66D]/15 bg-[#07130F]/90 px-5 py-6 pb-24 text-center text-xs text-white/45 lg:pb-6">
        <p>
          © {new Date().getFullYear()} Tere Haath Mein Meri Kaynat.
          All Rights Reserved.
        </p>

        <div className="mt-3 flex flex-wrap justify-center gap-5">
          <Link to="/privacy" className="transition hover:text-[#F0CC78]">
            Privacy Policy
          </Link>
          <Link to="/terms" className="transition hover:text-[#F0CC78]">
            Terms & Conditions
          </Link>
        </div>
      </footer>
    </div>
  );
}

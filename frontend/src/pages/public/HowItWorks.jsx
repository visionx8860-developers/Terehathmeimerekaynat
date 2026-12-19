
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  UserPlus,
  ClipboardList,
  Clock3,
  Search,
  Video,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  CalendarDays,
  Wallet,
  Play,
  Pause,
  Mic,
  Headphones,
  Sparkles,
  HeartHandshake,
} from "lucide-react";

import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Registration & Introductory Call",
    hindiTitle: "अकाउंट बनाएं और शुरुआती बातचीत करें",
    hindi:
      "अपनी ईमेल आईडी से अकाउंट बनाएं, ₹100 जमा करें और मुझसे (आरब से) 30 मिनट की शुरुआती बात का समय चुनें।",
    english:
      "Create your account with your email, pay ₹100 registration, and book your 30-minute introductory call with Aarab.",
    features: [
      "Create your account using email",
      "Complete ₹100 registration payment",
      "Book your 30-minute introductory call with Aarab",
    ],
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Share Your Complete Story",
    hindiTitle: "अपने सभी निजी सवालों के जवाब दें",
    hindi:
      "बिना किसी समय सीमा के आराम से बैठकर अपने सभी निजी सवालों के जवाब लिखकर या बोलकर दें।",
    english:
      "Take your time with no word or time limit to write or voice-record your answers to all personal questions.",
    features: [
      "No time limit for completing answers",
      "Write your answers comfortably",
      "Record your answers using your voice",
    ],
  },
  {
    number: "03",
    icon: Search,
    title: "Three-Day Deep Review",
    hindiTitle: "आपकी कहानी को गहराई से समझना",
    hindi:
      "आपके जवाब मिलने के बाद मैं 3 दिन तक आपकी पूरी कहानी को गहराई से पढ़ूँगा और समस्या की जड़ समझने की कोशिश करूँगा।",
    english:
      "Once submitted, I will spend 3 full days reading your story deeply to understand the root cause.",
    features: [
      "Detailed reading of your submitted answers",
      "Understanding your personal story",
      "Identifying the root concerns",
    ],
  },
  {
    number: "04",
    icon: HeartHandshake,
    title: "Five Private Sessions & Practical Work",
    hindiTitle: "पाँच निजी सेशन और प्रैक्टिकल काम",
    hindi:
      "इसके बाद हमारे 5 निजी सेशन शुरू होंगे। हर सेशन के बाद अधिकतम 5 से 7 दिन का आसान प्रैक्टिकल काम मिलेगा, और अगले सेशन से पहले मैं फिर से 3 दिन आपकी प्रगति देखूँगा।",
    english:
      "Then our 5 private sessions begin. After each session, you get simple practical tasks for 5 to 7 days, and before every next session, I take 3 days to review your progress.",
    features: [
      "Five private counseling sessions",
      "5 to 7 days of practical activities after each session",
      "3 days of progress review before the next session",
    ],
  },
];

export default function HowItWorks() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio("/audio/flute-birds.mp3");
    audio.loop = true;
    audio.volume = 0.35;

    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (audio.paused) {
        await audio.play();
        setIsPlaying(true);
      } else {
        audio.pause();
        setIsPlaying(false);
      }
    } catch (error) {
      console.error("Audio playback failed:", error);
      setIsPlaying(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen overflow-hidden bg-transparent text-white">

        {/* HERO SECTION */}
        <section className="relative px-5 pb-16 pt-20 sm:pb-20 sm:pt-28 lg:pt-32">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07130F]/45 via-transparent to-[#07130F]/60" />

          <div className="relative z-10 mx-auto max-w-6xl text-center">

            <span className="inline-flex items-center gap-2 rounded-full border border-[#E9C66D]/40 bg-[#07130F]/75 px-5 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#F0D47D] backdrop-blur-xl sm:text-sm">
              <Sparkles size={16} />
              Your Journey
            </span>

            <h1 className="mt-8 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl">
              How It
              <span className="block text-[#F0D47D]">
                Works
              </span>
            </h1>

            <h2 className="mt-5 text-xl font-semibold text-white sm:text-2xl">
              यह सफर कैसे काम करता है?
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-white/85 sm:text-base lg:text-lg">
              एक अकाउंट बनाने से लेकर आपकी कहानी को समझने और निजी सेशन
              तक का सफर। हर कदम पर आपको समय, ध्यान और मार्गदर्शन मिलेगा।
            </p>

            <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-white/65 sm:text-base">
              From creating your account to understanding your story and
              beginning private sessions, every step is designed to give
              your journey the attention it deserves.
            </p>

            <Link
              to="/verify-details"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#D6A52A] to-[#F0D47D] px-8 py-4 font-bold text-[#111B52] shadow-xl transition hover:-translate-y-1"
            >
              Get Started
              <ArrowRight size={19} />
            </Link>
          </div>
        </section>

        {/* FOUR STEPS */}
        <section className="relative px-5 py-16 sm:py-20">
          <div className="relative z-10 mx-auto max-w-7xl">

            <div className="mb-14 text-center">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#F0D47D]">
                Four Simple Steps
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                आपका सफर, चार आसान कदम
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/70 sm:text-base">
                नीचे दिए गए चार चरणों को समझें और जानें कि आपकी यात्रा
                किस तरह आगे बढ़ेगी।
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-2">

              {steps.map((step) => {
                const Icon = step.icon;

                return (
                  <article
                    key={step.number}
                    className="group relative isolate flex h-full flex-col overflow-hidden rounded-[28px] border border-[#E9C66D]/35 bg-[#07130F]/90 p-6 shadow-2xl backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#F0D47D]/75 sm:p-8 lg:p-9"
                  >
                    <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#183C2C]/50 via-transparent to-black/35" />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-sm font-bold tracking-[0.2em] text-[#F0D47D]">
                        STEP {step.number}
                      </span>

                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E9C66D]/40 bg-[#183C2C] text-[#F0D47D] transition group-hover:scale-110">
                        <Icon size={27} />
                      </div>
                    </div>

                    <div className="relative z-10 mt-7">
                      <h3 className="font-serif text-2xl font-bold leading-snug text-white sm:text-3xl">
                        {step.hindiTitle}
                      </h3>

                      <p className="mt-3 text-base font-semibold text-[#F0D47D] sm:text-lg">
                        {step.title}
                      </p>
                    </div>

                    <div className="relative z-10 mt-6">
                      <p className="text-sm leading-8 text-white/95 sm:text-base">
                        {step.hindi}
                      </p>

                      <p className="mt-5 border-t border-white/10 pt-5 text-sm leading-7 text-white/65">
                        {step.english}
                      </p>
                    </div>

                    <div className="relative z-10 mt-7 space-y-4 border-t border-[#E9C66D]/20 pt-6">
                      {step.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-start gap-3 text-sm leading-6 text-white/85"
                        >
                          <CheckCircle2
                            size={19}
                            className="mt-0.5 shrink-0 text-[#F0D47D]"
                          />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </article>
                );
              })}

            </div>
          </div>
        </section>

        {/* PROCESS HIGHLIGHTS */}
        <section className="relative px-5 py-16 sm:py-20">
          <div className="relative z-10 mx-auto max-w-6xl">

            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#F0D47D]">
                Your Personal Journey
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl">
                Time, Attention & Guidance
              </h2>

              <p className="mt-4 text-sm text-white/70 sm:text-base">
                आपकी यात्रा के कुछ महत्वपूर्ण पड़ाव।
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              <div className="rounded-2xl border border-[#E9C66D]/30 bg-[#07130F]/85 p-6 text-center backdrop-blur-xl">
                <Wallet className="mx-auto text-[#F0D47D]" size={30} />
                <p className="mt-4 text-3xl font-bold text-[#F0D47D]">
                  ₹100
                </p>
                <p className="mt-2 text-sm font-semibold text-white">
                  Registration
                </p>
                <p className="mt-2 text-xs text-white/60">
                  अकाउंट रजिस्ट्रेशन
                </p>
              </div>

              <div className="rounded-2xl border border-[#E9C66D]/30 bg-[#07130F]/85 p-6 text-center backdrop-blur-xl">
                <Clock3 className="mx-auto text-[#F0D47D]" size={30} />
                <p className="mt-4 text-3xl font-bold text-[#F0D47D]">
                  30 Min
                </p>
                <p className="mt-2 text-sm font-semibold text-white">
                  Introductory Call
                </p>
                <p className="mt-2 text-xs text-white/60">
                  शुरुआती बातचीत
                </p>
              </div>

              <div className="rounded-2xl border border-[#E9C66D]/30 bg-[#07130F]/85 p-6 text-center backdrop-blur-xl">
                <Search className="mx-auto text-[#F0D47D]" size={30} />
                <p className="mt-4 text-3xl font-bold text-[#F0D47D]">
                  3 Days
                </p>
                <p className="mt-2 text-sm font-semibold text-white">
                  Deep Review
                </p>
                <p className="mt-2 text-xs text-white/60">
                  गहराई से समीक्षा
                </p>
              </div>

              <div className="rounded-2xl border border-[#E9C66D]/30 bg-[#07130F]/85 p-6 text-center backdrop-blur-xl">
                <Video className="mx-auto text-[#F0D47D]" size={30} />
                <p className="mt-4 text-3xl font-bold text-[#F0D47D]">
                  5
                </p>
                <p className="mt-2 text-sm font-semibold text-white">
                  Private Sessions
                </p>
                <p className="mt-2 text-xs text-white/60">
                  निजी सेशन
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* FIVE SESSION CYCLE */}
        <section className="relative px-5 py-16 sm:py-20">
          <div className="relative z-10 mx-auto max-w-5xl rounded-[30px] border border-[#E9C66D]/35 bg-[#07130F]/90 p-6 shadow-2xl backdrop-blur-xl sm:p-10">

            <div className="text-center">
              <HeartHandshake className="mx-auto text-[#F0D47D]" size={38} />

              <h2 className="mt-5 font-serif text-3xl font-bold text-white sm:text-4xl">
                Your Five-Session Journey
              </h2>

              <p className="mt-3 text-base font-semibold text-[#F0D47D]">
                पाँच निजी सेशन का सफर
              </p>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/70">
                हर सेशन के बाद प्रैक्टिकल काम और अगले सेशन से पहले
                आपकी प्रगति की समीक्षा की जाएगी।
              </p>
            </div>

            <div className="mt-10 space-y-5">

              <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D6A52A] font-bold text-[#111B52]">
                  1
                </div>
                <div>
                  <h3 className="font-bold text-white">
                    Private Counseling Session
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-white/70">
                    आपके जवाबों और व्यक्तिगत कहानी को समझकर निजी बातचीत।
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D6A52A] font-bold text-[#111B52]">
                  2
                </div>
                <div>
                  <h3 className="font-bold text-white">
                    5–7 Days Practical Work
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-white/70">
                    हर सेशन के बाद रोज़मर्रा की ज़िंदगी में करने के लिए आसान
                    प्रैक्टिकल काम।
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D6A52A] font-bold text-[#111B52]">
                  3
                </div>
                <div>
                  <h3 className="font-bold text-white">
                    3 Days Progress Review
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-white/70">
                    अगले सेशन से पहले आपकी प्रगति और अनुभव को गहराई से
                    समझने के लिए समीक्षा।
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-[#E9C66D]/30 bg-[#183C2C]/50 p-5 sm:p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D6A52A] font-bold text-[#111B52]">
                  5
                </div>
                <div>
                  <h3 className="font-bold text-white">
                    Complete Five Sessions
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-white/70">
                    इसी प्रक्रिया के माध्यम से पाँचों निजी सेशन पूरे होंगे।
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* PRIVACY SECTION */}
        <section className="relative px-5 py-16 sm:py-20">
          <div className="relative z-10 mx-auto max-w-5xl rounded-[30px] border border-[#E9C66D]/35 bg-[#07130F]/90 px-6 py-12 text-center shadow-2xl backdrop-blur-xl sm:px-12 sm:py-16">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E9C66D]/40 bg-[#183C2C] text-[#F0D47D]">
              <ShieldCheck size={32} />
            </div>

            <h2 className="mt-6 font-serif text-3xl font-bold text-white sm:text-4xl">
              Your Journey, Your Comfort
            </h2>

            <p className="mt-4 text-lg font-semibold text-[#F0D47D]">
              आपकी सुविधा और आपकी कहानी महत्वपूर्ण है।
            </p>

            <p className="mx-auto mt-5 max-w-3xl text-sm leading-8 text-white/75 sm:text-base">
              हर कदम पर आराम से अपनी बात साझा करें। आपको अपने जवाब देने
              के लिए किसी तय समय सीमा में बाँधा नहीं जाएगा।
            </p>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative px-5 pb-20 pt-8 sm:pb-28">
          <div className="relative z-10 mx-auto max-w-5xl text-center">

            <Sparkles className="mx-auto text-[#F0D47D]" size={36} />

            <h2 className="mt-6 font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Every Journey
              <span className="block text-[#F0D47D]">
                Begins with One Step.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/75 sm:text-base">
              आपकी कहानी को समझने की शुरुआत आज से हो सकती है।
              पहला कदम बढ़ाएँ और अपनी शुरुआती बातचीत का समय चुनें।
            </p>

            <Link
              to="/verify-details"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#D6A52A] to-[#F0D47D] px-9 py-4 font-bold text-[#111B52] shadow-xl transition hover:-translate-y-1"
            >
              Start Registration
              <ArrowRight size={19} />
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}


import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ClipboardCheck,
  HeartHandshake,
  Clock,
  LockKeyhole,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Headphones,
  Play,
  Pause,
  Mic,
  Video,
  Moon,
  Sun,
  CalendarDays,
} from "lucide-react";

import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

const services = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "104 Personal Questions",
    hindiTitle: "104 निजी सवालों की गहराई",
    hindi:
      "आपकी ज़िंदगी, परिवार और रिश्तों को जड़ से समझने के लिए 104 खास सवाल। लिखना नहीं आता तो बटन दबाकर सवाल सुनें और बोलकर जवाब दें।",
    english:
      "104 deep questions to understand your life, family, and relationship from the root. If you cannot type, tap to listen and speak your answers.",
    features: [
      "104 specially designed questions",
      "Listen to questions through audio",
      "Speak your answers instead of typing",
    ],
    button: "Start Assessment",
    color: "from-[#D6A52A] to-[#F0D47D]",
  },
  {
    number: "02",
    icon: HeartHandshake,
    title: "One-on-One Counseling",
    hindiTitle: "व्यक्तिगत बातचीत",
    hindi:
      "आपके जवाबों को 3 दिन तक गहराई से पढ़ने के बाद, आमने-सामने (Audio/Video Call) पर निजी सलाह और हर सेशन के बाद अधिकतम 5 से 7 दिन का प्रैक्टिकल काम।",
    english:
      "After studying your answers deeply for 3 days, private 1-on-1 guidance on Audio/Video Call with practical tasks for 5 to 7 days after every session.",
    features: [
      "3 days of detailed answer review",
      "Private Audio / Video Call",
      "Practical tasks after every session",
    ],
    button: "Talk with Expert",
    color: "from-[#D6A52A] to-[#F0D47D]",
  },
  {
    number: "03",
    icon: Clock,
    title: "Day & Night Slots",
    hindiTitle: "दिन और रात के स्लॉट",
    hindi:
      "दिन का समय (सुबह 6 से शाम 6): ₹500 में 5 सेशन। रात का समय (शाम 6 से सुबह 6): ₹1,000 (₹500 फीस + ₹500 नाइट चार्ज) में 5 सेशन—ताकि जब पूरा घर सो जाए, तब आप अकेले में खुलकर बात कर सकें।",
    english:
      "Day Slot (6 AM – 6 PM): ₹500 for 5 sessions. Night Slot (6 PM – 6 AM): ₹1,000 (₹500 fee + ₹500 night charge) for 5 sessions—so you can talk freely at night when everyone is asleep.",
    features: [
      "Flexible day and night timings",
      "5 sessions in each slot package",
      "Private time for open conversations",
    ],
    button: "View Session Slots",
    color: "from-[#D6A52A] to-[#F0D47D]",
  },
  {
    number: "04",
    icon: LockKeyhole,
    title: "Lifetime Digital Vault",
    hindiTitle: "लाइफटाइम डिजिटल लॉकर",
    hindi:
      "आपकी पूरी बायोग्राफी, सभी जवाब, चैट, लिखित सुरक्षा प्रमाण पत्र और कॉल की रिकॉर्डिंग हमेशा के लिए आपके निजी लॉकर में सुरक्षित।",
    english:
      "Your complete biography, answers, chats, written security certificate, and call recordings saved for a lifetime in your private vault.",
    features: [
      "Personal biography and answers",
      "Chats and written security certificate",
      "Call recordings in your private vault",
    ],
    button: "Access My Vault",
    color: "from-[#D6A52A] to-[#F0D47D]",
  },
];

export default function Services() {
  const navigate = useNavigate();

  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio("/audio/flute-birds.mp3");
    audio.loop = true;
    audio.volume = 0.35;
    audioRef.current = audio;

    const handleEnded = () => setIsPlaying(false);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.pause();
      audio.removeEventListener("ended", handleEnded);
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

  const handleServiceClick = (serviceName) => {
    navigate(`/login?service=${encodeURIComponent(serviceName)}`);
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
              Our Services
            </span>

            <h1 className="mt-8 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl">
              A Journey Towards
              <span className="mt-2 block text-[#F0D47D]">
                Understanding & Healing
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-3xl text-sm leading-8 text-white/90 sm:text-base lg:text-lg">
              आपकी भावनाओं, आपके रिश्तों और आपकी ज़िंदगी को समझने के लिए
              एक ऐसा सफर जहाँ आपकी बात को ध्यान से सुना जाता है।
              <span className="mt-3 block text-white/75">
                A thoughtful journey designed around your emotions,
                relationships, privacy and personal understanding.
              </span>
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={() => handleServiceClick("104 Personal Questions")}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D6A52A] to-[#F0D47D] px-7 py-3.5 text-sm font-bold text-[#111B52] shadow-lg transition hover:-translate-y-1"
              >
                Begin Your Journey
                <ArrowRight size={18} />
              </button>

              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-[#07130F]/65 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/15"
              >
                How It Works
              </Link>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="relative px-5 py-12 sm:py-16">
          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#F0D47D]">
              What We Offer
            </span>

            <h2 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              हमारी सेवाएँ
            </h2>

            <p className="mt-5 text-sm leading-8 text-white/85 sm:text-base">
              हर इंसान की कहानी अलग होती है। इसलिए हमारी सेवाएँ आपकी
              ज़रूरतों को समझने और आपके लिए एक व्यक्तिगत अनुभव तैयार करने
              के उद्देश्य से बनाई गई हैं।
            </p>

            <p className="mt-3 text-sm leading-7 text-white/65 sm:text-base">
              Every person has a different story. Our services are designed
              to offer a structured and personal experience based on your needs.
            </p>
          </div>
        </section>

        {/* FOUR SERVICES */}
        <section className="relative px-5 pb-20 pt-6 sm:pb-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="group relative isolate flex h-full flex-col overflow-hidden rounded-[28px] border border-[#E9C66D]/35 bg-[#07130F]/90 p-6 shadow-2xl backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#F0D47D]/75 sm:p-8 lg:p-9"
                >
                  <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#183C2C]/50 via-transparent to-black/35" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="text-sm font-bold tracking-[0.2em] text-[#F0D47D]">
                      SERVICE {service.number}
                    </span>

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E9C66D]/40 bg-[#183C2C] text-[#F0D47D] transition group-hover:scale-110">
                      <Icon size={28} />
                    </div>
                  </div>

                  <div className="relative z-10 mt-7">
                    <h3 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                      {service.hindiTitle}
                    </h3>

                    <p className="mt-2 text-base font-semibold text-[#F0D47D] sm:text-lg">
                      {service.title}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6">
                    <p className="text-sm leading-8 text-white/95 sm:text-base">
                      {service.hindi}
                    </p>

                    <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-7 text-white/65">
                      {service.english}
                    </p>
                  </div>

                  <div className="relative z-10 mt-7 space-y-4 border-t border-[#E9C66D]/20 pt-6">
                    {service.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-6 text-white/85"
                      >
                        <ShieldCheck
                          size={19}
                          className="mt-0.5 shrink-0 text-[#F0D47D]"
                        />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="relative z-10 mt-auto pt-8">
                    <button
                      type="button"
                      onClick={() => handleServiceClick(service.title)}
                      className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#D6A52A] to-[#F0D47D] px-5 py-4 text-sm font-bold text-[#111B52] shadow-lg transition hover:-translate-y-1 hover:shadow-xl sm:w-auto sm:min-w-[210px]"
                    >
                      {service.button}
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* DAY AND NIGHT PRICING */}
        <section className="relative px-5 py-16 sm:py-20">
          <div className="relative z-10 mx-auto max-w-6xl">

            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#F0D47D]">
                Flexible Timings
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl">
                Choose Your Comfort Time
              </h2>

              <p className="mt-4 text-sm text-white/70 sm:text-base">
                अपनी सुविधा के अनुसार दिन या रात का समय चुनें।
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">

              {/* DAY SLOT */}
              <div className="relative overflow-hidden rounded-3xl border border-[#E9C66D]/35 bg-[#07130F]/90 p-7 text-center shadow-2xl backdrop-blur-xl sm:p-9">
                <Sun className="mx-auto text-[#F0D47D]" size={38} />

                <h3 className="mt-5 text-2xl font-bold text-white">
                  Day Slot
                </h3>

                <p className="mt-2 text-sm text-[#F0D47D]">
                  दिन का समय
                </p>

                <div className="mt-6">
                  <span className="text-5xl font-bold text-[#F0D47D]">
                    ₹500
                  </span>
                </div>

                <p className="mt-4 text-sm text-white/80">
                  सुबह 6 बजे से शाम 6 बजे तक
                </p>

                <p className="mt-1 text-sm text-white/65">
                  6 AM – 6 PM
                </p>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E9C66D]/30 bg-[#183C2C] px-5 py-2.5 text-sm font-semibold text-white">
                  <CalendarDays size={17} className="text-[#F0D47D]" />
                  5 Sessions
                </div>
              </div>

              {/* NIGHT SLOT */}
              <div className="relative overflow-hidden rounded-3xl border border-[#E9C66D]/50 bg-[#07130F]/95 p-7 text-center shadow-2xl backdrop-blur-xl sm:p-9">
                <Moon className="mx-auto text-[#F0D47D]" size={38} />

                <h3 className="mt-5 text-2xl font-bold text-white">
                  Night Slot
                </h3>

                <p className="mt-2 text-sm text-[#F0D47D]">
                  रात का समय
                </p>

                <div className="mt-6">
                  <span className="text-5xl font-bold text-[#F0D47D]">
                    ₹1,000
                  </span>
                </div>

                <p className="mt-4 text-sm text-white/80">
                  शाम 6 बजे से सुबह 6 बजे तक
                </p>

                <p className="mt-1 text-sm text-white/65">
                  6 PM – 6 AM
                </p>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E9C66D]/30 bg-[#183C2C] px-5 py-2.5 text-sm font-semibold text-white">
                  <CalendarDays size={17} className="text-[#F0D47D]" />
                  5 Sessions
                </div>

                <p className="mt-5 text-xs leading-6 text-white/55">
                  ₹500 Session Fee + ₹500 Night Charge
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PRIVACY SECTION */}
        <section className="relative px-5 py-16 sm:py-20">
          <div className="relative z-10 mx-auto max-w-5xl rounded-[30px] border border-[#E9C66D]/35 bg-[#07130F]/90 px-6 py-12 text-center shadow-2xl backdrop-blur-xl sm:px-12 sm:py-16">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E9C66D]/40 bg-[#183C2C] text-[#F0D47D]">
              <LockKeyhole size={32} />
            </div>

            <h2 className="mt-6 font-serif text-3xl font-bold text-white sm:text-4xl">
              Your Story Deserves Privacy
            </h2>

            <h3 className="mt-3 text-lg font-semibold text-[#F0D47D]">
              आपकी कहानी, आपकी पहचान और आपकी निजता
            </h3>

            <p className="mx-auto mt-5 max-w-3xl text-sm leading-8 text-white/75 sm:text-base">
              आपकी बायोग्राफी, जवाब, चैट और अन्य व्यक्तिगत रिकॉर्ड के लिए
              एक निजी डिजिटल लॉकर की व्यवस्था का उद्देश्य है।
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-4 text-sm text-white/80">
              <span className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-[#F0D47D]" />
                Personal Records
              </span>

              <span className="flex items-center gap-2">
                <LockKeyhole size={18} className="text-[#F0D47D]" />
                Private Vault
              </span>

              <span className="flex items-center gap-2">
                <Headphones size={18} className="text-[#F0D47D]" />
                Call Records
              </span>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative px-5 pb-20 pt-8 sm:pb-28">
          <div className="relative z-10 mx-auto max-w-5xl text-center">

            <Sparkles className="mx-auto text-[#F0D47D]" size={34} />

            <h2 className="mt-6 font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Sometimes, One Conversation
              <span className="block text-[#F0D47D]">
                Can Change Everything.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/75 sm:text-base">
              कभी-कभी एक सही बातचीत, एक नई शुरुआत का रास्ता खोल सकती है।
              अपनी बात कहने की दिशा में पहला कदम बढ़ाएँ।
            </p>

            <button
              type="button"
              onClick={() => handleServiceClick("Personal Counseling")}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#D6A52A] to-[#F0D47D] px-9 py-4 font-bold text-[#111B52] shadow-xl transition hover:-translate-y-1"
            >
              Start Your Journey
              <ArrowRight size={19} />
            </button>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

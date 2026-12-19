
import { Link } from "react-router-dom";

import {
  HeartHandshake,
  ShieldCheck,
  Scale,
  Compass,
  ArrowRight,
  Sparkles,
  Heart,
} from "lucide-react";

import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

const coreValues = [
  {
    icon: HeartHandshake,
    number: "01",
    title: "सच्ची हमदर्दी",
    subtitle: "True Empathy",
    description:
      "आपकी बात को केस की तरह नहीं, अपने परिवार की तकलीफ़ समझकर सुना जाता है।",
    english:
      "Your pain is not treated like a case file, but heard like a family member’s struggle.",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "100% गोपनीयता",
    subtitle: "100% Privacy & Zero-Leak",
    description:
      "आपकी पहचान, आवाज़ और कहानी हमेशा डिजिटल ताले में बंद रहती है।",
    english:
      "Your identity, voice, and story always remain locked in complete digital security.",
  },
  {
    icon: Scale,
    number: "03",
    title: "कोई रोक-टोक या ताना नहीं",
    subtitle: "No Judgment",
    description:
      "यहाँ कोई आपको गलत नहीं ठहराता, सिर्फ़ समाधान की बात होती है।",
    english:
      "Nobody blames or judges you here; we focus only on finding solutions.",
  },
  {
    icon: Compass,
    number: "04",
    title: "ज़मीनी और आसान रास्ते",
    subtitle: "Practical Guidance",
    description:
      "किताबी ज्ञान नहीं, बल्कि रोज़मर्रा की ज़िंदगी में काम आने वाले छोटे-छोटे बदलाव।",
    english:
      "No bookish lectures—only simple, practical steps that work in real daily life.",
  },
];

export default function OurVision() {
  return (
    <>
      <Navbar />

      <main className="relative z-10 min-h-screen overflow-x-hidden text-white">

        {/* HERO / OUR VISION */}
        <section className="relative px-5 pb-16 pt-24 sm:pb-24 sm:pt-32">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-transparent" />

          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E9C66D]/50 bg-[#07130F]/75 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F8E7B3] backdrop-blur-xl sm:text-sm">
              <Sparkles size={16} />
              Our Vision · हमारा उद्देश्य
            </span>

            <h1 className="mt-8 font-serif text-3xl font-bold leading-tight text-white drop-shadow-2xl sm:text-5xl lg:text-6xl">
              हर घर में दोबारा वही
              <span className="mt-3 block text-[#F0CC78]">
                हँसी और विश्वास लौटाना
              </span>
            </h1>

            <h2 className="mx-auto mt-7 max-w-4xl font-serif text-xl font-semibold leading-relaxed text-[#FFF4D9] sm:text-2xl">
              Bringing Back the Same Laughter and Trust to Every Home
            </h2>

            <div className="mx-auto mt-8 h-1 w-24 rounded-full bg-gradient-to-r from-transparent via-[#E9C66D] to-transparent" />

            {/* VISION DESCRIPTION */}
            <div className="relative isolate mt-12 overflow-hidden rounded-[2rem] border border-[#E9C66D]/40 bg-[#07130F]/90 p-7 text-left shadow-2xl backdrop-blur-xl sm:p-12">
              <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#183C2C]/50 via-transparent to-black/30" />

              <div className="relative z-10">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D6A52A]/15 text-[#F0CC78]">
                    <Heart size={25} />
                  </div>

                  <h3 className="text-xl font-bold text-[#F0CC78]">
                    हमारा सपना · Our Dream
                  </h3>
                </div>

                <p className="text-justify text-base font-medium leading-9 text-white sm:text-lg sm:leading-10">
                  हमारा बस एक ही सपना है कि कोई भी घर सिर्फ़ इसलिए न टूटे क्योंकि दोनों के बीच कोई बात समझने वाला नहीं था। हम एक ऐसा 100% गुप्त माहौल दे रहे हैं जहाँ बिना किसी डर, शर्म या समाज के ताने के आप अपने दिल का बोझ हल्का कर सकें और अपने प्यार को वापस पा सकें।
                </p>

                <div className="my-8 border-t border-white/20" />

                <p className="text-justify text-base font-medium leading-9 text-white sm:text-lg sm:leading-10">
                  Our only dream is that no home breaks just because there was no one to understand. We provide a 100% confidential environment where you can unburden your heart without fear, shame, or judgment and win back your love.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FOUR CORE BOXES */}
        <section className="relative px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl">

            {/* SECTION HEADING */}
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#F0CC78]">
                Our Core Principles
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-white drop-shadow-xl sm:text-4xl">
                हमारे चार मूल सिद्धांत
              </h2>

              <p className="mt-4 text-base font-medium leading-8 text-white">
                Four Core Pillars That Guide Our Purpose
              </p>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#D6A52A]" />
            </div>

            {/* CORE VALUE CARDS */}
            <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {coreValues.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.number}
                    className="group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-[#E9C66D]/35 bg-[#07130F]/90 p-7 shadow-2xl backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-[#F0CC78]/80"
                  >
                    <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#183C2C]/50 via-transparent to-black/30 transition duration-500 group-hover:from-[#24543C]/60" />

                    <div className="relative z-10 flex flex-1 flex-col">
                      <div className="flex items-center justify-between">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D6A52A]/15 text-[#F0CC78] transition duration-300 group-hover:scale-110">
                          <Icon size={28} />
                        </div>

                        <span className="font-serif text-3xl font-bold text-[#F0CC78]/60">
                          {item.number}
                        </span>
                      </div>

                      <h3 className="mt-7 text-xl font-bold leading-snug text-[#FFF4D9]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm font-bold leading-6 text-[#F0CC78]">
                        {item.subtitle}
                      </p>

                      <div className="mt-5 h-[2px] w-12 rounded-full bg-[#D6A52A] transition-all duration-300 group-hover:w-20" />

                      <p className="mt-5 text-sm font-medium leading-7 text-white sm:text-base">
                        {item.description}
                      </p>

                      <p className="mt-4 border-t border-white/15 pt-4 text-sm leading-7 text-white/85">
                        {item.english}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CLOSING MESSAGE */}
        <section className="relative px-5 py-16 sm:py-24">
          <div className="relative isolate mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-[#E9C66D]/40 bg-[#07130F]/90 px-6 py-14 text-center shadow-2xl backdrop-blur-xl sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#183C2C]/60 via-transparent to-black/40" />

            <div className="relative z-10">
              <Heart className="mx-auto text-[#F0CC78]" size={38} />

              <h2 className="mt-6 font-serif text-3xl font-bold text-white sm:text-4xl">
                हर घर में फिर से खुशियाँ लौटें।
              </h2>

              <p className="mt-4 text-lg font-semibold text-[#F0CC78]">
                May Every Home Find Its Happiness Again.
              </p>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/90">
                हर रिश्ते को समझने का एक मौका मिलना चाहिए।
                एक नई उम्मीद की शुरुआत आज से करें।
              </p>

              <Link
                to="/signup"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#F3D27D] to-[#D9A72F] px-8 py-4 font-bold text-[#20233B] shadow-xl transition duration-300 hover:-translate-y-1"
              >
                अपनी नई शुरुआत करें
                <ArrowRight size={19} />
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}


import { Link } from "react-router-dom";

import {
  Heart,
  ShieldCheck,
  Sparkles,
  Target,
  Eye,
  Handshake,
  ArrowRight,
  Star,
  HandHeart,
} from "lucide-react";

import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

const values = [
  {
    icon: Heart,
    title: "Empathy",
    description:
      "We believe every person deserves to be heard, understood and treated with kindness.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy & Trust",
    description:
      "We value personal privacy and aim to create an experience built on trust and respect.",
  },
  {
    icon: Handshake,
    title: "Respect",
    description:
      "Every individual and every perspective deserves dignity, care and consideration.",
  },
  {
    icon: Sparkles,
    title: "Meaningful Experiences",
    description:
      "We focus on thoughtful interactions that encourage understanding and positive growth.",
  },
];

const reasons = [
  "A thoughtful and user-friendly experience",
  "A privacy-conscious approach",
  "Respect for individual perspectives",
  "A focus on meaningful understanding",
];

const cardStyle =
  "relative isolate overflow-hidden rounded-3xl border border-[#E9C66D]/30 bg-[#07130F]/85 shadow-2xl backdrop-blur-xl";

const CardOverlay = () => (
  <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#183C2C]/45 via-transparent to-black/30" />
);

export default function About() {
  return (
    <>
      <Navbar />

      <main className="relative z-10 min-h-screen overflow-x-hidden text-white">

        {/* HERO SECTION */}
        <section className="relative px-5 py-24 sm:py-28 lg:py-32">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/45" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent" />

          <div className="relative z-10 mx-auto max-w-7xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E9C66D]/50 bg-black/30 px-5 py-2.5 text-sm font-semibold text-[#F8E7B3] backdrop-blur-md">
              <Sparkles size={16} />
              Get to Know Us
            </span>

            <h1 className="mt-7 font-serif text-4xl font-bold leading-tight text-white drop-shadow-2xl sm:text-5xl lg:text-6xl">
              About
              <span className="mt-3 block text-[#F0CC78]">
                Tere Haath Mein Meri Kaynat
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-base font-medium leading-8 text-white drop-shadow-lg sm:text-lg">
              A thoughtful space built around emotions, understanding,
              respect and the importance of meaningful connections.
            </p>
          </div>
        </section>

        {/* OUR STORY */}
        <section className="relative px-5 py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14">

            {/* LOGO */}
            <div className="relative isolate mx-auto flex aspect-square w-full max-w-md items-center justify-center overflow-hidden rounded-[2rem] border border-[#E9C66D]/30 bg-[#07130F]/65 shadow-2xl backdrop-blur-md">
              <CardOverlay />

              <div className="pointer-events-none absolute inset-8 z-0 rounded-full bg-[#D6A52A]/20 blur-3xl" />

              <img
                src="/logo.png"
                alt="Tere Haath Mein Meri Kaynat"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                className="relative z-10 max-h-[75%] max-w-[75%] object-contain drop-shadow-2xl"
              />
            </div>

            {/* STORY CONTENT */}
            <div className={`${cardStyle} p-6 sm:p-10`}>
              <CardOverlay />

              <div className="relative z-10">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F0CC78] sm:text-sm">
                  Our Story · हमारी कहानी
                </span>

                <h2 className="mt-5 font-serif text-3xl font-bold leading-snug text-white sm:text-4xl">
                  सिर्फ़ एक नाम नहीं,
                  <span className="mt-2 block text-[#F0CC78]">
                    एक टूटे हुए इंसान का संकल्प
                  </span>
                </h2>

                <h3 className="mt-5 text-lg font-semibold leading-relaxed text-white sm:text-xl">
                  Not Just a Name, A Broken Soul’s True Promise
                </h3>

                <div className="mt-7 h-1 w-24 rounded-full bg-[#D6A52A]" />

                {/* HINDI STORY */}
                <div className="mt-10">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#111B52] text-[#E9C66D] shadow-lg">
                      <Heart size={24} />
                    </div>

                    <h3 className="text-xl font-bold text-[#FFF0C5]">
                      हमारी कहानी
                    </h3>
                  </div>

                  <p className="text-justify text-base font-medium leading-9 text-white sm:text-lg sm:leading-10">
                    जब घर की दीवारों में खामोशी आ जाती है और अपनों के बीच गलतफहमियाँ घर कर लेती हैं, तो बाहर दुनिया को सब ठीक दिखता है, पर अंदर इंसान हर पल टूटता है। 'तेरे हाथ में मेरी कायनात' किसी ऑफिस में बैठकर बनाया गया कारोबार नहीं है। इसके संस्थापक आरब ने खुद 8 साल तक रिश्तों की तड़प और अकेलापन सहा है। पत्नी के दूर जाने के बाद 10 महीनों से बिना किसी सहारे के अकेले 3 मासूम बच्चों को पालते हुए उन्होंने महसूस किया कि काश! समय रहते कोई ऐसा अपना होता जो बिना किसी स्वार्थ के बात सुनता और रास्ता दिखाता। यह जगह हर उस इंसान के लिए है जो अपने रिश्ते को आखिरी साँस तक बचाना चाहता है।
                  </p>
                </div>

                {/* ENGLISH STORY */}
                <div className="mt-12 border-t border-white/20 pt-10">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#167447] text-white shadow-lg">
                      <HandHeart size={24} />
                    </div>

                    <h3 className="text-xl font-bold text-[#FFF0C5]">
                      Our Story
                    </h3>
                  </div>

                  <p className="text-justify text-base font-medium leading-9 text-white sm:text-lg sm:leading-10">
                    When silence fills the walls of a home and misunderstandings grow between loved ones, everything looks fine to the outside world, yet a person breaks inside every moment. 'Tere Haath Mein Meri Kaynat' is not a business built in a corporate office. Its founder, Aarab, personally endured 8 years of deep emotional pain and loneliness. After his wife left, raising 3 young children alone without parental support for 10 months, he realized how much a person needs someone who listens without judgment and shows the right path. This space is for everyone who wants to save their relationship till their last breath.
                  </p>
                </div>

                {/* STORY MESSAGE */}
                <div className="relative isolate mt-10 overflow-hidden rounded-2xl border border-[#F0CC78]/35 bg-[#0C2118]/80 p-6 text-center">
                  <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#D6A52A]/10 via-transparent to-[#167447]/20" />

                  <div className="relative z-10">
                    <Heart className="mx-auto text-[#F0CC78]" size={30} />

                    <p className="mt-3 text-lg font-bold text-[#FFF4D9]">
                      हर कहानी सुने जाने के योग्य है।
                    </p>

                    <p className="mt-2 text-sm font-medium text-white">
                      Every story deserves to be heard.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VISION AND MISSION */}
        <section className="relative px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#F0CC78] drop-shadow-lg">
                Our Purpose
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-white drop-shadow-xl sm:text-4xl">
                Our Vision & Mission
              </h2>

              <p className="mt-4 text-base leading-7 text-white drop-shadow-md">
                The principles that guide our approach and shape our platform.
              </p>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#D6A52A]" />
            </div>

            <div className="mt-12 grid gap-7 md:grid-cols-2">

              {/* VISION */}
              <div className={`${cardStyle} p-7 transition duration-300 hover:-translate-y-2 hover:border-[#F0CC78]/70 sm:p-10`}>
                <CardOverlay />

                <div className="relative z-10">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#111B52] text-[#E9C66D]">
                    <Eye size={28} />
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-white">
                    Our Vision
                  </h3>

                  <p className="mt-4 text-base font-medium leading-8 text-white">
                    To build a thoughtful digital environment where understanding, empathy, trust and meaningful connections are valued.
                  </p>
                </div>
              </div>

              {/* MISSION */}
              <div className={`${cardStyle} p-7 transition duration-300 hover:-translate-y-2 hover:border-[#F0CC78]/70 sm:p-10`}>
                <CardOverlay />

                <div className="relative z-10">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#111B52] text-[#E9C66D]">
                    <Target size={28} />
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-white">
                    Our Mission
                  </h3>

                  <p className="mt-4 text-base font-medium leading-8 text-white">
                    To offer a simple, respectful and user-friendly experience that encourages thoughtful conversations and personal understanding.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* OUR VALUES */}
        <section className="relative px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#F0CC78]">
                What Matters to Us
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl">
                Our Core Values
              </h2>

              <p className="mt-4 text-base leading-7 text-white drop-shadow-md">
                The values behind every experience we aim to create.
              </p>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#D6A52A]" />
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => {
                const Icon = value.icon;

                return (
                  <div
                    key={value.title}
                    className={`${cardStyle} group p-7 transition duration-300 hover:-translate-y-2 hover:border-[#F0CC78]/70`}
                  >
                    <CardOverlay />

                    <div className="relative z-10">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#111B52] text-[#E9C66D] shadow-lg transition duration-300 group-hover:scale-110">
                        <Icon size={27} />
                      </div>

                      <h3 className="mt-6 text-xl font-bold text-white">
                        {value.title}
                      </h3>

                      <p className="mt-3 text-sm font-medium leading-7 text-white">
                        {value.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="relative px-5 py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">

            <div className={`${cardStyle} p-7 sm:p-10`}>
              <CardOverlay />

              <div className="relative z-10">
                <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#F0CC78]">
                  Why Choose Us
                </span>

                <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Designed Around
                  <span className="mt-2 block text-[#E9C66D]">
                    Understanding & Respect
                  </span>
                </h2>

                <p className="mt-6 text-base font-medium leading-8 text-white">
                  We believe a good digital experience should be easy to understand, comfortable to use and respectful of every individual.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {reasons.map((reason) => (
                <div
                  key={reason}
                  className="relative isolate flex items-start gap-4 overflow-hidden rounded-2xl border border-[#E9C66D]/30 bg-[#07130F]/85 p-5 shadow-xl backdrop-blur-xl transition duration-300 hover:border-[#F0CC78]/70"
                >
                  <CardOverlay />

                  <ShieldCheck
                    size={22}
                    className="relative z-10 mt-0.5 shrink-0 text-[#E9C66D]"
                  />

                  <p className="relative z-10 text-sm font-medium leading-7 text-white sm:text-base">
                    {reason}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* CTA */}
        <section className="relative px-5 py-16 sm:py-24">
          <div className={`${cardStyle} mx-auto max-w-5xl px-6 py-14 text-center sm:px-12 sm:py-16`}>
            <CardOverlay />

            <div className="relative z-10">
              <Star className="mx-auto text-[#E9C66D]" size={36} />

              <h2 className="mt-5 font-serif text-3xl font-bold text-white sm:text-4xl">
                Begin Your Journey With Us
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-8 text-white">
                Explore our platform and discover an experience centred on meaningful understanding and thoughtful connections.
              </p>

              <Link
                to="/home"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D6A52A] to-[#F0D47D] px-8 py-3.5 font-bold text-[#111B52] shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
              >
                Explore Website
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

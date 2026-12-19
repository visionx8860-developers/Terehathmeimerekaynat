
import { Link } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

import {
  Heart,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Users,
  HandHeart,
  LockKeyhole,
  Compass,
} from "lucide-react";

export default function Home() {
  const values = [
    {
      icon: Heart,
      title: "भावनात्मक समझ",
      subtitle: "Emotional Understanding",
      description:
        "हर व्यक्ति की भावनाओं और अनुभवों को सम्मान के साथ सुनना।",
      english:
        "Listening to every person's feelings and experiences with respect.",
    },
    {
      icon: ShieldCheck,
      title: "निजता का सम्मान",
      subtitle: "Respect for Privacy",
      description:
        "आपकी व्यक्तिगत जानकारी की सुरक्षा को प्राथमिकता देना।",
      english:
        "Treating the protection of your personal information as a priority.",
    },
    {
      icon: Users,
      title: "सही मार्गदर्शन",
      subtitle: "Thoughtful Guidance",
      description:
        "रिश्तों को समझने और आगे का रास्ता तलाशने में सहयोग देना।",
      english:
        "Supporting people as they understand relationships and explore their next steps.",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
      <div className="relative z-10">
        <Navbar />

        {/* HERO SECTION */}
        <section
          id="home"
          className="relative flex min-h-[760px] items-center overflow-hidden px-5 pb-36 pt-24 sm:min-h-[820px] sm:px-8 lg:min-h-[900px]"
        >
          {/* Dark cinematic overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-black/65" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent" />

          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">

            {/* LEFT CONTENT */}
            <div className="max-w-3xl text-center lg:text-left">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#E9C66D]/50 bg-black/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8E7B3] backdrop-blur-md sm:text-sm">
                <Sparkles size={16} />
                A Space of Hope & Understanding
              </div>

              <h1 className="font-serif text-5xl font-bold leading-[1.12] tracking-tight text-[#FFF8E9] drop-shadow-2xl sm:text-6xl md:text-7xl lg:text-[82px]">
                तेरे हाथ में
                <span className="mt-2 block text-[#F0CC78]">
                  मेरी कायनात
                </span>
              </h1>

              <h2 className="mt-6 font-serif text-xl font-medium tracking-wide text-white/90 sm:text-2xl md:text-3xl">
                Tere Haath Mein Meri Kaynat
              </h2>

              <div className="mx-auto mt-7 h-[2px] w-28 bg-gradient-to-r from-transparent via-[#E9C66D] to-transparent lg:mx-0" />

              <p className="mx-auto mt-7 max-w-2xl text-base font-medium leading-8 text-white/95 drop-shadow-lg sm:text-lg md:text-xl lg:mx-0">
                टूटे हुए दिलों और बिखरते हुए घरों को फिर से जोड़ने
                का एक सच्चा और सुरक्षित ठिकाना।
              </p>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/80 sm:text-base lg:mx-0">
                A true and safe space to heal broken hearts and
                reunite crumbling homes.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start">
                <Link
                  to="/signup"
                  className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#F3D27D] to-[#D9A72F] px-8 py-4 font-bold text-[#20233B] shadow-[0_10px_35px_rgba(0,0,0,0.3)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(217,167,47,0.3)]"
                >
                  अपनी नई शुरुआत करें
                  <ArrowRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <a
                  href="#about"
                  className="inline-flex items-center rounded-full border border-white/50 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
                >
                  हमारी कहानी जानें
                </a>
              </div>
            </div>


            {/* RIGHT EXPLORE SQUARE BOX */}
            <div className="flex w-full justify-center px-4 py-6 lg:justify-end lg:px-8 lg:py-0">
              <a
                href="#about"
                aria-label="Explore our story"
                className="group relative flex aspect-square w-full max-w-[280px] flex-col items-center justify-center overflow-hidden rounded-[28px] border border-[#F0CC78]/60 bg-black/30 p-8 text-center shadow-[0_25px_70px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-[#F0CC78] hover:bg-black/45 hover:shadow-[0_30px_80px_rgba(0,0,0,0.45)] sm:max-w-[320px] lg:max-w-[340px]"
              >
                {/* Inner Border */}
                <span className="pointer-events-none absolute inset-3 rounded-[20px] border border-white/20" />

                {/* Decorative Glow */}
                <span className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#E9C66D]/15 blur-3xl transition duration-500 group-hover:bg-[#E9C66D]/25" />

                {/* Content */}
                <span className="relative text-xs font-semibold tracking-[0.35em] text-[#F8E7B3] sm:text-sm">
                  DISCOVER
                </span>

                <span className="relative mt-5 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Explore
                  <span className="block text-[#F0CC78]">Our Story</span>
                </span>

                <span className="relative mt-5 h-[2px] w-14 bg-[#E9C66D]" />

                <span className="relative mt-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#F0CC78]/60 text-white transition-all duration-300 group-hover:translate-x-2 group-hover:bg-[#E9C66D] group-hover:text-[#111B52]">
                  <ArrowRight size={23} />
                </span>

                <span className="relative mt-5 text-xs tracking-widest text-white/70">
                  HOPE · TRUST · UNDERSTANDING
                </span>
              </a>
            </div>
          </div>


          {/* BOTTOM INFORMATION BAR */}
          <div className="absolute bottom-12 left-1/2 w-[calc(100%-32px)] max-w-5xl -translate-x-1/2">
            <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-[#F1DCA9]/70 bg-[#F8F0DE]/95 text-[#25233A] shadow-[0_20px_55px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:grid-cols-4">

              <div className="flex items-center gap-3 border-b border-[#D8C9A8] px-4 py-5 sm:border-b-0 sm:border-r sm:px-6">
                <LockKeyhole className="shrink-0 text-[#A77B24]" size={22} />
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-[#82775F]">
                    PRIVACY
                  </p>
                  <p className="mt-1 text-xs font-bold sm:text-sm">
                    आपकी बात सुरक्षित
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 border-b border-[#D8C9A8] px-4 py-5 sm:border-b-0 sm:border-r sm:px-6">
                <Compass className="shrink-0 text-[#A77B24]" size={23} />
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-[#82775F]">
                    GUIDANCE
                  </p>
                  <p className="mt-1 text-xs font-bold sm:text-sm">
                    सही मार्गदर्शन
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 px-4 py-5 sm:border-r sm:border-[#D8C9A8] sm:px-6">
                <HandHeart className="shrink-0 text-[#A77B24]" size={23} />
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-[#82775F]">
                    SUPPORT
                  </p>
                  <p className="mt-1 text-xs font-bold sm:text-sm">
                    भावनात्मक सहयोग
                  </p>
                </div>
              </div>

              <Link
                to="/signup"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#EBC45E] to-[#D9A32A] px-3 py-5 text-center text-sm font-extrabold text-[#25233A] transition hover:brightness-105 sm:px-5"
              >
                JOIN NOW
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* BOTTOM TAGLINE */}
        <section className="relative px-5 py-14 text-center">
          <div className="pointer-events-none absolute inset-0 bg-black/15 backdrop-blur-[2px]" />

          <div className="relative mx-auto max-w-4xl">
            <p className="font-serif text-3xl font-bold text-[#FFF4D9] drop-shadow-xl sm:text-4xl md:text-5xl">
              जहाँ रिश्तों को मिले नई उम्मीद।
            </p>
            <p className="mt-4 font-serif text-lg italic text-[#F0CC78] sm:text-2xl">
              Where Every Heart Deserves a New Beginning.
            </p>
          </div>
        </section>


{/* ABOUT US */}
<section
  id="about"
  className="relative isolate px-5 py-20 sm:py-24"
>
  {/* SAME CINEMATIC BACKGROUND AS HERO */}
  <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/35 via-black/25 to-black/65" />
  <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/65 via-black/25 to-transparent" />

  <div className="relative mx-auto max-w-7xl">
    <div className="mx-auto max-w-4xl p-6 text-white sm:p-12">

      {/* HEADING */}
      <div className="text-center">
        <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#F0CC78] drop-shadow-lg">
          About Us · हमारे बारे में
        </span>

        <h2 className="mt-5 font-serif text-3xl font-bold leading-snug text-[#FFF8E9] drop-shadow-2xl sm:text-4xl">
          सिर्फ़ एक नाम नहीं,
          <span className="block text-[#F0CC78]">
            एक टूटे हुए इंसान का संकल्प
          </span>
        </h2>

        <h3 className="mt-5 text-lg font-semibold text-white/95 drop-shadow-lg sm:text-xl">
          Not Just a Name, A Broken Soul’s True Promise
        </h3>

        <div className="mx-auto mt-7 h-1 w-24 rounded-full bg-[#D6A52A]" />
      </div>

      {/* HINDI STORY */}
      <div className="mt-12">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#F0CC78]/40 bg-[#111B52]/80 text-[#F0CC78] shadow-lg">
            <Heart size={26} />
          </div>

          <h3 className="text-xl font-bold text-[#FFF4D9] drop-shadow-lg sm:text-2xl">
            हमारी कहानी
          </h3>
        </div>

        <p className="text-justify text-base font-medium leading-9 text-white drop-shadow-lg sm:text-lg sm:leading-10">
          जब घर की दीवारों में खामोशी आ जाती है और अपनों
          के बीच गलतफहमियाँ घर कर लेती हैं, तो बाहर दुनिया
          को सब ठीक दिखता है, पर अंदर इंसान हर पल टूटता
          है। 'तेरे हाथ में मेरी कायनात' किसी ऑफिस में
          बैठकर बनाया गया कारोबार नहीं है। इसके संस्थापक
          आरब ने खुद 8 साल तक रिश्तों की तड़प और अकेलापन
          सहा है। पत्नी के दूर जाने के बाद 10 महीनों से
          बिना किसी सहारे के अकेले 3 मासूम बच्चों को पालते
          हुए उन्होंने महसूस किया कि काश! समय रहते कोई
          ऐसा अपना होता जो बिना किसी स्वार्थ के बात सुनता
          और रास्ता दिखाता। यह जगह हर उस इंसान के लिए है
          जो अपने रिश्ते को आखिरी साँस तक बचाना चाहता है।
        </p>
      </div>

      {/* ENGLISH STORY */}
      <div className="mt-12 border-t border-white/30 pt-10">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-[#167447]/90 text-white shadow-lg">
            <HandHeart size={26} />
          </div>

          <h3 className="text-xl font-bold text-[#FFF4D9] drop-shadow-lg sm:text-2xl">
            Our Story
          </h3>
        </div>

        <p className="text-justify text-base font-medium leading-9 text-white drop-shadow-lg sm:text-lg sm:leading-10">
          When silence fills the walls of a home and
          misunderstandings grow between loved ones,
          everything looks fine to the outside world, yet
          a person breaks inside every moment. 'Tere Haath
          Mein Meri Kaynat' is not a business built in a
          corporate office. Its founder, Aarab, personally
          endured 8 years of deep emotional pain and
          loneliness. After his wife left, raising 3 young
          children alone without parental support for
          10 months, he realized how much a person needs
          someone who listens without judgment and shows
          the right path. This space is for everyone who
          wants to save their relationship till their
          last breath.
        </p>
      </div>

      {/* STORY MESSAGE */}
      <div className="mt-10 border-t border-white/30 pt-8 text-center">
        <Heart className="mx-auto text-[#F0CC78] drop-shadow-lg" size={32} />

        <p className="mt-3 text-lg font-bold text-[#FFF4D9] drop-shadow-lg">
          हर कहानी सुने जाने के योग्य है।
        </p>

        <p className="mt-2 text-sm font-medium text-white drop-shadow-md">
          Every story deserves to be heard.
        </p>
      </div>

    </div>
  </div>
</section>


{/* OUR VALUES */}
<section className="relative px-5 py-20 sm:py-24">
  <div className="mx-auto max-w-7xl">

    {/* SECTION HEADING */}
    <div className="mx-auto max-w-3xl p-7 text-center sm:p-9">
      <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#F0CC78] drop-shadow-lg">
        Our Values
      </span>

      <h2 className="mt-4 font-serif text-3xl font-bold text-white drop-shadow-2xl sm:text-4xl">
        विश्वास, सम्मान और समझ
      </h2>

      <p className="mt-3 text-lg font-medium text-white drop-shadow-lg">
        Trust, Respect & Understanding
      </p>

      <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#D6A52A]" />
    </div>

    {/* VALUE CARDS */}
    <div className="mt-12 grid gap-7 md:grid-cols-3">
      {values.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="group relative isolate overflow-hidden rounded-3xl border border-white/30 p-8 text-white shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#F0CC78]/70"
          >
            {/* BOX BACKGROUND EFFECT ONLY */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-black/15 backdrop-blur-[2px] transition duration-300 group-hover:bg-black/25" />

            {/* ICON */}
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#111B52] text-[#E9C66D] shadow-lg transition-transform duration-300 group-hover:scale-110">
              <Icon size={27} />
            </div>

            {/* TITLE */}
            <h3 className="relative mt-6 text-xl font-bold text-white drop-shadow-lg">
              {item.title}
            </h3>

            {/* SUBTITLE */}
            <p className="relative mt-2 font-semibold text-[#F0CC78] drop-shadow-md">
              {item.subtitle}
            </p>

            {/* HINDI DESCRIPTION */}
            <p className="relative mt-4 text-base font-medium leading-7 text-white drop-shadow-md">
              {item.description}
            </p>

            {/* ENGLISH DESCRIPTION */}
            <p className="relative mt-3 text-sm font-medium leading-7 text-white/90 drop-shadow-md">
              {item.english}
            </p>

            <div className="relative mt-6 h-[2px] w-12 rounded-full bg-[#D6A52A] transition-all duration-300 group-hover:w-24" />
          </div>
        );
      })}
    </div>

  </div>
</section>


      {/* JOIN NOW CTA */}
        <section className="px-5 py-20">
          <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/25 bg-gradient-to-br from-[#111B52]/85 via-[#172665]/85 to-[#167447]/85 px-7 py-16 text-center shadow-2xl backdrop-blur-xl sm:px-12">
            <Heart className="mx-auto text-[#E9C66D]" size={38} />

            <h2 className="mt-6 font-serif text-3xl font-bold text-white sm:text-4xl">
              एक नई शुरुआत की ओर बढ़ें
            </h2>

            <h3 className="mt-4 text-xl font-semibold text-[#E9C66D]">
              Take a Step Towards a New Beginning
            </h3>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/90">
              आपकी बात सुनने और समझने के लिए एक जगह।
              अपनी यात्रा की शुरुआत करें।
            </p>

            <p className="mx-auto mt-3 max-w-2xl leading-8 text-white/80">
              A space to be heard and understood. Begin your journey.
            </p>

            <Link
              to="/signup"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E9C66D] to-[#D6A52A] px-9 py-4 font-bold text-[#111B52] shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              अभी जुड़ें · Join Now
              <ArrowRight size={19} />
            </Link>

            <p className="mt-4 text-sm text-white/80">
              Start at ₹100
            </p>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}


import { useEffect, useRef, useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Mic,
  Headphones,
  LockKeyhole,
  Smartphone,
  ChevronDown,
  Play,
  Pause,
  Sparkles,
  ArrowRight,
  HelpCircle,
} from "lucide-react";

import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

const faqs = [
  {
    number: "01",
    icon: Smartphone,
    question: "क्या मेरे घरवालों या पार्टनर को पता चल सकता है कि मैं यह ऐप चला रहा हूँ?",
    englishQuestion:
      "Can my family or partner find out that I am using this app?",
    answer:
      "बिल्कुल नहीं। हमारे ऐप में खास 'Stealth Mode' (गुप्त रूप) है। बाहर से यह ऐप किसी सामान्य किताब पढ़ने, न्यूज़ या फोटो फ्रेम जैसा दिखता है। अंदर आपका गुप्त पासवर्ड डालने पर ही असली डैशबोर्ड खुलता है। हम WhatsApp या SMS पर कोई मैसेज नहीं भेजते—सारी जानकारी सिर्फ़ आपकी सुरक्षित ईमेल पर आती है।",
    englishAnswer:
      "Not at all. Our app features a special Stealth Mode—from the outside, it looks like a normal book-reading, news, or photo-frame app. Your real dashboard opens only with your secret password. We never send WhatsApp or SMS messages; all updates go strictly to your secure email.",
  },
  {
    number: "02",
    icon: Mic,
    question: "मुझे टाइप करना नहीं आता, तो मैं सवालों के जवाब कैसे दूँगा?",
    englishQuestion:
      "I don’t know how to type; how will I answer the questions?",
    answer:
      "आपको एक भी शब्द लिखने की ज़रूरत नहीं है। हर सवाल के नीचे माइक का बटन है—बोलते जाइए, वह अपने आप लिखा जाएगा और आपकी आवाज़ भी सेव रहेगी।",
    englishAnswer:
      "You don’t need to type a single word. Tap the mic button below every question and speak—your voice automatically converts to text and stays recorded.",
  },
  {
    number: "03",
    icon: Headphones,
    question: "क्या मेरी बातचीत कोई और भी सुनेगा?",
    englishQuestion:
      "Will anyone else listen to my conversation?",
    answer:
      "आपकी निजी ज़िंदगी की बातें 100% गुप्त हैं—उस कॉल में सिर्फ़ आप और मैं (आरब) होंगे। सामान्य जीवन की सीख वाले ग्रुप सेशन में ही मेरे शिष्य चुपचाप बैठकर सीखते हैं, और उसके लिए भी पहले आपकी लिखित सहमति (NOC) ली जाती है। कॉल की रिकॉर्डिंग चालू या बंद करने का बटन भी आपके हाथ में रहेगा।",
    englishAnswer:
      "Your personal life discussions are 100% private—only you and Aarab are on that call. Trainees only observe silently during general life-guidance group sessions, and only with your prior written consent (NOC). You also have full control to turn call recording ON or OFF.",
  },
  {
    number: "04",
    icon: LockKeyhole,
    question: "अगर मेरा फ़ोन खो जाए या ऐप डिलीट हो जाए तो?",
    englishQuestion:
      "What if I lose my phone or delete the app?",
    answer:
      "आपका डेटा लाइफटाइम लॉकर में सुरक्षित है। हमारी हेल्पलाइन पर संपर्क करके आपको अपना पूरा पुराना रिकॉर्ड वापस मिल जाएगा।",
    englishAnswer:
      "Your data is safe in your Lifetime Vault. Contact our helpline anytime to recover your complete old record.",
  },
];

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(0);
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

  const helplines = [
    "+91 8527860283",
    "+91 8527172787",
  ];

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen overflow-hidden bg-transparent text-white">

        {/* HERO */}
        <section className="relative px-5 pb-16 pt-20 sm:pb-20 sm:pt-28 lg:pt-32">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07130F]/45 via-transparent to-[#07130F]/60" />

          <div className="relative z-10 mx-auto max-w-5xl text-center">

            <span className="inline-flex items-center gap-2 rounded-full border border-[#E9C66D]/40 bg-[#07130F]/75 px-5 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#F0D47D] backdrop-blur-xl sm:text-sm">
              <Sparkles size={16} />
              FAQ & Contact Us
            </span>

            <h1 className="mt-8 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl">
              Your Questions,
              <span className="block text-[#F0D47D]">
                Our Answers
              </span>
            </h1>

            <h2 className="mt-5 text-xl font-semibold text-white sm:text-2xl">
              आपके सवाल, हमारे जवाब
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-white/85 sm:text-base lg:text-lg">
              आपकी निजता, आपकी सुविधा और आपकी सुरक्षा से जुड़े
              हर महत्वपूर्ण सवाल का जवाब यहाँ मिलेगा।
            </p>

            <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-white/65 sm:text-base">
              Find answers to common questions about privacy,
              communication, voice responses and your personal records.
            </p>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="relative px-5 py-16 sm:py-20">
          <div className="relative z-10 mx-auto max-w-5xl">

            <div className="mb-12 text-center">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#F0D47D]">
                Frequently Asked Questions
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl">
                अक्सर पूछे जाने वाले सवाल
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-white/70 sm:text-base">
                हमने आपकी सुविधा के लिए कुछ महत्वपूर्ण सवालों के जवाब
                यहाँ दिए हैं।
              </p>
            </div>

            <div className="space-y-5">
              {faqs.map((faq, index) => {
                const Icon = faq.icon;
                const isOpen = openFaq === index;

                return (
                  <article
                    key={faq.number}
                    className="relative isolate overflow-hidden rounded-3xl border border-[#E9C66D]/35 bg-[#07130F]/90 shadow-2xl backdrop-blur-xl transition hover:border-[#F0D47D]/60"
                  >
                    <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#183C2C]/45 via-transparent to-black/30" />

                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaq(isOpen ? -1 : index)
                      }
                      className="relative z-10 flex w-full items-center gap-4 p-5 text-left sm:p-7"
                      aria-expanded={isOpen}
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E9C66D]/35 bg-[#183C2C] text-[#F0D47D] sm:h-14 sm:w-14">
                        <Icon size={25} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-bold tracking-widest text-[#F0D47D]">
                          QUESTION {faq.number}
                        </span>

                        <h3 className="mt-2 text-base font-bold leading-7 text-white sm:text-lg">
                          {faq.question}
                        </h3>

                        <p className="mt-1 text-xs leading-6 text-white/55 sm:text-sm">
                          {faq.englishQuestion}
                        </p>
                      </div>

                      <ChevronDown
                        size={23}
                        className={`shrink-0 text-[#F0D47D] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="relative z-10 border-t border-[#E9C66D]/20 px-5 pb-7 pt-6 sm:px-7">
                        <div className="flex gap-3">
                          <MessageCircle
                            size={21}
                            className="mt-1 shrink-0 text-[#F0D47D]"
                          />

                          <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-[#F0D47D]">
                              जवाब
                            </p>

                            <p className="mt-3 text-sm leading-8 text-white/95 sm:text-base">
                              {faq.answer}
                            </p>
                          </div>
                        </div>

                        <div className="mt-6 border-t border-white/10 pt-5">
                          <p className="text-xs font-bold uppercase tracking-widest text-[#F0D47D]">
                            English Answer
                          </p>

                          <p className="mt-3 text-sm leading-7 text-white/65">
                            {faq.englishAnswer}
                          </p>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="relative px-5 py-16 sm:py-20">
          <div className="relative z-10 mx-auto max-w-6xl">

            <div className="mb-12 text-center">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#F0D47D]">
                Get in Touch
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl">
                संपर्क करें
              </h2>

              <p className="mt-4 text-sm leading-8 text-white/70 sm:text-base">
                किसी भी सहायता या डेटा रिकवरी के लिए हमसे संपर्क करें।
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {/* CONFIDENTIAL EMAIL */}
              <div className="rounded-3xl border border-[#E9C66D]/35 bg-[#07130F]/90 p-7 shadow-2xl backdrop-blur-xl">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E9C66D]/35 bg-[#183C2C] text-[#F0D47D]">
                  <Mail size={27} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-white">
                  Confidential Email
                </h3>

                <p className="mt-2 text-sm font-semibold text-[#F0D47D]">
                  गोपनीय ईमेल
                </p>

                <p className="mt-5 text-sm leading-7 text-white/65">
                  आपकी निजी जानकारी और सहायता के लिए गोपनीय ईमेल।
                </p>

                <p className="mt-4 rounded-xl border border-dashed border-[#E9C66D]/40 bg-white/5 px-4 py-3 text-sm text-[#F0D47D]">
                  Email address will be added here.
                </p>
              </div>

              {/* HELPLINE */}
              <div className="rounded-3xl border border-[#E9C66D]/35 bg-[#07130F]/90 p-7 shadow-2xl backdrop-blur-xl">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E9C66D]/35 bg-[#183C2C] text-[#F0D47D]">
                  <Phone size={27} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-white">
                  Support Helpline
                </h3>

                <p className="mt-2 text-sm font-semibold text-[#F0D47D]">
                  डेटा रिकवरी एवं सहायता हेल्पलाइन
                </p>

                <p className="mt-5 text-sm leading-7 text-white/65">
                  सहायता और पुराने रिकॉर्ड की रिकवरी के लिए संपर्क करें।
                </p>

                <div className="mt-4 space-y-3">
                  {helplines.map((number) => (
                    <a
                      key={number}
                      href={`tel:${number.replace(/\s/g, "")}`}
                      className="flex items-center gap-3 rounded-xl border border-[#E9C66D]/20 bg-white/5 px-4 py-3 text-sm font-semibold text-[#F0D47D] transition hover:bg-[#183C2C]"
                    >
                      <Phone size={17} />
                      {number}
                    </a>
                  ))}
                </div>
              </div>

              {/* LOCATION */}
              <div className="rounded-3xl border border-[#E9C66D]/35 bg-[#07130F]/90 p-7 shadow-2xl backdrop-blur-xl">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E9C66D]/35 bg-[#183C2C] text-[#F0D47D]">
                  <MapPin size={27} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-white">
                  Our Location
                </h3>

                <p className="mt-2 text-sm font-semibold text-[#F0D47D]">
                  हमारा पता
                </p>

                <p className="mt-5 text-sm leading-7 text-white/65">
                  हमारे संपर्क और सहायता का स्थान।
                </p>

                <div className="mt-4 rounded-xl border border-[#E9C66D]/20 bg-white/5 px-4 py-4">
                  <p className="font-semibold text-white">
                    नई दिल्ली, भारत
                  </p>
                  <p className="mt-1 text-sm text-[#F0D47D]">
                    New Delhi, India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRIVACY MESSAGE */}
        <section className="relative px-5 py-10 sm:py-16">
          <div className="relative z-10 mx-auto max-w-5xl rounded-[30px] border border-[#E9C66D]/35 bg-[#07130F]/90 px-6 py-12 text-center shadow-2xl backdrop-blur-xl sm:px-12 sm:py-16">

            <ShieldCheck className="mx-auto text-[#F0D47D]" size={42} />

            <h2 className="mt-6 font-serif text-3xl font-bold text-white sm:text-4xl">
              Your Trust Matters
            </h2>

            <p className="mt-4 text-lg font-semibold text-[#F0D47D]">
              आपका विश्वास हमारे लिए महत्वपूर्ण है।
            </p>

            <p className="mx-auto mt-5 max-w-3xl text-sm leading-8 text-white/70 sm:text-base">
              किसी भी प्रश्न, सहायता या डेटा रिकवरी के लिए हमारी
              हेल्पलाइन पर संपर्क करें।
            </p>

            <a
              href="tel:+918527860283"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#D6A52A] to-[#F0D47D] px-8 py-4 font-bold text-[#111B52] shadow-lg transition hover:-translate-y-1"
            >
              <Phone size={19} />
              Contact Support
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

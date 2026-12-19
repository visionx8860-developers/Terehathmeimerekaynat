
import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  FileText,
  CheckCircle2,
  PenLine,
  Eraser,
  ArrowRight,
  AlertCircle,
  Mic,
} from "lucide-react";

export default function Consent() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  const [generalConsent, setGeneralConsent] = useState(false);
  const [groupPermission, setGroupPermission] = useState("");
  const [signatureMode, setSignatureMode] = useState("type");
  const [fullName, setFullName] = useState("");
  const [hasSignature, setHasSignature] = useState(false);
  const [error, setError] = useState("");
  const [isDrawing, setIsDrawing] = useState(false);

  const startDrawing = (event) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d");

    const x = (event.clientX - rect.left) * (canvas.width / rect.width);
    const y = (event.clientY - rect.top) * (canvas.height / rect.height);

    canvas.setPointerCapture(event.pointerId);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#F0CC78";

    setIsDrawing(true);
  };

  const draw = (event) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d");

    const x = (event.clientX - rect.left) * (canvas.width / rect.width);
    const y = (event.clientY - rect.top) * (canvas.height / rect.height);

    ctx.lineTo(x, y);
    ctx.stroke();

    setHasSignature(true);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!generalConsent) {
      setError("कृपया सामान्य नियमों को पढ़कर अपनी सहमति दें।");
      return;
    }

    if (!groupPermission) {
      setError("कृपया ग्रुप सेशन की मौन उपस्थिति के लिए हाँ या नहीं चुनें।");
      return;
    }

    if (signatureMode === "type" && !fullName.trim()) {
      setError("कृपया अपना पूरा नाम दर्ज करें।");
      return;
    }

    if (signatureMode === "draw" && !hasSignature) {
      setError("कृपया स्क्रीन पर अपना डिजिटल साइन करें।");
      return;
    }

    const consentData = {
      generalConsent,
      groupPermission,
      signatureMode,
      typedName: signatureMode === "type" ? fullName.trim() : "",
      signatureImage:
        signatureMode === "draw"
          ? canvasRef.current?.toDataURL("image/png")
          : "",
      acceptedAt: new Date().toISOString(),
    };

    // Demo navigation only.
    // Production mein consentData ko secure backend API par save karein.
    navigate("/assessment", {
      state: { consent: consentData },
    });
  };

  return (
    <div className="min-h-screen px-4 py-8 text-white sm:px-6">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-8 text-center">
          <Link to="/home" className="inline-block">
            <img
              src="/logo.png"
              alt="Tere Haath Mein Meri Kaynat"
              className="mx-auto h-16 w-16 object-contain"
            />
          </Link>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E9C66D]/30 bg-[#183C2C]/70 px-4 py-2 text-xs font-semibold tracking-wider text-[#F0CC78]">
            <ShieldCheck size={16} />
            VOLUNTARY CONSENT FORM
          </div>

          <h1 className="mt-5 font-serif text-3xl font-bold text-white sm:text-4xl">
            स्वैच्छिक सहमति पत्र
          </h1>

          <p className="mt-2 text-sm text-[#F0CC78]">
            Voluntary Consent & No Objection Certificate (NOC)
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/60">
            कृपया नीचे दिए गए नियमों और सहमति की शर्तों को ध्यानपूर्वक पढ़ें।
            अपनी इच्छा से विकल्प चुनें और अंत में डिजिटल हस्ताक्षर करें।
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Agreement */}
          <section className="rounded-3xl border border-[#E9C66D]/30 bg-[#07130F]/90 p-5 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <FileText className="text-[#F0CC78]" size={25} />
              <div>
                <h2 className="text-lg font-bold text-white">
                  सहमति पत्र एवं सामान्य नियम
                </h2>
                <p className="text-xs text-white/50">
                  Please read the following carefully.
                </p>
              </div>
            </div>

            <div className="max-h-[430px] space-y-6 overflow-y-auto rounded-2xl border border-white/10 bg-black/20 p-5 pr-4 text-sm leading-7 text-white/75">

              <div>
                <h3 className="font-bold text-[#F0CC78]">
                  1. स्वैच्छिक भागीदारी
                </h3>
                <p className="mt-2">
                  मैं अपनी इच्छा से Tere Haath Mein Meri Kaynat की
                  relationship guidance और personal counselling प्रक्रिया
                  में भाग लेने के लिए आगे बढ़ रहा/रही हूँ। मुझे अपनी बात
                  साझा करने और उपलब्ध विकल्पों को समझने का अवसर दिया गया है।
                </p>
              </div>

              <div>
                <h3 className="font-bold text-[#F0CC78]">
                  2. व्यक्तिगत सवाल और जवाब
                </h3>
                <p className="mt-2">
                  मैं समझता/समझती हूँ कि assessment में मेरे जीवन, परिवार
                  और रिश्तों से जुड़े व्यक्तिगत सवाल पूछे जा सकते हैं।
                  मैं अपनी सुविधा और इच्छा के अनुसार जवाब दूँगा/दूँगी।
                </p>
              </div>

              <div>
                <h3 className="font-bold text-[#F0CC78]">
                  3. व्यक्तिगत बातचीत और मार्गदर्शन
                </h3>
                <p className="mt-2">
                  Assessment जमा होने के बाद मेरे जवाबों की समीक्षा की
                  जाएगी। इसके बाद निर्धारित प्रक्रिया के अनुसार निजी
                  Audio/Video sessions और practical guidance दी जा सकती है।
                </p>
              </div>

              <div>
                <h3 className="font-bold text-[#F0CC78]">
                  4. गोपनीयता और व्यक्तिगत जानकारी
                </h3>
                <p className="mt-2">
                  मेरी व्यक्तिगत जानकारी, जवाब और बातचीत को केवल
                  निर्धारित सेवा और अधिकृत कार्यों के लिए इस्तेमाल किया
                  जाना चाहिए। जानकारी तक पहुँच, रिकॉर्डिंग, संग्रह और
                  साझा करने की शर्तें वेबसाइट की Privacy Policy के अनुसार
                  होंगी।
                </p>
              </div>

              <div>
                <h3 className="font-bold text-[#F0CC78]">
                  5. ग्रुप सेशन में मौन उपस्थिति
                </h3>
                <p className="mt-2">
                  कुछ सामान्य life-guidance group sessions में शिष्यों
                  की मौन उपस्थिति का विकल्प हो सकता है। ऐसी उपस्थिति
                  के लिए मेरी अलग और स्पष्ट अनुमति आवश्यक होगी।
                  मैं इसके लिए मना करने के लिए स्वतंत्र हूँ। मेरा निर्णय
                  मेरी निजी counselling sessions में भाग लेने की सहमति
                  से अलग रहेगा।
                </p>
              </div>

              <div>
                <h3 className="font-bold text-[#F0CC78]">
                  6. डिजिटल हस्ताक्षर
                </h3>
                <p className="mt-2">
                  मैं समझता/समझती हूँ कि इस फॉर्म में अपना नाम टाइप
                  करना या स्क्रीन पर डिजिटल हस्ताक्षर करना मेरी
                  इलेक्ट्रॉनिक सहमति दर्ज करने के उद्देश्य से है।
                  इसकी पहचान और कानूनी वैधता लागू कानून और
                  कार्यान्वित verification प्रक्रिया पर निर्भर करेगी।
                </p>
              </div>

              <div>
                <h3 className="font-bold text-[#F0CC78]">
                  7. सहमति की प्रति
                </h3>
                <p className="mt-2">
                  सहमति जमा होने के बाद, सिस्टम द्वारा इसकी PDF कॉपी
                  मेरे verified email पर भेजने और मेरे Private Digital
                  Vault में सुरक्षित रखने की व्यवस्था की जाएगी।
                </p>
              </div>

              <div>
                <h3 className="font-bold text-[#F0CC78]">
                  8. सहमति का निर्णय
                </h3>
                <p className="mt-2">
                  मैं समझता/समझती हूँ कि सामान्य नियमों की सहमति और
                  ग्रुप सेशन में मौन उपस्थिति की अनुमति दो अलग-अलग
                  निर्णय हैं। मैं ग्रुप उपस्थिति के लिए हाँ या नहीं
                  चुन सकता/सकती हूँ।
                </p>
              </div>

              <p className="border-t border-white/10 pt-4 text-xs text-white/45">
                यह वेबसाइट पर प्रदर्शित सहमति-पत्र का प्रारूप है।
                अंतिम प्रकाशन से पहले कंपनी की वास्तविक नीतियों,
                सेवा की शर्तों और लागू कानून के अनुसार इसकी समीक्षा
                कराना आवश्यक है।
              </p>
            </div>
          </section>

          {/* General Consent */}
          <section className="rounded-2xl border border-[#E9C66D]/30 bg-[#07130F]/90 p-5 backdrop-blur-xl sm:p-6">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={generalConsent}
                onChange={(e) => setGeneralConsent(e.target.checked)}
                className="mt-1 h-5 w-5 shrink-0 accent-[#D6A52A]"
              />

              <span>
                <span className="block text-sm font-bold text-white">
                  मैं सामान्य नियमों और शर्तों से सहमत हूँ।
                </span>
                <span className="mt-1 block text-xs leading-6 text-white/55">
                  I have read and understood the consent form and voluntarily
                  agree to the general terms described above.
                </span>
              </span>
            </label>
          </section>

          {/* Group Session Permission */}
          <section className="rounded-2xl border border-[#E9C66D]/30 bg-[#07130F]/90 p-5 backdrop-blur-xl sm:p-6">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 shrink-0 text-[#F0CC78]" size={23} />

              <div>
                <h3 className="font-bold text-white">
                  ग्रुप सेशन में शिष्यों की मौन उपस्थिति
                </h3>
                <p className="mt-2 text-xs leading-6 text-white/55">
                  क्या आप सामान्य life-guidance group sessions में
                  शिष्यों को केवल मौन पर्यवेक्षक के रूप में उपस्थित
                  रहने की अनुमति देते हैं?
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <label
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border p-4 text-sm font-bold transition ${
                  groupPermission === "yes"
                    ? "border-[#F0CC78] bg-[#183C2C] text-[#F0CC78]"
                    : "border-white/15 bg-white/[0.03] text-white/70"
                }`}
              >
                <input
                  type="radio"
                  name="groupPermission"
                  value="yes"
                  checked={groupPermission === "yes"}
                  onChange={() => setGroupPermission("yes")}
                  className="accent-[#D6A52A]"
                />
                हाँ / Yes
              </label>

              <label
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border p-4 text-sm font-bold transition ${
                  groupPermission === "no"
                    ? "border-[#F0CC78] bg-[#183C2C] text-[#F0CC78]"
                    : "border-white/15 bg-white/[0.03] text-white/70"
                }`}
              >
                <input
                  type="radio"
                  name="groupPermission"
                  value="no"
                  checked={groupPermission === "no"}
                  onChange={() => setGroupPermission("no")}
                  className="accent-[#D6A52A]"
                />
                नहीं / No
              </label>
            </div>

            <p className="mt-3 text-xs leading-5 text-[#F0CC78]/75">
              आपका No चुनना भी पूरी तरह स्वीकार्य है। यह अनुमति
              अलग और वैकल्पिक है।
            </p>
          </section>

          {/* Digital Signature */}
          <section className="rounded-2xl border border-[#E9C66D]/30 bg-[#07130F]/90 p-5 backdrop-blur-xl sm:p-7">
            <div className="mb-5 flex items-center gap-3">
              <PenLine className="text-[#F0CC78]" size={25} />
              <div>
                <h2 className="font-bold text-white">
                  Digital Signature
                </h2>
                <p className="text-xs text-white/50">
                  Sign on screen or type your full name.
                </p>
              </div>
            </div>

            <div className="mb-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSignatureMode("type")}
                className={`rounded-xl border p-3 text-sm font-semibold transition ${
                  signatureMode === "type"
                    ? "border-[#F0CC78] bg-[#183C2C] text-[#F0CC78]"
                    : "border-white/15 text-white/60"
                }`}
              >
                Type Full Name
              </button>

              <button
                type="button"
                onClick={() => setSignatureMode("draw")}
                className={`rounded-xl border p-3 text-sm font-semibold transition ${
                  signatureMode === "draw"
                    ? "border-[#F0CC78] bg-[#183C2C] text-[#F0CC78]"
                    : "border-white/15 text-white/60"
                }`}
              >
                Draw Signature
              </button>
            </div>

            {signatureMode === "type" ? (
              <div>
                <label className="mb-2 block text-sm font-semibold text-white">
                  अपना पूरा नाम लिखें / Enter Full Name
                </label>

                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full legal name"
                  autoComplete="name"
                  className="w-full rounded-xl border border-[#E9C66D]/30 bg-black/20 px-4 py-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#F0CC78]"
                />
              </div>
            ) : (
              <div>
                <p className="mb-2 text-sm font-semibold text-white">
                  नीचे अपनी उंगली या माउस से हस्ताक्षर करें
                </p>

                <canvas
                  ref={canvasRef}
                  width={700}
                  height={180}
                  onPointerDown={startDrawing}
                  onPointerMove={draw}
                  onPointerUp={stopDrawing}
                  onPointerCancel={stopDrawing}
                  onPointerLeave={stopDrawing}
                  className="w-full touch-none rounded-xl border border-[#E9C66D]/40 bg-[#10231A] cursor-crosshair"
                  style={{ height: "180px" }}
                />

                <button
                  type="button"
                  onClick={clearSignature}
                  className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#F0CC78]"
                >
                  <Eraser size={15} />
                  Clear Signature
                </button>
              </div>
            )}

            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs leading-6 text-white/55">
                By submitting this form, you confirm that the choices and
                signature provided above represent your voluntary decision.
              </p>
            </div>
          </section>

          {/* PDF / Vault Notice */}
          <section className="rounded-2xl border border-[#E9C66D]/25 bg-[#183C2C]/75 p-5">
            <div className="flex items-start gap-3">
              <FileText className="mt-1 shrink-0 text-[#F0CC78]" size={22} />
              <div>
                <h3 className="text-sm font-bold text-white">
                  Your Consent Copy
                </h3>
                <p className="mt-2 text-xs leading-6 text-white/65">
                  After successful submission and server-side processing,
                  a PDF copy is intended to be sent to your verified email
                  and saved in your private digital vault.
                </p>
              </div>
            </div>
          </section>

          {/* Error */}
          {error && (
            <div className="flex items-start gap-3 rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
              <AlertCircle size={19} className="mt-0.5 shrink-0" />
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#F0CC78] to-[#D6A52A] px-6 py-4 text-base font-extrabold text-[#07130F] shadow-xl transition hover:scale-[1.01] hover:brightness-110"
          >
            <CheckCircle2 size={21} />
            मैं सहमत हूँ (I Agree & Submit)
            <ArrowRight size={20} />
          </button>

          <p className="pb-5 text-center text-xs leading-6 text-white/40">
            कृपया Submit करने से पहले सभी विकल्पों को ध्यान से जाँच लें।
          </p>
        </form>
      </div>
    </div>
  );
}
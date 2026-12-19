import { Link } from "react-router-dom";
import { CheckCircle2, Clock3, ShieldCheck } from "lucide-react";

export default function AssessmentSubmitted() {
  return (
    <div className="min-h-screen bg-[#F8F3E8] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl rounded-3xl bg-white p-8 text-center shadow-xl sm:p-10">

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
          <CheckCircle2 size={48} className="text-green-600" />
        </div>

        <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#D6A52A]">
          Tere Haath Mein Meri Kaynat
        </p>

        <h1 className="mb-3 text-3xl font-bold text-[#111B52]">
          Assessment Submitted!
        </h1>

        <h2 className="mb-5 text-xl font-semibold text-[#25233A]">
          आपका Assessment सफलतापूर्वक Submit हो गया है।
        </h2>

        <p className="mb-8 leading-7 text-gray-600">
          Thank you for sharing your answers. Your responses will be reviewed
          before the next step of your journey.
        </p>

        <div className="mb-4 flex items-start gap-4 rounded-2xl bg-[#F8F3E8] p-5 text-left">
          <Clock3 className="mt-1 shrink-0 text-[#D6A52A]" size={25} />
          <div>
            <h3 className="font-bold text-[#111B52]">
              Review Process
            </h3>
            <p className="mt-1 text-sm leading-6 text-gray-600">
              Your assessment is intended to go through a review process.
              The expected review period is up to 3 days.
            </p>
          </div>
        </div>

        <div className="mb-8 flex items-start gap-4 rounded-2xl bg-blue-50 p-5 text-left">
          <ShieldCheck className="mt-1 shrink-0 text-[#111B52]" size={25} />
          <div>
            <h3 className="font-bold text-[#111B52]">
              Privacy & Confidentiality
            </h3>
            <p className="mt-1 text-sm leading-6 text-gray-600">
              Your responses should be handled according to the platform's
              privacy policy and consent terms.
            </p>
          </div>
        </div>

        <Link
          to="/dashboard"
          className="block w-full rounded-xl bg-[#111B52] px-6 py-4 font-bold text-white transition hover:bg-[#1b2a70]"
        >
          Go to Dashboard
        </Link>

        <p className="mt-5 text-xs text-gray-400">
          Thank you for trusting us.
        </p>
      </div>
    </div>
  );
}
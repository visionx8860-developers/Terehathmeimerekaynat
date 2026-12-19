
import { ArrowRight } from "lucide-react";

export default function PrimaryButton({
  children,
  type = "submit",
  loading = false,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={loading || props.disabled}
      {...props}
      className={`w-full min-h-12 rounded-xl bg-[#49352C] text-white font-medium flex items-center justify-center gap-2 hover:bg-[#795548] active:scale-[0.99] transition disabled:opacity-60 disabled:cursor-not-allowed ${props.className || ""}`}
    >
      {loading ? "Please wait..." : children}
      {!loading && <ArrowRight size={18} />}
    </button>
  );
}

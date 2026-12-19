
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function AuthInput({
  label,
  icon: Icon,
  error,
  type = "text",
  ...props
}) {
  const [visible, setVisible] = useState(false);

  const inputType =
    type === "password"
      ? visible ? "text" : "password"
      : type;

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-[#49352C] mb-2">
        {label}
      </label>

      <div className={`flex items-center gap-3 h-12 sm:h-13 px-4 rounded-xl border bg-white transition ${
        error
          ? "border-red-400"
          : "border-[#E9DFD4] focus-within:border-[#795548]"
      }`}>
        {Icon && (
          <Icon size={19} className="text-[#9A8172] shrink-0" />
        )}

        <input
          {...props}
          type={inputType}
          aria-invalid={Boolean(error)}
          className="w-full min-w-0 outline-none bg-transparent text-sm text-[#49352C] placeholder:text-[#B7AAA0]"
        />

        {type === "password" && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            className="text-[#9A8172] shrink-0"
            aria-label={visible ? "Hide password" : "Show password"}
          >
            {visible ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        )}
      </div>

      {error && (
        <p className="text-xs text-red-500 mt-1.5">{error}</p>
      )}
    </div>
  );
}


import { useEffect, useRef, useState } from "react";

export default function NatureBackground() {
  const audioRef = useRef(null);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.35;
    }
  }, []);

  const toggleSound = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (soundOn) {
      audio.pause();
      setSoundOn(false);
    } else {
      try {
        await audio.play();
        setSoundOn(true);
      } catch (error) {
        console.error("Audio playback failed:", error);
      }
    }
  };

  return (
    <>
      {/* Nature Background Video */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source
            src="/videos/nature-background.mp4"
            type="video/mp4"
          />
        </video>

        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Background Music */}
      <audio
        ref={audioRef}
        src="/audio/flute-birds.mp3"
        loop
        preload="auto"
      />

      {/* Microphone Sound Button */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={soundOn ? "Turn sound off" : "Turn sound on"}
        title={soundOn ? "Sound Off" : "Sound On"}
        className={`
  fixed
  top-[76px] right-4
  md:top-[85px] md:right-5
  z-30
  flex h-11 w-11
  items-center justify-center
  rounded-full
  border border-[#E9C66D]/70
  bg-[#07130F]/90
  text-[#F0CC78]
  shadow-lg
  backdrop-blur-xl
  transition-all duration-300
  hover:scale-110
  hover:bg-[#183C2C]
  active:scale-95
  ${soundOn ? "ring-2 ring-[#F0CC78]/30" : ""}
`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="9" y="2" width="6" height="12" rx="3" />
          <path d="M5 10v2a7 7 0 0 0 14 0v-2" />
          <path d="M12 19v3" />
          <path d="M8 22h8" />
          {soundOn && (
            <>
              <path d="M19 5l2-2" />
              <path d="M21 9h2" />
            </>
          )}
        </svg>
      </button>
    </>
  );
}

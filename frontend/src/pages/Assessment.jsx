
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Volume2,
  Mic,
  MicOff,
  Save,
  CheckCircle2,
  LockKeyhole,
  Menu,
  X,
  ClipboardList,
  Headphones,
  Send,
  AlertCircle,
  SkipForward,
} from "lucide-react";

import assessmentQuestions from "../data/AssessmentQuestions";

const TOTAL_QUESTIONS = assessmentQuestions.length;
const STORAGE_KEY = "tmhmk_assessment_draft";

export default function Assessment() {
  const [answers, setAnswers] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  });

  const [current, setCurrent] = useState(1);
  const [listOpen, setListOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [status, setStatus] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();
  const recognitionRef = useRef(null);
  const speechUtteranceRef = useRef(null);
  const speechTimerRef = useRef(null);

  const questions = assessmentQuestions.map((question, index) => ({
    ...question,
    id: index + 1,
  }));

  const currentQuestion = questions[current - 1];
  const currentAnswer = answers[current] || "";

  const answeredCount = Object.values(answers).filter(
    (answer) => typeof answer === "string" && answer.trim().length > 0
  ).length;

  const progress = Math.round((answeredCount / TOTAL_QUESTIONS) * 100);

  const currentRoundQuestions = questions.filter(
    (question) => question.round === currentQuestion?.round
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    } catch {
      setStatus("Unable to save draft in this browser.");
    }
  }, [answers]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop?.();

      if (speechTimerRef.current) {
        clearTimeout(speechTimerRef.current);
      }

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }

      speechUtteranceRef.current = null;
    };
  }, []);

  const updateAnswer = (value) => {
    setAnswers((previous) => ({
      ...previous,
      [current]: value,
    }));

    setStatus("आपका जवाब इस browser में automatically save हो रहा है।");
  };

  // Speak Hindi or English question - prevent repeated playback
  const speakQuestion = (language) => {
    if (!("speechSynthesis" in window)) {
      setStatus("Audio playback is not supported in this browser.");
      return;
    }

    const synth = window.speechSynthesis;

    // Clear previous pending playback
    if (speechTimerRef.current) {
      clearTimeout(speechTimerRef.current);
      speechTimerRef.current = null;
    }

    // Stop previous speech completely
    synth.cancel();
    speechUtteranceRef.current = null;

    const questionText =
      language === "hi"
        ? currentQuestion.hindi
        : currentQuestion.english;

    const speech = new SpeechSynthesisUtterance(questionText);

    speech.lang = language === "hi" ? "hi-IN" : "en-IN";
    speech.rate = 0.9;
    speech.pitch = 1;
    speech.volume = 1;

    speechUtteranceRef.current = speech;

    speech.onend = () => {
      if (speechUtteranceRef.current === speech) {
        speechUtteranceRef.current = null;
      }
    };

    speech.onerror = () => {
      if (speechUtteranceRef.current === speech) {
        speechUtteranceRef.current = null;
      }
    };

    // Small delay helps Chrome finish cancelling previous speech
    speechTimerRef.current = setTimeout(() => {
      if (speechUtteranceRef.current === speech) {
        synth.speak(speech);
      }

      speechTimerRef.current = null;
    }, 100);
  };


// Voice to text - prevent duplicate transcript
const startVoiceInput = () => {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    setStatus(
      "Voice input supported nahi hai. Chrome browser use karein ya answer type karein."
    );
    return;
  }

  // Stop any previous recognition session
  if (recognitionRef.current) {
    recognitionRef.current.onresult = null;
    recognitionRef.current.onend = null;
    recognitionRef.current.onerror = null;
    recognitionRef.current.stop();
    recognitionRef.current = null;
  }

  const questionNumber = current;
  const baseAnswer = answers[questionNumber] || "";

  const recognition = new SpeechRecognition();

  recognition.lang = "hi-IN";
  recognition.continuous = true;
  recognition.interimResults = true;

  recognition.onstart = () => {
    setListening(true);
    setStatus("Listening... अपना जवाब बोलना शुरू करें।");
  };

  recognition.onresult = (event) => {
    // Rebuild transcript from current results only once
    let transcript = "";

    for (let i = 0; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript + " ";
    }

    transcript = transcript.trim();

    if (transcript) {
      const combinedAnswer = [baseAnswer.trim(), transcript]
        .filter(Boolean)
        .join(" ");

      setAnswers((previous) => ({
        ...previous,
        [questionNumber]: combinedAnswer,
      }));
    }
  };

  recognition.onerror = (event) => {
    setListening(false);

    if (event.error === "not-allowed") {
      setStatus("Microphone permission allow karein.");
    } else {
      setStatus("Voice input stopped. You can continue typing.");
    }
  };

  recognition.onend = () => {
    setListening(false);

    if (recognitionRef.current === recognition) {
      recognitionRef.current = null;
    }
  };

  recognitionRef.current = recognition;
  recognition.start();
};


  const stopVoiceInput = () => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setListening(false);
    setStatus("Voice input stopped.");
  };

  const goToQuestion = (number) => {
    if (listening) {
      stopVoiceInput();
    }

    if (speechTimerRef.current) {
      clearTimeout(speechTimerRef.current);
      speechTimerRef.current = null;
    }

    window.speechSynthesis?.cancel?.();
    speechUtteranceRef.current = null;

    setCurrent(number);
    setListOpen(false);
    setStatus("");
  };

  const skipQuestion = () => {
    goToQuestion(Math.min(TOTAL_QUESTIONS, current + 1));
  };

  const handleSubmit = () => {
    if (listening) {
      stopVoiceInput();
    }

    const unanswered = TOTAL_QUESTIONS - answeredCount;

    const confirmed = window.confirm(
      `You have answered ${answeredCount} out of ${TOTAL_QUESTIONS} questions. ${unanswered} questions are unanswered. Do you want to submit your assessment?`
    );

    if (confirmed) {
      setSubmitted(true);

      localStorage.setItem("tmhmk_assessment_submitted", "true");

      setStatus(
        "Assessment marked as submitted in this frontend demo."
      );
      navigate("/assessment-submitted");
    }
  };

  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F3E8] p-5">
        <div className="w-full max-w-lg rounded-3xl border border-[#E9D9B5] bg-white p-8 text-center shadow-lg">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#167447]/10 text-[#167447]">
            <CheckCircle2 size={36} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-[#111B52]">
            Assessment Submitted
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#666372]">
            आपने {answeredCount} / {TOTAL_QUESTIONS} सवालों के जवाब दिए हैं।
            आपका assessment इस frontend demo में submit mark हुआ है।
            वास्तविक submission और 3-day review के लिए backend integration
            आवश्यक है।
          </p>

          <Link
            to="/dashboard"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#111B52] px-6 py-3 font-bold text-white"
          >
            Back to Dashboard <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="p-10 text-center">
        Assessment questions could not be loaded.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F3E8] text-[#25233A]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#E9D9B5] bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
          <Link to="/dashboard" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Tere Haath Mein Meri Kaynat"
              className="h-11 w-11 object-contain"
            />

            <div>
              <p className="font-serif text-sm font-bold text-[#111B52]">
                TERE HAATH MEIN
              </p>

              <p className="font-serif text-sm font-bold text-[#D6A52A]">
                MERI KAYNAT
              </p>
            </div>
          </Link>

          <Link
            to="/dashboard"
            className="hidden items-center gap-2 text-sm font-semibold text-[#111B52] hover:text-[#B18420] sm:flex"
          >
            <ArrowLeft size={17} /> Dashboard
          </Link>

          <button
            type="button"
            onClick={() => setListOpen(!listOpen)}
            className="rounded-lg p-2 text-[#111B52] lg:hidden"
            aria-label="Toggle question list"
          >
            {listOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-9">
        {/* Heading */}
        <div className="mb-7">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B18420]">
            <ClipboardList size={16} />
            Personal Assessment Portal
          </div>

          <h1 className="mt-3 font-serif text-2xl font-bold text-[#111B52] md:text-3xl">
            Your Personal Assessment
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#666372]">
            सभी सवालों को ध्यान से पढ़ें। आप हिंदी या English में सवाल सुन
            सकते हैं और अपना जवाब लिख या बोल सकते हैं।
          </p>
        </div>

        {/* Progress */}
        <section className="mb-7 rounded-2xl border border-[#E9D9B5] bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-[#111B52]">
                Assessment Progress
              </p>

              <p className="mt-1 text-xs text-[#666372]">
                {answeredCount} of {TOTAL_QUESTIONS} questions answered
              </p>
            </div>

            <span className="text-2xl font-bold text-[#111B52]">
              {progress}%
            </span>
          </div>

          <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#E9D9B5]">
            <div
              className="h-full rounded-full bg-[#167447] transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </section>

        <div className="grid items-start gap-6 lg:grid-cols-[270px_1fr]">
          {/* Question Navigator */}
          <aside className={`${listOpen ? "block" : "hidden"} lg:block`}>
            <div className="rounded-2xl border border-[#E9D9B5] bg-white p-5 shadow-sm">
              <h2 className="font-bold text-[#111B52]">
                All Questions
              </h2>

              <p className="mt-1 text-xs text-[#666372]">
                Select any question to continue.
              </p>

              <div className="mt-5 space-y-5">
                {Array.from(new Set(questions.map((q) => q.round))).map(
                  (roundNumber) => {
                    const roundQuestions = questions.filter(
                      (q) => q.round === roundNumber
                    );

                    return (
                      <div key={roundNumber}>
                        <p className="mb-2 text-xs font-bold text-[#B18420]">
                          Round {roundNumber}
                        </p>

                        <div className="grid grid-cols-5 gap-2">
                          {roundQuestions.map((question) => {
                            const isAnswered = Boolean(
                              answers[question.id]?.trim()
                            );

                            const isActive = current === question.id;

                            return (
                              <button
                                key={question.id}
                                type="button"
                                onClick={() => goToQuestion(question.id)}
                                aria-label={`Question ${question.id}`}
                                className={`flex aspect-square items-center justify-center rounded-lg text-xs font-bold transition ${isActive
                                  ? "bg-[#111B52] text-white ring-2 ring-[#D6A52A]"
                                  : isAnswered
                                    ? "bg-[#167447]/15 text-[#167447]"
                                    : "bg-[#F8F3E8] text-[#666372] hover:bg-[#E9D9B5]"
                                  }`}
                              >
                                {question.id}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  }
                )}
              </div>

              <div className="mt-5 space-y-2 border-t border-[#E9D9B5] pt-4 text-xs">
                <p className="flex items-center gap-2 text-[#666372]">
                  <span className="h-3 w-3 rounded bg-[#111B52]" />
                  Current question
                </p>

                <p className="flex items-center gap-2 text-[#666372]">
                  <span className="h-3 w-3 rounded bg-[#167447]/30" />
                  Answered
                </p>

                <p className="flex items-center gap-2 text-[#666372]">
                  <span className="h-3 w-3 rounded bg-[#F8F3E8]" />
                  Not answered
                </p>
              </div>
            </div>
          </aside>

          {/* Question Panel */}
          <section className="min-w-0 rounded-2xl border border-[#E9D9B5] bg-white p-5 shadow-sm md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-[#F8F3E8] px-4 py-2 text-xs font-bold text-[#B18420]">
                QUESTION {current} / {TOTAL_QUESTIONS}
              </span>

              <span className="flex items-center gap-2 text-xs font-semibold text-[#167447]">
                <Save size={15} /> Auto-save enabled
              </span>
            </div>

            {/* Round Name */}
            <div className="mt-7 rounded-xl bg-[#111B52] p-4 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-[#D6A52A]">
                Round {currentQuestion.round}
              </p>

              <h2 className="mt-1 text-lg font-bold">
                {currentQuestion.roundTitle}
              </h2>

              <p className="mt-1 text-sm text-white/70">
                {currentQuestion.roundEnglishTitle}
              </p>
            </div>

            {/* Hindi Question */}
            <div className="mt-8">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#167447]">
                    हिंदी में सवाल
                  </p>

                  <h2 className="text-xl font-bold leading-9 text-[#111B52] md:text-2xl">
                    {currentQuestion.hindi}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => speakQuestion("hi")}
                  title="Listen in Hindi"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#111B52] text-white hover:bg-[#263777]"
                >
                  <Volume2 size={20} />
                </button>
              </div>
            </div>

            {/* English Question */}
            <div className="mt-6 rounded-xl border border-[#E9D9B5] bg-[#F8F3E8]/60 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#B18420]">
                    English Translation
                  </p>

                  <p className="text-base leading-8 text-[#4F4D5A]">
                    {currentQuestion.english}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => speakQuestion("en")}
                  title="Listen in English"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D6A52A] text-[#111B52] hover:bg-[#E9D9B5]"
                >
                  <Volume2 size={20} />
                </button>
              </div>
            </div>

            {/* Answer Input */}
            <div className="mt-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="font-bold text-[#111B52]">
                  आपका जवाब / Your Answer
                </label>

                <span className="text-xs text-[#666372]">
                  Unlimited text
                </span>
              </div>

              <textarea
                value={currentAnswer}
                onChange={(event) => updateAnswer(event.target.value)}
                placeholder="अपना जवाब यहाँ लिखें... / Write your answer here..."
                rows={9}
                className="mt-3 w-full resize-y rounded-xl border border-[#E9D9B5] bg-white p-4 text-sm leading-8 text-[#25233A] outline-none transition placeholder:text-[#B2A995] focus:border-[#D6A52A] focus:ring-2 focus:ring-[#D6A52A]/20"
              />

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#666372]">
                  {currentAnswer.length} characters
                </p>

                <button
                  type="button"
                  onClick={listening ? stopVoiceInput : startVoiceInput}
                  className={`flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold ${listening
                    ? "bg-red-600 text-white"
                    : "bg-[#167447] text-white hover:bg-[#105D38]"
                    }`}
                >
                  {listening ? <MicOff size={18} /> : <Mic size={18} />}

                  {listening
                    ? "Stop Voice Input"
                    : "Unlimited Voice-to-Text"}
                </button>
              </div>

              <p className="mt-3 text-xs leading-6 text-[#777482]">
                Microphone permission allow karein. Voice recognition आपके
                browser और उसकी language support पर निर्भर करता है। यह
                feature text में बदलता है, original audio recording नहीं
                बनाता।
              </p>
            </div>

            {/* Status */}
            {status && (
              <div className="mt-5 flex items-start gap-2 rounded-xl bg-[#F8F3E8] p-4 text-xs leading-6 text-[#51452F]">
                <AlertCircle
                  size={17}
                  className="mt-0.5 shrink-0 text-[#B18420]"
                />
                {status}
              </div>
            )}

            {/* Navigation */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9D9B5] pt-6">
              <button
                type="button"
                onClick={() => goToQuestion(Math.max(1, current - 1))}
                disabled={current === 1}
                className="flex items-center gap-2 rounded-xl border border-[#E9D9B5] px-5 py-3 text-sm font-bold text-[#111B52] hover:bg-[#F8F3E8] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft size={17} /> Previous
              </button>

              {current < TOTAL_QUESTIONS ? (
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={skipQuestion}
                    className="flex items-center gap-2 rounded-xl border border-[#E9D9B5] px-5 py-3 text-sm font-bold text-[#666372] hover:bg-[#F8F3E8]"
                  >
                    Skip <SkipForward size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => goToQuestion(current + 1)}
                    className="flex items-center gap-2 rounded-xl bg-[#111B52] px-6 py-3 text-sm font-bold text-white hover:bg-[#263777]"
                  >
                    Next Question <ArrowRight size={17} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="flex items-center gap-2 rounded-xl bg-[#167447] px-6 py-3 text-sm font-bold text-white hover:bg-[#105D38]"
                >
                  Submit Assessment <Send size={17} />
                </button>
              )}
            </div>
          </section>
        </div>

        {/* Save Information */}
        <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[#D6A52A]/40 bg-[#E9D9B5]/30 p-5">
          <LockKeyhole
            className="mt-0.5 shrink-0 text-[#B18420]"
            size={21}
          />

          <div>
            <h3 className="text-sm font-bold text-[#111B52]">
              Your Assessment Progress
            </h3>

            <p className="mt-1 text-xs leading-6 text-[#666372]">
              अभी draft answers आपके browser के local storage में save
              होते हैं। यह encrypted lifetime vault नहीं है। वास्तविक
              clients के sensitive answers collect करने से पहले secure
              backend storage, access control और deletion process लागू
              करना जरूरी है।
            </p>
          </div>
        </div>
      </main>

      <footer className="mt-10 bg-[#111B52] px-5 py-6 text-center text-xs text-white/70">
        © {new Date().getFullYear()} Tere Haath Mein Meri Kaynat. All Rights Reserved.
      </footer>
    </div>
  );
}

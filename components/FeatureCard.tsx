"use client";

import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";

export type FeatureVariant =
  | "prototype"
  | "custom"
  | "cleanup"
  | "handoff"
  | "enhancement";

export type FeatureCardProps = {
  title: string;
  headline: string;
  description: string;
  highlights: string[];
  buttonText: string;
  variant: FeatureVariant;
  size?: "sm" | "md" | "lg";
  className?: string;
  layout?: "vertical" | "horizontal";
  colSpan?: number;
  openVoiceModal?: () => void;
};

export type FeatureItem = FeatureCardProps;

const variantStyles = {
  prototype: {
    backgroundClass: "bg-gradient-to-br from-green-900 via-green-400 to-white",
    headlineClass: "font-black text-green-300",
    highlightClass: "bg-green-900/80 border-green-400",
    buttonClass: "bg-green-400 hover:bg-green-600 text-gray-900",
  },
  custom: {
    backgroundClass:
      "bg-gradient-to-br from-indigo-900 via-indigo-400 to-white",
    headlineClass: "font-black text-indigo-300",
    highlightClass: "bg-indigo-900/80 border-indigo-400",
    buttonClass: "bg-indigo-400 hover:bg-indigo-600 text-gray-900",
  },
  cleanup: {
    backgroundClass: "bg-gradient-to-br from-black via-red-900 to-gray-900",
    headlineClass: "font-black text-red-400",
    highlightClass: "bg-red-900/80 border-red-400",
    buttonClass: "bg-red-500 hover:bg-red-700 text-white",
  },
  handoff: {
    backgroundClass:
      "bg-gradient-to-br from-blue-900 via-yellow-100 to-yellow-300",
    headlineClass: "font-black text-yellow-400",
    highlightClass: "bg-yellow-900/80 border-yellow-400",
    buttonClass: "bg-yellow-400 hover:bg-yellow-600 text-gray-900",
  },
  enhancement: {
    backgroundClass: "bg-gradient-to-br from-emerald-900 via-teal-400 to-white",
    headlineClass: "font-black text-teal-300",
    highlightClass: "bg-emerald-900/80 border-teal-400",
    buttonClass: "bg-teal-400 hover:bg-teal-600 text-gray-900",
  },
};

function getFeatureCardClasses(size: "sm" | "md" | "lg") {
  return {
    card:
      size === "sm"
        ? "max-w-md px-4 py-6 rounded-xl h-full"
        : size === "lg"
        ? "max-w-5xl px-20 py-32 rounded-[3rem] h-full"
        : "max-w-3xl px-6 md:px-12 py-16 md:py-24 rounded-3xl h-full",
    title: size === "sm" ? "text-xs" : size === "lg" ? "text-xl" : "text-base",
    headline:
      size === "sm" ? "text-2xl" : size === "lg" ? "text-6xl" : "text-5xl",
    description:
      size === "sm"
        ? "text-base px-4 py-4"
        : size === "lg"
        ? "text-2xl px-16 py-12"
        : "text-2xl px-8 py-8",
    highlights:
      size === "sm"
        ? "text-sm px-4 py-2"
        : size === "lg"
        ? "text-2xl px-16 py-12"
        : "text-xl px-8 py-6",
    button:
      size === "sm"
        ? "text-sm py-2 px-6"
        : size === "lg"
        ? "text-3xl py-8 px-24"
        : "text-2xl py-6 px-16",
    gap:
      size === "sm"
        ? "gap-4 mt-6"
        : size === "lg"
        ? "gap-8 mt-12"
        : "gap-6 mt-8",
  };
}

export default function FeatureCard({
  title,
  headline,
  description,
  highlights,
  buttonText,
  variant,
  size = "md",
  className,
  layout = "vertical",
  colSpan,
  openVoiceModal,
}: FeatureCardProps & { openVoiceModal?: () => void }) {
  const { backgroundClass, headlineClass, highlightClass, buttonClass } =
    variantStyles[variant];
  const classes = getFeatureCardClasses(size);

  // Voice Note state and logic
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const [transcript, setTranscript] = useState<string>("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [availability, setAvailability] = useState("");
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    setAudioURL(null);
    setRecording(true);
    audioChunksRef.current = [];
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mediaRecorder = new MediaRecorder(stream);
    mediaRecorderRef.current = mediaRecorder;
    mediaRecorder.ondataavailable = (e) => {
      audioChunksRef.current.push(e.data);
    };
    mediaRecorder.onstop = () => {
      const audioBlob = new Blob(audioChunksRef.current, {
        type: "audio/webm",
      });
      setAudioURL(URL.createObjectURL(audioBlob));
    };
    mediaRecorder.start();
  };

  const stopRecording = () => {
    setRecording(false);
    mediaRecorderRef.current?.stop();
    mediaRecorderRef.current?.stream
      .getTracks()
      .forEach((track) => track.stop());
  };

  const resetRecording = () => {
    setAudioURL(null);
    setRecording(false);
    audioChunksRef.current = [];
  };

  const sendVoiceNote = async () => {
    if (!audioURL) return;
    const response = await fetch(audioURL);
    const blob = await response.blob();
    // TODO: Implement upload logic to backend/API
    alert("Voice note sent! (Upload logic not yet implemented)");
    setShowVoiceModal(false);
    resetRecording();
  };

  return (
    <section
      className={`relative w-full overflow-hidden ${
        size === "sm"
          ? "min-h-[300px]"
          : size === "lg"
          ? "min-h-[600px]"
          : "min-h-[400px]"
      } flex items-center justify-center px-4 py-8 ${backgroundClass} ${className}`}
      style={{
        boxShadow: "0 12px 48px 0 rgba(31,38,135,0.37)",
      }}
    >
      <div className="relative z-10 w-full flex justify-center transition-all duration-500">
        <div
          className={`${
            classes.card
          } w-full mx-auto bg-black/30 shadow-2xl backdrop-blur-lg border border-white/10 ${
            className ?? ""
          }${typeof colSpan === "number" ? ` col-span-${colSpan}` : ""}`}
        >
          <div
            className={`mb-2 font-bold uppercase tracking-wide ${classes.title} text-gray-300`}
          >
            {title}
          </div>
          <h2
            className={`mb-6 tracking-tight leading-tight drop-shadow-lg ${headlineClass} ${classes.headline}`}
          >
            {headline}
          </h2>
          <div
            className={`mb-8 font-serif leading-relaxed text-white drop-shadow-lg bg-black/40 rounded-xl backdrop-blur-md ${classes.description}`}
          >
            {description}
          </div>
          {layout !== "horizontal" && (
            <div className={`flex flex-col ${classes.gap}`}>
              {highlights.map((hl, i) => (
                <div
                  key={i}
                  className={`rounded-xl border-l-8 font-bold text-white shadow-2xl transition-all duration-300 hover:scale-105 ${highlightClass} ${classes.highlights}`}
                >
                  {hl}
                </div>
              ))}
            </div>
          )}
          <div className="flex justify-center mt-4">
            <Button
              className={`font-bold rounded-full shadow-2xl transition-all duration-500 hover:scale-110 hover:brightness-125 active:scale-95 ${buttonClass} ${classes.button}`}
              style={{
                letterSpacing: "0.07em",
                boxShadow: "0 0 40px 10px rgba(255,255,255,0.15)",
              }}
              onClick={
                openVoiceModal ? openVoiceModal : () => setShowVoiceModal(true)
              }
            >
              {buttonText}
            </Button>
            {showVoiceModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-indigo-200 via-green-100 to-white bg-opacity-80">
                <div className="bg-white rounded-2xl p-10 shadow-2xl w-full max-w-md border-4 border-indigo-200 voice-modal relative">
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-tr from-green-400 via-indigo-300 to-white opacity-60 blur-lg animate-pulse"></div>
                  <h3 className="text-2xl font-extrabold mb-6 text-indigo-700 drop-shadow-lg tracking-wide text-center">
                    Send a Voice Note
                  </h3>
                  <div className="flex flex-col items-center space-y-4">
                    {!recording && !audioURL && (
                      <Button
                        onClick={startRecording}
                        className="mb-4 bg-gradient-to-r from-green-400 via-indigo-400 to-purple-400 text-white shadow-lg hover:scale-105"
                      >
                        <span className="mr-2">🎤</span> Start Recording
                      </Button>
                    )}
                    {recording && (
                      <Button
                        onClick={stopRecording}
                        className="mb-4 bg-red-500 hover:bg-red-700 text-white shadow-lg animate-pulse"
                      >
                        <span className="mr-2">⏹️</span> Stop Recording
                      </Button>
                    )}
                    {audioURL && (
                      <>
                        <audio
                          controls
                          src={audioURL}
                          className="mb-4 rounded-lg border border-gray-300 shadow"
                        />
                        <Button
                          onClick={sendVoiceNote}
                          className="mb-2 bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 text-white shadow-lg hover:scale-105"
                        >
                          <span className="mr-2">📤</span> Send Voice Note
                        </Button>
                        <Button
                          onClick={resetRecording}
                          variant="outline"
                          className="mb-2 border-indigo-400"
                        >
                          <span className="mr-2">🔄</span> Record Again
                        </Button>
                      </>
                    )}
                    {/* Transcription Display */}
                    {transcript && (
                      <div className="w-full p-4 bg-gray-100 rounded-lg border border-gray-300 shadow-inner text-gray-800">
                        <h4 className="font-semibold mb-2">Transcription</h4>
                        <p className="text-base">{transcript}</p>
                      </div>
                    )}
                    <Button
                      onClick={() => setShowVoiceModal(false)}
                      variant="ghost"
                      className="mt-4 text-gray-700 hover:bg-gray-200"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

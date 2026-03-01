"use client";

import FeatureLayout from "@/components/FeatureLayout";

import type { FeatureItem } from "@/components/FeatureCard";
const pricing: FeatureItem[] = [
  {
    title: "Prototype Sprint — $20,000 per feature",
    headline: "Your MVP, Delivered in One Week",
    description:
      "Stop waiting. In one week, your MVP is delivered—precise, robust, and ready to launch. No more delays, no more uncertainty. I turn your vision into reality with speed and expertise others can't match.",
    highlights: [
      "Functional MVP delivered fast",
      "Clear documentation included",
      "Fixed price, no surprises",
    ],
    buttonText: "Start My Sprint",
    variant: "prototype",
    size: "sm",
    colSpan: 6,
  },
  {
    title: "Custom Build — $750/hr",
    headline: "Build Without Limits",
    description:
      "Your ambition demands more. I engineer custom solutions others won't dare attempt—scalable, seamless, and future-proof. When failure isn't an option, build with the best.",
    highlights: [
      "Tailored features & integrations",
      "Scalable architecture",
      "Pay as you go",
    ],
    buttonText: "Build With Us",
    variant: "custom",
    size: "sm",
    colSpan: 6,
  },
  {
    title: "Cleanup — $1,500/hr",
    headline: "Is Your Project on Life Support?",
    description:
      "Frustrated by broken code, missed deadlines, or unreliable teams? I specialize in high-stakes rescues—restoring order, stability, and pride. When others fail, I deliver.",
    highlights: [
      "Rescue broken codebases",
      "Refactor failed projects",
      "Restore stability",
    ],
    buttonText: "SOS: Revive My Project",
    variant: "cleanup",
    size: "sm",
    colSpan: 6,
  },
  {
    title: "Post-Handoff Support — $1,500/hr",
    headline: "Your Journey After Launch",
    description:
      "After launch, the real adventure begins. I’m there for the midnight fires, the onboarding of new talent, and the moments when growth demands more. Your journey is ongoing—and I’m the partner who helps you write the next chapter.",
    highlights: [
      "Ongoing help after launch",
      "Team enablement & onboarding",
      "Priority troubleshooting",
    ],
    buttonText: "Get Help Now",
    variant: "handoff",
    size: "sm",
    colSpan: 6,
  },
  {
    title: "Transformation Partner — $5,000/day",
    headline: "I Am the Change",
    description:
      "I drive transformation at every level—removing smoke and mirrors, structuring for success, and enabling clarity. From adopting AI and measuring product impact to improving communication and delivering results, I am the catalyst for change. You don’t need a team; you need a partner who engineers solutions across your entire business.",
    highlights: [
      "Direct leadership & transformation",
      "Clarity and transparency",
      "AI adoption & integration",
      "Product impact measurement",
      "Communication improvement",
      "Solo-driven results",
    ],
    buttonText: "Partner With Me",
    variant: "enhancement",
    size: "lg",
    colSpan: 12,
  },
];

import React, { useState } from "react";

function VoiceNoteModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const mediaRecorderRef = React.useRef<MediaRecorder | null>(null);
  const audioChunksRef = React.useRef<Blob[]>([]);

  const startRecording = async () => {
    setAudioURL(null);
    audioChunksRef.current = [];
    // Start speech recognition
    // Removed transcription feature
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
      // Removed transcription feature
    };
    mediaRecorder.start();
    setRecording(true);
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
    // TODO: Implement upload logic to backend/API
    alert("Voice note sent! (Upload logic not yet implemented)");
    onClose();
    resetRecording();
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-xl p-8 shadow-2xl w-full max-w-md flex flex-col items-center justify-center">
        <h3 className="text-2xl font-bold mb-4 text-center text-gray-900">
          Leave a Voice Note
        </h3>
        <p className="mb-6 text-gray-700 text-center">
          Sometimes words on a screen just don’t cut it. <br />
          Share your energy, your story, your vision—let your voice carry the
          details that matter. <br />I want to hear your tone, your enthusiasm,
          and what makes your project unique.
        </p>
        <div className="w-full flex flex-col items-center space-y-4">
          {!recording && !audioURL && (
            <button
              onClick={startRecording}
              className="mb-2 w-full px-4 py-2 bg-gray-900 text-white rounded"
            >
              <span className="mr-2">🎤</span> Start Recording
            </button>
          )}
          {recording && (
            <button
              onClick={stopRecording}
              className="mb-2 w-full px-4 py-2 bg-red-600 text-white rounded font-bold flex items-center justify-center animate-pulse"
              style={{
                animation: "pulseRed 1s infinite",
              }}
            >
              <span className="mr-2">⏹️</span> Stop Recording
              <style>
                {`
                  @keyframes pulseRed {
                    0% { box-shadow: 0 0 0 0 rgba(220,38,38,0.7); }
                    70% { box-shadow: 0 0 20px 10px rgba(220,38,38,0.4); }
                    100% { box-shadow: 0 0 0 0 rgba(220,38,38,0.7); }
                  }
                `}
              </style>
            </button>
          )}
          {audioURL && (
            <div className="w-full flex flex-col items-center space-y-4 mt-4">
              <div className="w-full bg-gray-50 border rounded-lg p-4 shadow-lg">
                <h4 className="text-lg font-bold mb-2 text-gray-900 text-center">
                  Your Recording
                </h4>
                <audio controls src={audioURL} className="w-full mb-2" />
              </div>
              <button
                onClick={sendVoiceNote}
                className="w-full px-4 py-3 bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 text-white rounded-lg text-lg font-bold shadow-lg transition hover:scale-105"
              >
                <span className="mr-2">📤</span> Send Voice Note
              </button>
              <button
                onClick={resetRecording}
                className="w-full px-4 py-2 border border-gray-400 rounded-lg text-gray-700 font-semibold transition hover:bg-gray-100"
              >
                <span className="mr-2">🔄</span> Record Again
              </button>
            </div>
          )}
          <button
            onClick={onClose}
            className="mt-2 w-full px-4 py-2 bg-gray-200 text-gray-900 rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PricingClient() {
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);

  // Pass openVoiceModal callback to FeatureLayout
  return (
    <main className="flex flex-col items-center min-h-screen bg-gradient-to-br from-[#232526] via-[#0f2027] to-[#2c5364]">
      <VoiceNoteModal
        open={voiceModalOpen}
        onClose={() => setVoiceModalOpen(false)}
      />
      <div className="w-full h-full mb-0">
        <FeatureLayout
          sections={pricing}
          layout="horizontal"
          gap="0"
          openVoiceModal={() => setVoiceModalOpen(true)}
        />
      </div>
    </main>
  );
}

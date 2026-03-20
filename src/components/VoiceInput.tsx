"use client";
import { useState, useEffect, useRef } from 'react';
import { Mic, Loader2 } from 'lucide-react';

export default function VoiceInput({ onResult }: { onResult: (text: string) => void }) {
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = 'zh-CN'; // 支持中文

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          onResult(transcript);
          setIsListening(false);
        };

        recognitionRef.current.onerror = (event: any) => {
          console.error("Speech recognition error", event.error);
          setIsListening(false);
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      }
    }
  }, [onResult]);

  const toggleListen = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
          setIsListening(true);
        } catch (e) {
          console.error("Failed to start speech recognition", e);
        }
      } else {
        alert("抱歉，您的浏览器不支持语音识别功能 (请使用 Chrome 或 Edge)。");
      }
    }
  };

  return (
    <button
      onClick={toggleListen}
      type="button"
      title="点击进行麦克风语音输入"
      className={`p-3 rounded-xl flex items-center justify-center transition-all ${
        isListening 
          ? 'bg-rose-600 hover:bg-rose-500 animate-pulse shadow-[0_0_15px_-3px_rgba(225,29,72,0.5)]' 
          : 'bg-slate-800 hover:bg-slate-700 border border-slate-600'
      }`}
    >
      {isListening ? <Loader2 className="w-5 h-5 text-white animate-spin" /> : <Mic className="w-5 h-5 text-slate-300 hover:text-white" />}
    </button>
  );
}

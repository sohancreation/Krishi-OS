import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import { useLanguage } from './LanguageContext';

export interface TranscriptItem {
  id: string;
  role: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: Date;
  isFinal: boolean;
}

export type CallStatus = 'idle' | 'loading' | 'connecting' | 'connected' | 'ended' | 'error';

interface VapiVoiceContextType {
  callStatus: CallStatus;
  isCallActive: boolean;
  isSpeaking: boolean;
  isListening: boolean;
  isMuted: boolean;
  volumeLevel: number;
  userVolumeLevel: number;
  duration: number;
  transcripts: TranscriptItem[];
  isModalOpen: boolean;
  isMinimized: boolean;
  isConfigOpen: boolean;
  publicKey: string;
  assistantId: string;
  errorMessage: string | null;
  startCall: (customAssistantId?: string) => Promise<void>;
  endCall: () => void;
  toggleMute: () => void;
  say: (text: string) => void;
  openModal: () => void;
  closeModal: () => void;
  toggleModal: () => void;
  setIsMinimized: (val: boolean) => void;
  setIsConfigOpen: (val: boolean) => void;
  saveConfig: (pubKey: string, asstId?: string) => void;
  clearTranscripts: () => void;
}

const VapiVoiceContext = createContext<VapiVoiceContextType | undefined>(undefined);

/**
 * Round 1 Static UI Mockup provider for the KrishiOS Bangla Voice Call interface.
 * No live WebRTC or external AI APIs are called prior to the Dec 11 Round 3 build window.
 */
export const VapiVoiceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { language } = useLanguage();
  const bn = language === 'bn';

  const [publicKey, setPublicKey] = useState<string>('round1-ui-prototype');
  const [assistantId, setAssistantId] = useState<string>('bangla-krishi-advisor-preview');
  const [callStatus, setCallStatus] = useState<CallStatus>('idle');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volumeLevel, setVolumeLevel] = useState(0);
  const [userVolumeLevel, setUserVolumeLevel] = useState(0);
  const [duration, setDuration] = useState(0);
  const [transcripts, setTranscripts] = useState<TranscriptItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (callStatus !== 'connected') {
      setVolumeLevel(0);
      setUserVolumeLevel(0);
      return;
    }
    const timer = setInterval(() => {
      setDuration((prev) => prev + 1);
      setVolumeLevel(isSpeaking ? 0.65 : 0.08);
      setUserVolumeLevel(isListening && !isMuted ? 0.35 : 0.05);
    }, 1000);
    return () => clearInterval(timer);
  }, [callStatus, isSpeaking, isListening, isMuted]);

  const startCall = useCallback(async () => {
    setErrorMessage(null);
    setDuration(0);
    setCallStatus('connecting');
    setIsModalOpen(true);
    setIsMinimized(false);

    setTimeout(() => {
      setCallStatus('connected');
      setIsSpeaking(true);
      setIsListening(false);
      setTranscripts([
        {
          id: 'mock-sys-1',
          role: 'system',
          text: bn
            ? '📌 Round 1 প্রোটোটাইপ ভয়েস প্রিভিউ (লাইভ WebRTC কল ১১ ডিসেম্বর Round 3-এ সক্রিয় হবে)'
            : '📌 Round 1 UI Voice Preview (Live WebRTC voice unlocks Dec 11 in Round 3)',
          timestamp: new Date(),
          isFinal: true,
        },
        {
          id: 'mock-ast-1',
          role: 'assistant',
          text: bn
            ? 'আসসালামু আলাইকুম! আমি কৃষিOS এআই কৃষি উপদেষ্টা। আপনার বগুড়ার বোরো ধান, আলু ও পুকুর #২ নিয়ে কী জানতে চান?'
            : 'Hello! I am your KrishiOS Voice Advisor. How can I help with your Boro rice, potato, or fish ponds today?',
          timestamp: new Date(),
          isFinal: true,
        },
      ]);
      setTimeout(() => {
        setIsSpeaking(false);
        setIsListening(true);
      }, 2400);
    }, 600);
  }, [bn]);

  const endCall = useCallback(() => {
    setCallStatus('ended');
    setIsSpeaking(false);
    setIsListening(false);
    setTimeout(() => setCallStatus('idle'), 900);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const say = useCallback(
    (text: string) => {
      setTranscripts((prev) => [
        ...prev,
        { id: `user-${Date.now()}`, role: 'user', text, timestamp: new Date(), isFinal: true },
        {
          id: `ast-${Date.now() + 1}`,
          role: 'assistant',
          text: bn
            ? 'প্রোটোটাইপ পরামর্শ: আগামী ৪৮ ঘণ্টা আর্দ্রতা ৭৮% থাকায় সেচ স্থগিত রাখুন এবং আলু পাতায় ছত্রাক নজরদারি করুন।'
            : 'Prototype Preview: Humidity is 78% ahead of rain—pause irrigation for 48h and monitor potato leaves.',
          timestamp: new Date(),
          isFinal: true,
        },
      ]);
    },
    [bn]
  );

  const saveConfig = useCallback(
    (pubKey: string, asstId?: string) => {
      setPublicKey(pubKey || 'round1-ui-prototype');
      setAssistantId(asstId || 'bangla-krishi-advisor-preview');
      toast.success(bn ? 'ভয়েস প্রোটোটাইপ সেটিংস সংরক্ষিত' : 'Voice prototype preferences updated');
    },
    [bn]
  );

  const clearTranscripts = useCallback(() => setTranscripts([]), []);
  const openModal = useCallback(() => {
    setIsModalOpen(true);
    setIsMinimized(false);
  }, []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);
  const toggleModal = useCallback(() => setIsModalOpen((v) => !v), []);

  const isCallActive = callStatus === 'connecting' || callStatus === 'connected' || callStatus === 'loading';

  return (
    <VapiVoiceContext.Provider
      value={{
        callStatus,
        isCallActive,
        isSpeaking,
        isListening,
        isMuted,
        volumeLevel,
        userVolumeLevel,
        duration,
        transcripts,
        isModalOpen,
        isMinimized,
        isConfigOpen,
        publicKey,
        assistantId,
        errorMessage,
        startCall,
        endCall,
        toggleMute,
        say,
        openModal,
        closeModal,
        toggleModal,
        setIsMinimized,
        setIsConfigOpen,
        saveConfig,
        clearTranscripts,
      }}
    >
      {children}
    </VapiVoiceContext.Provider>
  );
};

export const useVapiVoice = () => {
  const ctx = useContext(VapiVoiceContext);
  if (!ctx) throw new Error('useVapiVoice must be used within VapiVoiceProvider');
  return ctx;
};

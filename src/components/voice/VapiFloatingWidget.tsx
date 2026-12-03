import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useVapiVoice } from '@/contexts/VapiVoiceContext';
import { Phone, PhoneCall, PhoneOff, Mic, MicOff, Maximize2, Sparkles, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

export function VapiFloatingWidget() {
  const { language } = useLanguage();
  const {
    callStatus,
    isCallActive,
    isSpeaking,
    isListening,
    isMuted,
    volumeLevel,
    duration,
    isModalOpen,
    isMinimized,
    openModal,
    setIsMinimized,
    startCall,
    endCall,
    toggleMute,
    setIsConfigOpen,
    publicKey,
  } = useVapiVoice();

  const bn = language === 'bn';

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  // If the full modal is currently visible, don't overlap with floating pill
  if (isModalOpen && !isMinimized) {
    return null;
  }

  // Active call minimized floating pill
  if (isCallActive) {
    return (
      <div className="fixed bottom-6 right-6 z-50 animate-bounce-subtle">
        <div className="flex items-center gap-2 p-2 rounded-2xl bg-card/95 border-2 border-emerald-500/50 shadow-2xl backdrop-blur-xl text-foreground">
          {/* Clickable area to expand modal */}
          <button
            onClick={() => {
              setIsMinimized(false);
              openModal();
            }}
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-muted/70 transition-colors text-left"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-md">
              <PhoneCall className="w-4 h-4 animate-pulse" />
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-xs font-bold leading-none flex items-center gap-1.5">
                {isSpeaking ? (bn ? 'কৃষি এআই কথা বলছে' : 'AI Speaking...') : (bn ? 'কৃষি ভয়েস কল' : 'Krishi Voice Call')}
              </span>
              <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-medium">
                {formatDuration(duration)}
              </span>
            </div>

            {/* Mini sound wave */}
            <div className="flex items-center gap-0.5 h-4 ml-1">
              {[0.4, 0.8, 0.5, 0.9, 0.3].map((h, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-1 rounded-full transition-all duration-100",
                    isSpeaking ? "bg-emerald-500" : "bg-primary"
                  )}
                  style={{
                    height: `${Math.round(h * (isSpeaking ? Math.max(0.3, volumeLevel * 2) : 0.3) * 16)}px`,
                  }}
                />
              ))}
            </div>

            <Maximize2 className="w-3.5 h-3.5 text-muted-foreground ml-1" />
          </button>

          {/* Direct Mute / Hangup actions */}
          <div className="flex items-center gap-1 border-l border-border pl-2 pr-1">
            <button
              onClick={toggleMute}
              className={cn(
                "p-2 rounded-xl transition-colors",
                isMuted
                  ? "bg-amber-500/10 text-amber-600 hover:bg-amber-500/20"
                  : "bg-muted text-foreground hover:bg-muted/80"
              )}
              title={isMuted ? (bn ? 'মাইক চালু করুন' : 'Unmute') : (bn ? 'মাইক বন্ধ করুন' : 'Mute')}
            >
              {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            <button
              onClick={endCall}
              className="p-2 rounded-xl bg-red-600 hover:bg-red-700 text-white transition-colors shadow-sm"
              title={bn ? 'কল শেষ করুন' : 'End Call'}
            >
              <PhoneOff className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Idle floating call button
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center group">
      {/* Quick settings gear on hover */}
      <button
        onClick={() => setIsConfigOpen(true)}
        className="opacity-0 group-hover:opacity-100 transition-all duration-200 mr-2 p-2.5 rounded-full bg-card/90 border border-border shadow-lg text-muted-foreground hover:text-foreground backdrop-blur-md"
        title={bn ? 'Vapi ভয়েস সেটিংস' : 'Vapi Voice Settings'}
      >
        <Settings className="w-4 h-4" />
      </button>

      {/* Main Trigger Button */}
      <button
        onClick={() => {
          if (!publicKey.trim()) {
            setIsConfigOpen(true);
          } else {
            startCall();
          }
        }}
        className={cn(
          "relative flex items-center gap-2.5 px-4 py-3.5 rounded-full",
          "bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 text-white shadow-xl shadow-emerald-600/30",
          "hover:shadow-glow-accent hover:scale-105 active:scale-95 transition-all duration-300",
          "border border-white/20"
        )}
        title={bn ? 'কৃষি এআই ভয়েস কল শুরু করুন' : 'Start Krishi AI Voice Call'}
      >
        {/* Glow Ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500/30 blur-sm group-hover:bg-emerald-500/50 transition-all" />

        <div className="relative flex items-center justify-center w-7 h-7 rounded-full bg-white/20">
          <Phone className="w-4 h-4 text-white" />
          <Sparkles className="w-2.5 h-2.5 text-amber-300 absolute -top-1 -right-1" />
        </div>

        <span className="relative text-sm font-bold tracking-wide hidden sm:inline-block">
          {bn ? 'এআই ভয়েস কল' : 'AI Voice Call'}
        </span>
      </button>
    </div>
  );
}

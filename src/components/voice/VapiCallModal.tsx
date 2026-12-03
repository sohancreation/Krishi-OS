import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useVapiVoice } from '@/contexts/VapiVoiceContext';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { 
  PhoneOff, Mic, MicOff, Settings, Minimize2, Sparkles, Volume2, 
  Copy, Check, Clock, Radio, MessageSquare, ChevronDown, ChevronUp, Bot, User 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export function VapiCallModal() {
  const { language } = useLanguage();
  const {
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
    closeModal,
    setIsMinimized,
    endCall,
    toggleMute,
    say,
    setIsConfigOpen,
    clearTranscripts,
    publicKey,
  } = useVapiVoice();

  const bn = language === 'bn';
  const transcriptEndRef = useRef<HTMLDivElement>(null);
  const [showTranscript, setShowTranscript] = useState(true);
  const [copied, setCopied] = useState(false);

  // Auto scroll transcript
  useEffect(() => {
    if (showTranscript) {
      transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [transcripts, showTranscript]);

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  const handleCopyTranscript = () => {
    if (transcripts.length === 0) return;
    const text = transcripts
      .map(t => `${t.role === 'user' ? (bn ? 'কৃষক' : 'Farmer') : (bn ? 'কৃষি সহায়ক' : 'Krishi AI')}: ${t.text}`)
      .join('\n\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success(bn ? 'ট্রান্সক্রিপ্ট কপি করা হয়েছে' : 'Transcript copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const quickPrompts = [
    { textBn: 'ফসলে পোকার আক্রমণ ঠেকাব কীভাবে?', textEn: 'How to prevent pest attacks on crops?' },
    { textBn: 'আজ কি জমিতে সেচ দেওয়া উচিত?', textEn: 'Should I irrigate my fields today?' },
    { textBn: 'টমেটো ফসলের পাতা কুকড়ে যাওয়া রোগ', textEn: 'Leaf curl disease in tomato plants' },
    { textBn: 'বর্তমান সার ও বীজ প্রয়োগের নিয়ম', textEn: 'Recommended fertilizer and seeding doses' },
  ];

  // Animated visualizer waveform heights
  const bars = [0.3, 0.6, 0.9, 0.5, 0.8, 1.0, 0.7, 0.4, 0.8, 0.6, 0.3];
  const activeVolume = isSpeaking ? volumeLevel : (isListening && !isMuted ? userVolumeLevel : 0.05);

  return (
    <Dialog open={isModalOpen} onOpenChange={(open) => !open && closeModal()}>
      <DialogContent 
        className="max-w-2xl w-[95vw] p-0 overflow-hidden bg-gradient-to-b from-card via-card/95 to-background/98 border border-emerald-500/20 shadow-2xl rounded-3xl backdrop-blur-2xl"
      >
        <DialogTitle className="sr-only">KrishiOS Voice Call</DialogTitle>
        <DialogDescription className="sr-only">Real-time voice advisory dialogue with KrishiOS AI</DialogDescription>
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/60 bg-muted/30">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-md shadow-emerald-500/20">
              <Sparkles className="w-5 h-5 animate-spin-slow" />
              {isCallActive && (
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                </span>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-foreground">
                  {bn ? 'কৃষিওএস এআই ভয়েস কল' : 'KrishiOS AI Voice Call'}
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-primary/10 text-primary border border-primary/20">
                  Vapi WebRTC
                </span>
              </div>
              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Radio className={cn("w-3 h-3", isCallActive ? "text-emerald-500 animate-pulse" : "text-muted-foreground")} />
                {callStatus === 'connecting' && (bn ? 'সংযোগ স্থাপন হচ্ছে...' : 'Connecting to assistant...')}
                {callStatus === 'connected' && isSpeaking && (bn ? 'কৃষি সহায়ক কথা বলছে...' : 'Assistant is speaking...')}
                {callStatus === 'connected' && !isSpeaking && isListening && !isMuted && (bn ? 'আপনার কথা শুনছি...' : 'Listening to you...')}
                {callStatus === 'connected' && isMuted && (bn ? 'মাইক্রোফোন মিউট করা' : 'Microphone muted')}
                {callStatus === 'ended' && (bn ? 'কল সমাপ্ত হয়েছে' : 'Call ended')}
                {callStatus === 'idle' && (bn ? 'কলের জন্য প্রস্তুত' : 'Ready to call')}
                {callStatus === 'error' && (bn ? 'সংযোগ ত্রুটি' : 'Connection error')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Duration Badge */}
            {isCallActive && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/80 border border-border text-xs font-mono font-medium text-foreground">
                <Clock className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                <span>{formatDuration(duration)}</span>
              </div>
            )}

            {/* Settings button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsConfigOpen(true)}
              className="w-9 h-9 rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground"
              title={bn ? 'ভয়েস সেটিংস' : 'Voice Settings'}
            >
              <Settings className="w-4 h-4" />
            </Button>

            {/* Minimize button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                setIsMinimized(true);
                closeModal();
              }}
              className="w-9 h-9 rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground"
              title={bn ? 'ছোট করুন' : 'Minimize Call'}
            >
              <Minimize2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Main Voice Body */}
        <div className="p-6 flex flex-col items-center">
          {/* Visualizer Circle Area */}
          <div className="relative flex items-center justify-center my-4 py-6 w-full">
            {/* Outer animated aura rings */}
            <div
              className={cn(
                "absolute rounded-full transition-all duration-300 pointer-events-none",
                isSpeaking
                  ? "bg-emerald-500/10 border border-emerald-500/30 animate-ping opacity-60"
                  : isListening && !isMuted
                  ? "bg-primary/10 border border-primary/20 animate-pulse"
                  : "bg-transparent"
              )}
              style={{
                width: `${160 + activeVolume * 120}px`,
                height: `${160 + activeVolume * 120}px`,
              }}
            />
            <div
              className={cn(
                "absolute rounded-full transition-all duration-200 pointer-events-none",
                isSpeaking
                  ? "bg-gradient-to-tr from-emerald-500/20 to-teal-400/20 border border-emerald-400/40"
                  : isListening && !isMuted
                  ? "bg-primary/15 border border-primary/30"
                  : "bg-muted/40 border border-border"
              )}
              style={{
                width: `${130 + activeVolume * 70}px`,
                height: `${130 + activeVolume * 70}px`,
              }}
            />

            {/* Central Avatar Orb */}
            <div
              className={cn(
                "relative z-10 w-28 h-28 rounded-full flex flex-col items-center justify-center shadow-xl transition-all duration-300",
                isSpeaking
                  ? "bg-gradient-to-br from-emerald-500 to-green-700 text-white shadow-emerald-500/30 scale-105"
                  : isListening && !isMuted
                  ? "bg-gradient-to-br from-primary to-emerald-600 text-white shadow-primary/25"
                  : isCallActive
                  ? "bg-muted text-muted-foreground border-2 border-border"
                  : "bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg"
              )}
            >
              <span className="text-4xl select-none mb-1">🌾</span>
              <span className="text-[11px] font-semibold tracking-wide uppercase opacity-90">
                {isSpeaking ? (bn ? 'বলছি' : 'Speaking') : isListening ? (bn ? 'শুনছি' : 'Listening') : 'Krishi AI'}
              </span>
            </div>
          </div>

          {/* Equalizer Waveform Bars */}
          <div className="flex items-center justify-center gap-1.5 h-10 mb-4 px-6 py-2 rounded-2xl bg-muted/40 border border-border/50">
            {bars.map((baseHeight, index) => {
              const dynamicScale = isCallActive
                ? Math.max(0.15, Math.min(1, baseHeight * (0.3 + activeVolume * 2)))
                : 0.15;
              return (
                <div
                  key={index}
                  className={cn(
                    "w-1.5 rounded-full transition-all duration-150",
                    isSpeaking
                      ? "bg-emerald-500"
                      : isListening && !isMuted
                      ? "bg-primary"
                      : "bg-muted-foreground/30"
                  )}
                  style={{
                    height: `${Math.round(dynamicScale * 28)}px`,
                  }}
                />
              );
            })}
          </div>

          {/* Status Text & Speaker Announcement */}
          <div className="text-center space-y-1 mb-4">
            <h4 className="font-semibold text-lg text-foreground">
              {isSpeaking
                ? (bn ? 'কৃষি পরামর্শদাতা উত্তর দিচ্ছেন...' : 'Krishi Advisor is responding...')
                : isListening && !isMuted
                ? (bn ? 'আপনার প্রশ্ন বলুন, আমরা শুনছি...' : 'Speak now, listening to your question...')
                : isMuted
                ? (bn ? 'আপনার মাইক বন্ধ রয়েছে' : 'Your microphone is muted')
                : callStatus === 'connecting'
                ? (bn ? 'এআই সহকারীর সাথে সংযোগ হচ্ছে...' : 'Establishing live connection...')
                : (bn ? 'কথা বলতে তৈরি' : 'Ready to start conversation')}
            </h4>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              {bn
                ? 'বাংলা বা ইংরেজিতে কথা বলুন। যেকোনো ফসল, রোগবালাই, বা খামারের যত্ন নিয়ে সরাসরি আলোচনা করুন।'
                : 'Speak in Bengali or English. Discuss crop health, fertilizers, weather, and farm guidance hands-free.'}
            </p>
          </div>

          {/* Quick Prompts Chips */}
          {isCallActive && (
            <div className="w-full mb-4">
              <p className="text-[11px] font-medium text-muted-foreground mb-2 flex items-center justify-between">
                <span>{bn ? '💡 দ্রুত প্রশ্ন জিজ্ঞাসা করুন:' : '💡 Quick Questions to Ask:'}</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {quickPrompts.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => say(bn ? p.textBn : p.textEn)}
                    className="text-left text-xs px-3 py-2 rounded-xl bg-card border border-border/70 hover:border-primary/50 hover:bg-muted/60 transition-all text-foreground/90 flex items-center gap-2 group"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-primary opacity-60 group-hover:opacity-100 flex-shrink-0" />
                    <span className="truncate">{bn ? p.textBn : p.textEn}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Live Transcript Drawer */}
          <div className="w-full border border-border/80 rounded-2xl bg-card/60 backdrop-blur-md overflow-hidden transition-all">
            <button
              onClick={() => setShowTranscript(prev => !prev)}
              className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-medium text-muted-foreground hover:bg-muted/40 transition-colors"
            >
              <div className="flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5 text-primary" />
                <span className="text-foreground font-semibold">
                  {bn ? 'লাইভ কথোপকথন ট্রান্সক্রিপ্ট' : 'Live Conversation Transcript'}
                </span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-muted text-muted-foreground">
                  {transcripts.length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {transcripts.length > 0 && (
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyTranscript();
                    }}
                    className="hover:text-foreground p-1 rounded transition-colors flex items-center gap-1"
                    title={bn ? 'কপি করুন' : 'Copy'}
                  >
                    {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  </span>
                )}
                {showTranscript ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </div>
            </button>

            {showTranscript && (
              <div className="p-3 max-h-48 overflow-y-auto space-y-2.5 border-t border-border/60 bg-muted/10 text-xs">
                {transcripts.length === 0 ? (
                  <div className="py-6 text-center text-muted-foreground">
                    <p className="italic">{bn ? 'কথা বললে এখানে তাৎক্ষণিক টেক্সট দেখা যাবে...' : 'Spoken words and responses appear here in real-time...'}</p>
                  </div>
                ) : (
                  transcripts.map((item) => (
                    <div
                      key={item.id}
                      className={cn(
                        "flex items-start gap-2",
                        item.role === 'user' ? "justify-end" : "justify-start"
                      )}
                    >
                      {item.role === 'assistant' && (
                        <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Bot className="w-3.5 h-3.5" />
                        </div>
                      )}
                      <div
                        className={cn(
                          "max-w-[82%] px-3 py-2 rounded-2xl text-xs leading-relaxed",
                          item.role === 'user'
                            ? "bg-primary text-primary-foreground rounded-br-sm"
                            : "bg-muted/80 text-foreground border border-border/60 rounded-bl-sm"
                        )}
                      >
                        <p>{item.text}</p>
                        {!item.isFinal && (
                          <span className="inline-block w-1.5 h-1.5 bg-current rounded-full animate-ping ml-1" />
                        )}
                      </div>
                      {item.role === 'user' && (
                        <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                          <User className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>
                  ))
                )}
                <div ref={transcriptEndRef} />
              </div>
            )}
          </div>

          {/* Action Control Buttons */}
          <div className="flex items-center justify-center gap-4 mt-6 w-full">
            {/* Mute button */}
            <Button
              type="button"
              variant="outline"
              size="lg"
              disabled={!isCallActive}
              onClick={toggleMute}
              className={cn(
                "w-14 h-14 rounded-2xl p-0 flex items-center justify-center transition-all shadow-md",
                isMuted
                  ? "bg-amber-500/10 border-amber-500/30 text-amber-600 hover:bg-amber-500/20"
                  : "bg-muted hover:bg-muted/80 text-foreground"
              )}
              title={isMuted ? (bn ? 'মাইক চালু করুন' : 'Unmute') : (bn ? 'মাইক বন্ধ করুন' : 'Mute')}
            >
              {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </Button>

            {/* End Call Button */}
            <Button
              type="button"
              size="lg"
              onClick={endCall}
              className="w-16 h-16 rounded-2xl p-0 bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/30 hover:scale-105 transition-all flex items-center justify-center"
              title={bn ? 'কল শেষ করুন' : 'End Call'}
            >
              <PhoneOff className="w-7 h-7" />
            </Button>

            {/* Minimize / Floating button */}
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => {
                setIsMinimized(true);
                closeModal();
              }}
              className="w-14 h-14 rounded-2xl p-0 bg-muted hover:bg-muted/80 text-foreground flex items-center justify-center shadow-md transition-all"
              title={bn ? 'ভাসমান উইন্ডো করুন' : 'Minimize to Floating Pill'}
            >
              <Minimize2 className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

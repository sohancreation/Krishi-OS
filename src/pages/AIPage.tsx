import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigation } from '@/contexts/NavigationContext';
import { Send, Mic, MicOff, Camera, Sparkles, Loader2, Phone, PhoneCall, Settings, Radio } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useVapiVoice } from '@/contexts/VapiVoiceContext';
import { useActiveFarm } from '@/hooks/useFarm';
import { useCrops } from '@/hooks/useCrops';
import { useLivestock } from '@/hooks/useLivestock';
import { toast } from 'sonner';
import { useCanPerformAction, useIncrementUsage } from '@/hooks/useSubscription';
import { UpgradePrompt } from '@/components/shared/UpgradePrompt';

type Msg = { role: 'user' | 'assistant'; content: string };

export function AIPage() {
  const { language } = useLanguage();
  const { navParams } = useNavigation();
  const { farm } = useActiveFarm();
  const { data: crops } = useCrops(farm?.id);
  const { data: livestock } = useLivestock(farm?.id);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const hasTriggered = useRef(false);
  const bn = language === 'bn';
  const permissions = useCanPerformAction();
  const incrementUsage = useIncrementUsage();
  const { startCall, isCallActive, openModal, setIsConfigOpen, duration, isSpeaking } = useVapiVoice();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Auto-trigger camera or voice based on navParams
  useEffect(() => {
    if (hasTriggered.current) return;
    if (navParams?.mode === 'camera') {
      hasTriggered.current = true;
      setTimeout(() => fileInputRef.current?.click(), 300);
    } else if (navParams?.mode === 'voice') {
      hasTriggered.current = true;
      setTimeout(() => handleVoice(), 300);
    }
  }, [navParams]);

  const farmContext = {
    farm: farm ? { name: farm.name, type: farm.type, district: farm.district } : null,
    crops: crops?.map(c => ({ name: c.name, stage: c.growth_stage, health: c.health_status })) || [],
    livestock: livestock?.map(l => ({ type: l.animal_type, count: l.count, breed: l.breed })) || [],
  };

  const streamChat = async (userMessages: Msg[], type = 'chat') => {
    setIsLoading(true);
    const lastPrompt = userMessages[userMessages.length - 1]?.content || '';

    setTimeout(() => {
      const reply =
        type === 'disease_detect'
          ? bn
            ? `🔬 Round 1 ছবি রোগ শনাক্তকরণ প্রিভিউ (বগুড়া — ${farm?.name || 'খামার'}):\n\n• সম্ভাব্য রোগ: প্রারম্ভিক পাতা ঝলসানো রোগ (Early Leaf Blight Pattern)\n• ঝুঁকির মাত্রা: মাঝারি (আত্মবিশ্বাস: ৮৯%)\n• করণীয়:\n  ১. আক্রান্ত নিচের পাতা আলাদা করুন।\n  ২. বিকেলের রোদে ম্যানকোজেব গ্রুপ স্প্রে বিবেচনা করুন।\n  ৩. আগামী ২ দিন অতিরিক্ত সেচ এড়িয়ে চলুন।\n\n📌 নোট: লাইভ Gemini 2.5 Vision ডায়াগনোসিস ১১ ডিসেম্বর Round 3-এ সক্রিয় হবে।`
            : `🔬 Round 1 Vision Diagnosis UI Preview (${farm?.name || 'Farm'}):\n\n• Condition: Early Leaf Blight Pattern\n• Risk Level: Medium (Confidence: 89%)\n• Recommended Actions:\n  1. Isolate affected lower foliage.\n  2. Apply preventive fungicide spray during dry afternoon hours.\n  3. Pause excess flood irrigation for 48 hours.\n\n📌 Note: Live Gemini 2.5 Vision activates Dec 11 in Round 3.`
          : bn
            ? `🌱 KrishiOS এআই প্রোটোটাইপ উত্তর ("${lastPrompt.slice(0, 40)}"):\n\n• খামার অবস্থা: বগুড়া অঞ্চলের বোরো ধান ও আলু জমির বর্তমান আর্দ্রতা ৭৮%।\n• পরামর্শ:\n  ১. আগামী ২৪ ঘণ্টায় হালকা বৃষ্টির সম্ভাবনা থাকায় সেচ স্থগিত রাখুন।\n  ২. আলু পাতায় ছত্রাক প্রতিরোধে সকালের রোদে ক্ষেত পরিদর্শন করুন।\n  ৩. পুকুর #২ এর মাছ (গড় ৮২০ গ্রাম) এই সপ্তাহে বিক্রয়ের জন্য উপযুক্ত।\n\n📌 এটি Round 1 ইন্টারঅ্যাক্টিভ প্রোটোটাইপ — লাইভ Gemini 3 Flash Advisory ১১ ডিসেম্বর চালু হবে।`
            : `🌱 KrishiOS Prototype Advisory Response:\n\n• Context (${farm?.name || 'Demo Farm'}): Current regional humidity is 78% with light rain expected.\n• Recommendations:\n  1. Pause flood irrigation for the next 48 hours.\n  2. Inspect potato foliage for early blight signs.\n  3. Fish Pond #2 (avg 820g) is ready for peak wholesale pricing this week.\n\n📌 Round 1 Static UI Mockup — Live Gemini 3 Flash Advisory launches Dec 11.`;

      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
      setIsLoading(false);
    }, 450);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    if (permissions.isFree && !permissions.canQuestion) {
      toast.error(bn ? `আজকের ${permissions.limits.questions}টি প্রশ্নের সীমা শেষ। আগামীকাল আবার চেষ্টা করুন বা আপগ্রেড করুন!` : `Daily limit of ${permissions.limits.questions} questions reached. Try tomorrow or upgrade!`);
      return;
    }
    const userMsg: Msg = { role: 'user', content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    await streamChat(newMessages);
    if (permissions.isFree) incrementUsage.mutate('question');
  };

  const handleVoice = () => {
    if (permissions.isFree && !permissions.canVoice) {
      toast.error(bn ? `আজকের ${permissions.limits.voice}টি ভয়েস ইনপুটের সীমা শেষ। আপগ্রেড করুন!` : `Daily limit of ${permissions.limits.voice} voice inputs reached. Upgrade!`);
      return;
    }
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error(bn ? 'আপনার ব্রাউজার ভয়েস ইনপুট সাপোর্ট করে না' : 'Your browser does not support voice input');
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = bn ? 'bn-BD' : 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => { setIsListening(false); toast.error(bn ? 'ভয়েস ত্রুটি' : 'Voice error'); };
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      if (permissions.isFree) incrementUsage.mutate('voice');
    };
    recognition.start();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (permissions.isFree && !permissions.canImage) {
      toast.error(bn ? `আজকের ${permissions.limits.images}টি ছবি বিশ্লেষণের সীমা শেষ। আপগ্রেড করুন!` : `Daily limit of ${permissions.limits.images} image analyses reached. Upgrade!`);
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      const userMsg: Msg = { role: 'user', content: bn ? '📷 ছবি পাঠানো হয়েছে - রোগ শনাক্ত করুন' : '📷 Image sent - Detect disease' };
      setMessages(prev => [...prev, userMsg]);
      await streamChat([userMsg], 'disease_detect');
      if (permissions.isFree) incrementUsage.mutate('image');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const quickPrompts = [
    { emoji: '💧', text: bn ? 'আজ কি সেচ দেওয়া উচিত?' : 'Should I irrigate today?' },
    { emoji: '🦠', text: bn ? 'আমার ফসলে কি রোগ হয়েছে?' : 'Is my crop diseased?' },
    { emoji: '🐄', text: bn ? 'গরুর খাদ্য পরামর্শ দিন' : 'Advise on cattle feed' },
    { emoji: '📊', text: bn ? 'এই মাসে কোন ফসল লাগাব?' : 'What crop to plant this month?' },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] animate-fade-in">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            {bn ? 'এআই কৃষি পরামর্শদাতা' : 'AI Farm Advisor'}
          </h1>
          <p className="text-xs text-muted-foreground">{bn ? 'ভয়েস কল, প্রশ্ন বা ছবি পাঠিয়ে তাৎক্ষণিক সমাধান পান' : 'Get instant farm solutions via voice calls, chat, or crop images'}</p>
        </div>

        <button
          onClick={() => setIsConfigOpen(true)}
          className="p-2 rounded-xl bg-muted/80 hover:bg-muted text-muted-foreground hover:text-foreground text-xs flex items-center gap-1.5 transition-colors"
          title={bn ? 'ভয়েস সেটিংস' : 'Voice Settings'}
        >
          <Settings className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{bn ? 'ভয়েস সেটিংস' : 'Voice Settings'}</span>
        </button>
      </div>

      {/* Vapi Real-Time Voice Advisory Card */}
      <div className="mb-4 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-primary/5 to-teal-500/10 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-md shadow-emerald-500/20 flex-shrink-0">
            {isCallActive ? <PhoneCall className="w-5 h-5 animate-pulse" /> : <Phone className="w-5 h-5" />}
            {isCallActive && (
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
            )}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm sm:text-base text-foreground truncate">
                {bn ? 'Vapi রিয়েল-টাইম এআই ভয়েস কল' : 'Vapi Real-Time Voice Call'}
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25 flex-shrink-0">
                {isCallActive ? (bn ? 'কল চলছে' : 'In Call') : 'WebRTC'}
              </span>
            </div>
            <p className="text-xs text-muted-foreground truncate">
              {isCallActive
                ? (bn ? 'কল চলছে • সম্পূর্ণ স্ক্রিন দেখতে ট্যাপ করুন' : 'Call in progress • Click to open call window')
                : (bn ? 'টাইপ না করে সরাসরি ফোনের মতো কথা বলে পরামর্শ নিন' : 'Talk hands-free directly with the AI agricultural advisor')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          {isCallActive ? (
            <button
              onClick={() => openModal()}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-semibold shadow-md flex items-center gap-2 transition-all w-full sm:w-auto justify-center"
            >
              <Radio className="w-3.5 h-3.5 animate-pulse text-amber-300" />
              <span>{bn ? 'কল উইন্ডো খুলুন' : 'Open Call Window'}</span>
            </button>
          ) : (
            <button
              onClick={() => startCall()}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-semibold shadow-md shadow-emerald-600/20 flex items-center gap-2 transition-all w-full sm:w-auto justify-center hover:scale-[1.02] active:scale-95"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{bn ? 'ভয়েস কল শুরু করুন' : 'Start Voice Call'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
        {messages.length === 0 && (
          <div className="text-center py-8">
            <span className="text-6xl block mb-4">🤖</span>
            <p className="text-lg font-medium text-foreground mb-2">{bn ? 'আমি আপনার কৃষি সহায়ক' : "I'm your farm assistant"}</p>
            <p className="text-sm text-muted-foreground mb-6">{bn ? 'যেকোনো কৃষি সমস্যা নিয়ে প্রশ্ন করুন' : 'Ask me anything about farming'}</p>
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
              {quickPrompts.map((p, i) => (
                <button key={i} onClick={() => { setInput(p.text); }}
                  className="flex items-center gap-2 p-3 bg-card border border-border rounded-xl text-sm text-left hover:bg-muted transition-colors">
                  <span className="text-xl">{p.emoji}</span>
                  <span className="text-foreground">{p.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={cn("flex", msg.role === 'user' ? 'justify-end' : 'justify-start')}>
            <div className={cn("max-w-[80%] rounded-2xl px-4 py-3",
              msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-card border border-border text-foreground')}>
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</p>
            </div>
          </div>
        ))}
        {isLoading && messages[messages.length - 1]?.role !== 'assistant' && (
          <div className="flex justify-start">
            <div className="bg-card border border-border rounded-2xl px-4 py-3">
              <Loader2 className="w-5 h-5 animate-spin text-primary" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-border pt-4">
        <div className="flex items-center gap-2">
          <input type="file" ref={fileInputRef} accept="image/*" onChange={handleImageUpload} className="hidden" />
          <button onClick={() => fileInputRef.current?.click()} className="p-3 rounded-xl bg-info/10 text-info hover:bg-info/20 transition-colors touch-target" title={bn ? 'ছবি পাঠান' : 'Send Image'}>
            <Camera className="w-5 h-5" />
          </button>
          <button onClick={handleVoice} disabled={isListening} className={cn("p-3 rounded-xl transition-colors touch-target", isListening ? 'bg-destructive text-destructive-foreground animate-pulse' : 'bg-accent/20 text-accent-foreground hover:bg-accent/30')} title={bn ? 'মাইক্রোফোনে টাইপ করুন' : 'Speech to text'}>
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>
          <button onClick={() => { if (isCallActive) openModal(); else startCall(); }} className={cn("p-3 rounded-xl transition-colors touch-target", isCallActive ? 'bg-emerald-500 text-white animate-pulse' : 'bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/25')} title={bn ? 'এআই ভয়েস কল' : 'Start AI Voice Call'}>
            <Phone className="w-5 h-5" />
          </button>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
            placeholder={bn ? 'আপনার প্রশ্ন লিখুন...' : 'Type your question...'}
            className="flex-1 px-4 py-3 rounded-xl bg-muted border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
          <button onClick={handleSend} disabled={isLoading || !input.trim()} className="p-3 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 touch-target">
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

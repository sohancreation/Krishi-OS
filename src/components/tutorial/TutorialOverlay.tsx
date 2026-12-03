import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { BookOpen, X, ChevronLeft, ChevronRight, Video, PlayCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

interface TutorialStep {
  emoji: string;
  titleBn: string;
  titleEn: string;
  descBn: string;
  descEn: string;
  targetId?: string;
}

interface VideoChapter {
  time: number;
  label: string;
  titleBn: string;
  titleEn: string;
}

const VIDEO_CHAPTERS: VideoChapter[] = [
  { time: 0, label: '0:00', titleBn: '👋 সূচনা', titleEn: 'Intro' },
  { time: 10, label: '0:10', titleBn: '🔐 লগইন ও অনবোর্ডিং', titleEn: 'Login & Setup' },
  { time: 24, label: '0:24', titleBn: '🤖 AI পরামর্শদাতা', titleEn: 'AI Advisor' },
  { time: 36, label: '0:36', titleBn: '📞 AI ভয়েস কল', titleEn: 'AI Voice Call' },
  { time: 49, label: '0:49', titleBn: '📷 রোগ শনাক্ত', titleEn: 'Disease Scan' },
  { time: 60, label: '1:00', titleBn: '📅 AI সময়সূচী ও রিপোর্ট', titleEn: 'AI Schedule' },
  { time: 73, label: '1:13', titleBn: '🏠 ড্যাশবোর্ড', titleEn: 'Dashboard' },
  { time: 85, label: '1:25', titleBn: '🔍 বাংলিশ সার্চ', titleEn: 'Smart Search' },
  { time: 96, label: '1:36', titleBn: '🌤️ আবহাওয়া', titleEn: 'Weather' },
  { time: 107, label: '1:47', titleBn: '🌾 ফসল', titleEn: 'Crops' },
  { time: 117, label: '1:57', titleBn: '🐄 পশুপালন', titleEn: 'Livestock' },
  { time: 127, label: '2:07', titleBn: '🐟 মাছ চাষ', titleEn: 'Fish Farming' },
  { time: 138, label: '2:18', titleBn: '⚖️ বাজার দর', titleEn: 'Market Prices' },
  { time: 156, label: '2:36', titleBn: '💳 হিসাব ও পেমেন্ট', titleEn: 'Finance & Pay' },
];

const TUTORIAL_STEPS: TutorialStep[] = [
  {
    emoji: '👋',
    titleBn: 'কৃষিOS-এ স্বাগতম!',
    titleEn: 'Welcome to KrishiOS!',
    descBn: 'এটি আপনার কৃষি ব্যবস্থাপনা অ্যাপ। আসুন জেনে নেই কোন বাটন কী কাজ করে।',
    descEn: 'This is your smart farm management app. Let us explore how each feature works.',
  },
  {
    emoji: '🏠',
    titleBn: 'ড্যাশবোর্ড',
    titleEn: 'Dashboard',
    descBn: 'এটি আপনার হোম পেজ। খামারের সকল সারাংশ — ফসল, পশু, আবহাওয়া, সতর্কতা সব এক জায়গায় দেখুন।',
    descEn: 'Your farm home overview showing active crops, livestock, weather, and alerts in one view.',
    targetId: 'nav-dashboard',
  },
  {
    emoji: '🌾',
    titleBn: 'ফসল',
    titleEn: 'Crops',
    descBn: 'সকল ফসলের তালিকা দেখুন। নতুন ফসল যোগ করুন — জমির আকার, রোপণের তারিখ, সার ব্যবহার সব তথ্য রাখুন।',
    descEn: 'Track all crops with land size, soil type, planting dates, irrigation, and fertilizer logs.',
    targetId: 'nav-crops',
  },
  {
    emoji: '🐔',
    titleBn: 'পশুপালন',
    titleEn: 'Livestock',
    descBn: 'গরু, ছাগল, মুরগি সব পশুর তথ্য রাখুন। খাদ্য খরচ, ওষুধ, টিকার ইতিহাস ট্র্যাক করুন।',
    descEn: 'Manage cattle, goats, and poultry including vaccination schedules, yield, feed, and medicine costs.',
    targetId: 'nav-livestock',
  },
  {
    emoji: '🐟',
    titleBn: 'মাছ চাষ',
    titleEn: 'Fish Farming',
    descBn: 'পুকুরের তথ্য, মাছের প্রজাতি, পোনা সংখ্যা, খাবার খরচ পরিচালনা করুন।',
    descEn: 'Track pond area, depth, fish species, fingerling count, and daily feeding logs.',
    targetId: 'nav-fish-farming',
  },
  {
    emoji: '🛒',
    titleBn: 'বাজারদর',
    titleEn: 'Market Prices',
    descBn: 'দৈনিক বাজারদর দেখুন। চাল, গম, পেঁয়াজ সব পণ্যের আজকের দাম জানুন এবং ন্যায্য দাম পান।',
    descEn: 'Check daily wholesale market prices across districts so farmers get fair pricing.',
    targetId: 'nav-marketplace',
  },
  {
    emoji: '💰',
    titleBn: 'হিসাব',
    titleEn: 'Accounts',
    descBn: 'আয়-ব্যয়ের হিসাব রাখুন। লাভ-ক্ষতি বিশ্লেষণ দেখুন।',
    descEn: 'Record farm income and expenses with automated AI financial reports.',
    targetId: 'nav-finance',
  },
  {
    emoji: '📊',
    titleBn: 'উৎপাদন',
    titleEn: 'Production',
    descBn: 'ফসল কাটার পর উৎপাদন তথ্য লিখুন। মৌসুম অনুযায়ী তুলনা ও AI বিশ্লেষণ পান।',
    descEn: 'Log harvest, milk, and egg yields with seasonal comparison and AI analytics.',
    targetId: 'nav-production',
  },
  {
    emoji: '📅',
    titleBn: 'সময়সূচী',
    titleEn: 'Schedule',
    descBn: 'সেচ, সার, ওষুধ দেওয়ার সময়সূচী তৈরি করুন এবং রিমাইন্ডার পান।',
    descEn: 'Generate automated 7-day AI routines and manage prioritized farm tasks.',
    targetId: 'nav-schedule',
  },
  {
    emoji: '🤖',
    titleBn: 'এআই পরামর্শ',
    titleEn: 'AI Advisor',
    descBn: 'ছবি তুলে রোগ শনাক্ত করুন। বাংলায় কথা বলে সমস্যা জানান। AI পরামর্শ দেবে।',
    descEn: 'Ask agricultural questions in Bangla or English via text, voice call, or photo upload.',
    targetId: 'nav-ai',
  },
  {
    emoji: '📷',
    titleBn: 'রোগ শনাক্ত করুন',
    titleEn: 'Detect Disease',
    descBn: 'ফসল বা পশুর ছবি তুলুন — AI স্বয়ংক্রিয়ভাবে রোগ চিনে নেবে এবং চিকিৎসার পরামর্শ দেবে।',
    descEn: 'Upload a photo of a diseased leaf or animal for instant AI diagnosis and dosage guidance.',
    targetId: 'quick-4',
  },
  {
    emoji: '⚙️',
    titleBn: 'সেটিংস',
    titleEn: 'Settings',
    descBn: 'প্রোফাইল আপডেট, ভাষা পরিবর্তন, পাসওয়ার্ড পরিবর্তন করুন।',
    descEn: 'Update profile, farm district, language preference, password, and Vapi voice settings.',
    targetId: 'nav-settings',
  },
  {
    emoji: '👑',
    titleBn: 'প্রিমিয়াম',
    titleEn: 'Premium',
    descBn: 'আপগ্রেড করলে আনলিমিটেড AI পরামর্শ, ভয়েস ইনপুট, রোগ শনাক্তকরণ পাবেন।',
    descEn: 'Upgrade for unlimited AI advice, voice input, and photo disease detection via bKash or Nagad.',
    targetId: 'nav-premium',
  },
  {
    emoji: '✅',
    titleBn: 'টিউটোরিয়াল শেষ!',
    titleEn: 'Tutorial Complete!',
    descBn: 'আপনি এখন সব ফিচার জানেন! যেকোনো সমস্যায় AI পরামর্শ ব্যবহার করুন। শুভকামনা!',
    descEn: 'You are ready to manage your farm with KrishiOS! Use AI Advisory anytime.',
  },
];

interface TutorialOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function TutorialOverlay({ open, onClose }: TutorialOverlayProps) {
  const { language } = useLanguage();
  const bn = language === 'bn';
  const [mode, setMode] = useState<'video' | 'tour'>('tour');
  const [step, setStep] = useState(0);
  const [videoTime, setVideoTime] = useState(0);
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (!open) {
      if (videoRef.current) videoRef.current.pause();
      setMode('tour');
      setStep(0);
      setVideoTime(0);
      setTargetRect(null);
    }
  }, [open]);

  useEffect(() => {
    if (mode !== 'video' && videoRef.current) {
      videoRef.current.pause();
    }
  }, [mode]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || mode !== 'tour') {
      setTargetRect(null);
      return;
    }
    const current = TUTORIAL_STEPS[step];
    if (!current.targetId) {
      setTargetRect(null);
      return;
    }

    const findTarget = () => {
      const el = document.querySelector(`[data-tutorial-id="${current.targetId}"]`);
      if (el) {
        const rect = el.getBoundingClientRect();
        const isVisible =
          rect.width > 0 &&
          rect.height > 0 &&
          rect.top >= 0 &&
          rect.top < window.innerHeight &&
          rect.left >= 0 &&
          rect.left < window.innerWidth;

        if (isVisible) {
          if (!isMobile) {
            el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
          setTimeout(() => {
            setTargetRect(el.getBoundingClientRect());
          }, 100);
        } else {
          setTargetRect(null);
        }
      } else {
        setTargetRect(null);
      }
    };

    const timer = setTimeout(findTarget, 200);
    return () => clearTimeout(timer);
  }, [step, open, mode, isMobile]);

  if (!open) return null;

  const handleClose = () => {
    if (videoRef.current) videoRef.current.pause();
    onClose();
  };

  const handleSeekChapter = (seconds: number) => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = seconds;
    setVideoTime(seconds);
    vid.play().catch(() => {});
  };

  let activeChapterIdx = 0;
  for (let i = 0; i < VIDEO_CHAPTERS.length; i++) {
    if (videoTime >= VIDEO_CHAPTERS[i].time) activeChapterIdx = i;
  }

  // Video Walkthrough Modal Mode
  if (mode === 'video') {
    return (
      <>
        <div className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-sm" onClick={handleClose} />
        <div className="fixed inset-0 z-[103] flex items-center justify-center p-3 sm:p-6 pointer-events-none">
          <div
            className="pointer-events-auto w-full max-w-3xl bg-card rounded-2xl shadow-2xl border border-border overflow-hidden animate-scale-in flex flex-col max-h-[92vh]"
            role="dialog"
            aria-modal="true"
            aria-label={bn ? 'ভিডিও টিউটোরিয়াল' : 'Video Tutorial'}
          >
            {/* Header with mode switch tabs */}
            <div className="flex flex-wrap items-center justify-between gap-2 p-3 sm:px-5 border-b border-border bg-primary/5">
              <div className="flex items-center gap-2">
                <div className="inline-flex rounded-xl bg-muted p-1 border border-border/60">
                  <button
                    type="button"
                    onClick={() => setMode('video')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground shadow-sm transition-colors"
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>{bn ? 'ভিডিও টিউটোরিয়াল' : 'Video Guide'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('tour')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{bn ? 'ধাপে ধাপে গাইড (১৪)' : 'Step Tour (14)'}</span>
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label={bn ? 'বন্ধ করুন' : 'Close'}
                className="p-1.5 rounded-lg hover:bg-muted transition-colors"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            {/* Body */}
            <div className="p-3 sm:p-5 space-y-4 overflow-y-auto">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                    <PlayCircle className="w-5 h-5 text-primary shrink-0" />
                    <span>
                      {bn
                        ? 'কৃষিOS সম্পূর্ণ ব্যবহার নির্দেশিকা (বাংলা ভিডিও)'
                        : 'KrishiOS Complete Walkthrough (Bangla Video)'}
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                    {bn
                      ? 'লগইন, AI পরামর্শ, ভয়েস কল, ফসল, পশুপালন, মাছ চাষ ও বাজার দর — ৩ মিনিটে সব ফিচার জানুন'
                      : 'Learn Login, AI Advisory, Voice Call, Crops, Livestock, Fisheries & Market Prices in 3 minutes'}
                  </p>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary w-fit shrink-0">
                  03:00 • HD 1080p
                </span>
              </div>

              {/* Round 1 Static Prototype Video Notice */}
              <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-gradient-to-br from-emerald-950 to-green-900 border border-border shadow-lg flex flex-col items-center justify-center p-6 text-center text-white space-y-3">
                <PlayCircle className="w-12 h-12 text-emerald-300" />
                <h3 className="text-lg font-bold">
                  {bn ? 'Round 1 পিচ ও প্রোটোটাইপ গাইড' : 'Round 1 Pitch & Prototype Guide'}
                </h3>
                <p className="text-xs sm:text-sm text-emerald-100/90 max-w-md">
                  {bn
                    ? 'Aethermind নিয়মাবলি অনুযায়ী মিডিয়া ও ব্যাকএন্ড ফাইল রিপোর বাইরে ইউটিউবে হোস্ট করা হয়েছে। সম্পূর্ণ ফিচার দেখতে উপরের "ধাপে ধাপে গাইড (১৪)" ট্যাবটি ব্যবহার করুন।'
                    : 'Per Aethermind rules, large video assets are hosted on YouTube outside this Round 1 frontend repo. Use the "Step Tour (14)" tab above to explore every UI workflow.'}
                </p>
                <Button variant="secondary" size="sm" onClick={() => setMode('tour')}>
                  {bn ? 'ধাপে ধাপে গাইড শুরু করুন' : 'Open Interactive 14-Step Tour'}
                </Button>
              </div>

              {/* Chapter Seek Pills */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-muted-foreground">
                  {bn ? 'বিষয়ভিত্তিক অধ্যায় (ক্লিক করে সরাসরি দেখুন):' : 'Jump to feature chapter:'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {VIDEO_CHAPTERS.map((ch, idx) => {
                    const active = idx === activeChapterIdx;
                    return (
                      <button
                        key={ch.label}
                        type="button"
                        onClick={() => handleSeekChapter(ch.time)}
                        className={cn(
                          'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-medium border transition-colors',
                          active
                            ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                            : 'bg-muted/60 text-foreground border-border hover:bg-muted'
                        )}
                      >
                        <span className="opacity-75 font-mono text-[10px]">{ch.label}</span>
                        <span>{bn ? ch.titleBn : ch.titleEn}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-3 sm:px-5 border-t border-border flex items-center justify-between gap-2 bg-muted/20">
              <Button variant="ghost" size="sm" onClick={handleClose} className="text-muted-foreground text-xs">
                {bn ? 'বন্ধ করুন' : 'Close'}
              </Button>
              <Button size="sm" onClick={() => setMode('tour')} className="px-4 text-xs gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{bn ? 'ধাপে ধাপে অ্যাপ গাইড শুরু করুন' : 'Start Step-by-Step Tour'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Interactive 14-Step Spotlight Tour Mode
  const current = TUTORIAL_STEPS[step];
  const isLast = step === TUTORIAL_STEPS.length - 1;
  const isFirst = step === 0;
  const hasTarget = !!targetRect;

  const handleNext = () => { if (isLast) handleClose(); else setStep(s => s + 1); };
  const handlePrev = () => { if (!isFirst) setStep(s => s - 1); };

  const getDesktopCardStyle = (): React.CSSProperties => {
    if (!hasTarget || isMobile) return {};
    const cardW = 360;
    const targetCenterY = targetRect!.top + targetRect!.height / 2;
    const cardH = 300;
    let top = targetCenterY - cardH / 2;
    let left = targetRect!.right + 24;

    if (top < 10) top = 10;
    if (top + cardH > window.innerHeight - 10) top = window.innerHeight - cardH - 10;
    if (left + cardW > window.innerWidth - 10) left = window.innerWidth - cardW - 10;
    if (left < 10) left = 10;

    return { position: 'fixed', top, left, width: cardW, zIndex: 103 };
  };

  const renderMobileHighlight = () => {
    if (!isMobile || !hasTarget || !targetRect) return null;
    const cx = targetRect.left + targetRect.width / 2;
    const cy = targetRect.top + targetRect.height / 2;

    return (
      <>
        <div
          className="fixed z-[101] rounded-xl border-2 border-primary bg-primary/10 transition-all duration-500"
          style={{
            left: targetRect.left - 4,
            top: targetRect.top - 4,
            width: targetRect.width + 8,
            height: targetRect.height + 8,
          }}
        />
        <div className="fixed inset-0 pointer-events-none z-[102]">
          <svg className="w-full h-full">
            <circle cx={cx} cy={cy} r="24" fill="none" stroke="hsl(var(--primary))" strokeWidth="3" opacity="0.8">
              <animate attributeName="r" values="20;30;20" dur="1.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0.3;0.8" dur="1.5s" repeatCount="indefinite" />
            </circle>
          </svg>
        </div>
      </>
    );
  };

  const renderDesktopArrow = () => {
    if (isMobile || !hasTarget || !targetRect) return null;
    const targetCenterX = targetRect.right + 4;
    const targetCenterY = targetRect.top + targetRect.height / 2;

    return (
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 102 }}>
        <svg className="w-full h-full">
          <circle cx={targetRect.left + targetRect.width / 2} cy={targetCenterY} r="24" fill="none" stroke="hsl(var(--primary))" strokeWidth="3" opacity="0.8">
            <animate attributeName="r" values="20;28;20" dur="1.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0.3;0.8" dur="1.5s" repeatCount="indefinite" />
          </circle>
          <line
            x1={targetCenterX + 20}
            y1={targetCenterY}
            x2={targetCenterX + 16}
            y2={targetCenterY}
            stroke="hsl(var(--primary))"
            strokeWidth="3"
            strokeDasharray="6,4"
            markerEnd="url(#arrowhead)"
          >
            <animate attributeName="stroke-dashoffset" values="0;-20" dur="1s" repeatCount="indefinite" />
          </line>
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="hsl(var(--primary))" />
            </marker>
          </defs>
        </svg>
      </div>
    );
  };

  return (
    <>
      <div className="fixed inset-0 z-[100] bg-black/50" onClick={(e) => e.stopPropagation()} />

      {!isMobile && hasTarget && (
        <div
          className="fixed z-[101] rounded-xl border-2 border-primary bg-primary/10 transition-all duration-500"
          style={{
            left: targetRect!.left - 4,
            top: targetRect!.top - 4,
            width: targetRect!.width + 8,
            height: targetRect!.height + 8,
          }}
        />
      )}
      {renderDesktopArrow()}
      {renderMobileHighlight()}

      <div
        ref={cardRef}
        className={cn(
          'z-[103] bg-card rounded-2xl shadow-2xl border border-border overflow-hidden animate-scale-in',
          isMobile && 'fixed bottom-0 left-0 right-0 rounded-b-none max-h-[60vh]',
          !isMobile && !hasTarget && 'fixed inset-0 m-auto w-full max-w-sm h-fit'
        )}
        style={!isMobile && hasTarget ? getDesktopCardStyle() : undefined}
      >
        {/* Header with switch back to video */}
        <div className="flex items-center justify-between p-3 border-b border-border bg-primary/5 gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-primary" />
            <span className="font-semibold text-foreground text-xs">
              {bn ? `টিউটোরিয়াল (${step + 1}/${TUTORIAL_STEPS.length})` : `Tutorial (${step + 1}/${TUTORIAL_STEPS.length})`}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setMode('video')}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
            >
              <Video className="w-3 h-3" />
              <span>{bn ? 'ভিডিও' : 'Video'}</span>
            </button>
            <button onClick={handleClose} aria-label={bn ? 'বন্ধ করুন' : 'Close'} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>

        <div className="h-1.5 bg-muted">
          <div className="h-full bg-primary transition-all duration-500 rounded-r-full" style={{ width: `${((step + 1) / TUTORIAL_STEPS.length) * 100}%` }} />
        </div>

        <div className="p-4 sm:p-5 text-center space-y-2 sm:space-y-3">
          <div className="text-4xl sm:text-5xl">{current.emoji}</div>
          <h2 className="text-base sm:text-lg font-bold text-foreground">{bn ? current.titleBn : current.titleEn}</h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{bn ? current.descBn : current.descEn}</p>
        </div>

        <div className="p-3 border-t border-border flex items-center justify-between gap-2 pb-safe">
          <Button variant="ghost" size="sm" onClick={handleClose} className="text-muted-foreground text-xs">
            {bn ? 'স্কিপ করুন' : 'Skip'}
          </Button>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handlePrev} disabled={isFirst} className="h-8 w-8 p-0">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button size="sm" onClick={handleNext} className="px-4 text-xs">
              {isLast ? (bn ? '✅ শুরু করুন' : '✅ Get Started') : (bn ? 'পরবর্তী' : 'Next')}
              {!isLast && <ChevronRight className="w-3 h-3 ml-1" />}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

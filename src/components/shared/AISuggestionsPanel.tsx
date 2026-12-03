import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Sparkles, Leaf, PawPrint, Syringe, Bug, Droplets, Heart, Lightbulb, Loader2 } from 'lucide-react';

interface Suggestion {
  emoji: string;
  title: string;
  description: string;
  category: string;
}

interface Props {
  itemType: 'crop' | 'livestock';
  itemName: string;
  growthStage?: string;
  soilType?: string;
  breed?: string;
  animalType?: string;
  visible: boolean;
  onClose: () => void;
}

const categoryIcon = (cat: string) => {
  switch (cat) {
    case 'fertilizer': return <Leaf className="w-4 h-4 text-green-500" />;
    case 'feed': return <PawPrint className="w-4 h-4 text-amber-500" />;
    case 'vaccine': return <Syringe className="w-4 h-4 text-blue-500" />;
    case 'pesticide': return <Bug className="w-4 h-4 text-red-500" />;
    case 'irrigation': return <Droplets className="w-4 h-4 text-cyan-500" />;
    case 'health': return <Heart className="w-4 h-4 text-pink-500" />;
    default: return <Lightbulb className="w-4 h-4 text-yellow-500" />;
  }
};

export function AISuggestionsPanel({ itemType, itemName, growthStage, soilType, breed, animalType, visible, onClose }: Props) {
  const { language } = useLanguage();
  const bn = language === 'bn';
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!visible || !itemName) return;
    
    let cancelled = false;
    setLoading(true);
    setError(false);
    setSuggestions([]);

    const timer = setTimeout(() => {
      if (cancelled) return;
      const sample: Suggestion[] = itemType === 'crop'
        ? [
            {
              emoji: '🧪',
              title: bn ? `${itemName}: সুষম সার সূচি (প্রোটোটাইপ)` : `${itemName}: Balanced Fertilizer Plan (Mockup)`,
              description: bn
                ? 'চারা রোপণের ১৫-২০ দিন পর প্রথম কিস্তি ইউরিয়া ও পটাশ প্রয়োগ করুন।'
                : 'Apply first urea + potash top-dressing 15–20 days post-planting.',
              category: 'fertilizer',
            },
            {
              emoji: '💧',
              title: bn ? 'পরিমিত সেচ ব্যবস্থাপনা' : 'Scheduled Drip / Alternate Wetting',
              description: bn
                ? 'আবহাওয়া পূর্বাভাস অনুযায়ী অতিরিক্ত বৃষ্টিতে সেচ স্থগিত রাখুন।'
                : 'Pause irrigation when forecast humidity exceeds 80%.',
              category: 'irrigation',
            },
          ]
        : [
            {
              emoji: '🍽️',
              title: bn ? `${itemName}: সুষম রেশন গাইড (প্রোটোটাইপ)` : `${itemName}: Balanced Ration Guide (Mockup)`,
              description: bn
                ? 'ওজন ও উৎপাদন অনুপাতে সবুজ ঘাস ও দানাদার খাদ্য ভাগ করে দিন।'
                : 'Combine green fodder and concentrate based on daily yield.',
              category: 'feed',
            },
            {
              emoji: '💉',
              title: bn ? 'নিয়মিত টিকা ও কৃমিনাশক' : 'Vaccination & Deworming Cycle',
              description: bn
                ? 'ঋতু পরিবর্তনের আগে খুরা ও বাদলা রোগের টিকা হালনাগাদ রাখুন।'
                : 'Keep FMD & seasonal vaccines logged before monsoon.',
              category: 'vaccine',
            },
          ];
      setSuggestions(sample);
      setLoading(false);
    }, 350);

    return () => { cancelled = true; clearTimeout(timer); };
  }, [visible, itemName, itemType]);

  if (!visible) return null;

  return (
    <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-3 animate-fade-in">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-foreground flex items-center gap-2 text-sm">
          <Sparkles className="w-4 h-4 text-primary" />
          {bn ? '🧠 AI পরামর্শ' : '🧠 AI Suggestions'}
        </h4>
        <button onClick={onClose} className="text-xs text-muted-foreground hover:text-foreground">
          {bn ? 'বন্ধ করুন' : 'Dismiss'}
        </button>
      </div>

      {loading && (
        <div className="flex items-center gap-2 py-4 justify-center text-muted-foreground text-sm">
          <Loader2 className="w-4 h-4 animate-spin" />
          {bn ? 'পরামর্শ তৈরি হচ্ছে...' : 'Generating suggestions...'}
        </div>
      )}

      {error && (
        <p className="text-xs text-muted-foreground text-center py-2">
          {bn ? 'পরামর্শ লোড করা যায়নি' : 'Could not load suggestions'}
        </p>
      )}

      {!loading && suggestions.length > 0 && (
        <div className="space-y-2">
          {suggestions.map((s, i) => (
            <div key={i} className="bg-card rounded-lg p-3 border border-border flex gap-3 items-start">
              <div className="mt-0.5">{categoryIcon(s.category)}</div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-foreground">
                  {s.emoji} {s.title}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

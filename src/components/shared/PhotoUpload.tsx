import { useState, useRef } from 'react';
import { Camera, X, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';

interface PhotoUploadProps {
  bucket: 'crop-images' | 'livestock-images';
  farmId: string;
  onUpload: (path: string) => void;
  onAIResult?: (result: any) => void;
  analyzeType: 'crop' | 'livestock';
}

/**
 * Round 1 Static UI Mockup PhotoUpload component.
 * Displays selected local preview image & simulated disease diagnosis UI card (no backend API call).
 */
export function PhotoUpload({ farmId, onUpload, onAIResult, analyzeType }: PhotoUploadProps) {
  const { language } = useLanguage();
  const bn = language === 'bn';
  const fileRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error(bn ? 'শুধুমাত্র ছবি আপলোড করুন' : 'Please upload images only');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error(bn ? 'ছবি ৫MB এর কম হতে হবে' : 'Image must be less than 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setPreview(dataUrl);
      const mockPath = `${farmId}/preview-${Date.now()}-${file.name}`;
      onUpload(mockPath);
      simulatePreviewDiagnosis();
    };
    reader.readAsDataURL(file);
  };

  const simulatePreviewDiagnosis = () => {
    setAnalyzing(true);
    setTimeout(() => {
      const sample =
        analyzeType === 'crop'
          ? {
              emoji: '🌿',
              risk_level: 'medium',
              title_bn: 'Round 1 স্ক্যান প্রিভিউ — প্রারম্ভিক পাতা ঝলসানো রোগ',
              title_en: 'Round 1 Scan Preview — Early Leaf Blight Pattern',
              diagnosis: true,
              diagnosis_bn: 'প্রোটোটাইপ ফলাফল (আত্মবিশ্বাস ৮৯%): লাইভ Gemini Vision রোগ নির্ণয় ১১ ডিসেম্বর Round 3-এ সক্রিয় হবে।',
              diagnosis_en: 'Static UI Preview (89% confidence): Live Gemini 2.5 Vision diagnosis unlocks Dec 11 in Round 3.',
              recommendations_bn: ['আক্রান্ত পাতা পৃথক করুন', 'সকালের রোদে ছত্রাকনাশক ব্যবহার করুন'],
              recommendations_en: ['Isolate affected lower leaves', 'Apply preventive fungicide during dry morning hours'],
            }
          : {
              emoji: '🐄',
              risk_level: 'low',
              title_bn: 'Round 1 স্ক্যান প্রিভিউ — সুস্থ পর্যবেক্ষণ',
              title_en: 'Round 1 Scan Preview — Healthy Observation',
              diagnosis: true,
              diagnosis_bn: 'প্রোটোটাইপ ফলাফল: লাইভ প্রাণিসম্পদ AI ডায়াগনোসিস ১১ ডিসেম্বর Round 3-এ সক্রিয় হবে।',
              diagnosis_en: 'Static UI Preview: Live livestock AI vision unlocks Dec 11 in Round 3.',
              recommendations_bn: ['পর্যাপ্ত পরিষ্কার পানি ও সুষম খাবার বজায় রাখুন'],
              recommendations_en: ['Maintain clean hydration and scheduled vaccination log'],
            };
      setAiResult(sample);
      onAIResult?.(sample);
      setAnalyzing(false);
    }, 450);
  };

  const removePhoto = () => {
    setPreview(null);
    setAiResult(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        {bn ? '📷 ছবি (AI বিশ্লেষণ প্রিভিউ)' : '📷 Photo (AI Analysis Preview)'}
      </p>

      {!preview ? (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="w-full border-2 border-dashed border-muted-foreground/30 rounded-xl p-6 flex flex-col items-center gap-2 hover:border-primary/50 hover:bg-primary/5 transition-colors"
        >
          <Camera className="w-8 h-8 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {bn ? 'ছবি তুলুন বা আপলোড করুন' : 'Take or upload a photo'}
          </span>
          <span className="text-xs text-muted-foreground/60">
            {bn ? 'Round 1 ডেমো — ছবি প্রিভিউ ও UI কার্ড দেখাবে' : 'Round 1 Mockup — Shows local image preview & UI diagnosis card'}
          </span>
        </button>
      ) : (
        <div className="relative">
          <img src={preview} alt="Preview" className="w-full h-40 object-cover rounded-xl border" />
          <button
            type="button"
            onClick={removePhoto}
            className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1"
          >
            <X className="w-4 h-4" />
          </button>
          {analyzing && (
            <div className="absolute inset-0 bg-background/70 rounded-xl flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-primary animate-pulse" />
              <span className="text-sm font-medium">{bn ? 'প্রিভিউ বিশ্লেষণ চলছে...' : 'Generating UI preview...'}</span>
            </div>
          )}
        </div>
      )}

      {aiResult?.diagnosis && (
        <div className="rounded-lg p-3 text-sm space-y-1 bg-green-500/10 border border-green-500/30">
          <p className="font-semibold flex items-center gap-1">
            {aiResult.emoji} {bn ? aiResult.title_bn : aiResult.title_en}
          </p>
          <p className="text-muted-foreground">{bn ? aiResult.diagnosis_bn : aiResult.diagnosis_en}</p>
          {aiResult.recommendations_bn && (
            <ul className="list-disc list-inside text-muted-foreground mt-1">
              {(bn ? aiResult.recommendations_bn : aiResult.recommendations_en)?.map((r: string, i: number) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      <input ref={fileRef} type="file" accept="image/*" capture="environment" onChange={handleFileSelect} className="hidden" />
    </div>
  );
}

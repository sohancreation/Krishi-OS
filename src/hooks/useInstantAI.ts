import { toast } from 'sonner';

export async function triggerInstantAI({
  type,
  language,
}: {
  farmId: string;
  type: 'crop_added' | 'livestock_added';
  language: string;
}) {
  const bn = language === 'bn';
  const title =
    type === 'crop_added'
      ? bn
        ? '🌾 প্রোটোটাইপ পরামর্শ: মাটির আর্দ্রতা ও সার সূচি'
        : '🌾 Prototype Suggestion: Moisture & Fertilizer Schedule'
      : bn
        ? '🐄 প্রোটোটাইপ পরামর্শ: সুষম খাদ্য ও টিকা অনুস্মারক'
        : '🐄 Prototype Suggestion: Balanced Feed & Vaccination Reminder';

  const description =
    type === 'crop_added'
      ? bn
        ? 'Round 1 UI ডেমো — ১১ ডিসেম্বরের পর লাইভ Gemini 3 AI দ্বারা স্বয়ংক্রিয় পরামর্শ তৈরি হবে।'
        : 'Round 1 UI Preview — Live Gemini 3 advisories activate in Round 3 (Dec 11).'
      : bn
        ? 'Round 1 UI ডেমো — প্রাণীর বয়স ও প্রজাতি অনুযায়ী লাইভ রেশন সূচি Round 3-এ সক্রিয় হবে।'
        : 'Round 1 UI Preview — Dynamic livestock feed plans activate Dec 11.';

  toast.info(title, { description, duration: 5000 });
}

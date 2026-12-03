import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { usePwaInstall } from "@/hooks/usePwaInstall";
import { Smartphone, CheckCircle2, Sparkles, Share, MoreVertical, PlusSquare } from "lucide-react";
import { toast } from "sonner";

interface InstallAppDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InstallAppDialog({ open, onOpenChange }: InstallAppDialogProps) {
  const { language } = useLanguage();
  const bn = language === "bn";
  const { canInstallPwa, isInstalled, isNative, isIOS, promptPwaInstall } = usePwaInstall();
  const [installing, setInstalling] = useState(false);

  const iconUrl = `${import.meta.env.BASE_URL}icons/icon-192.png`;

  const handleInstallPwa = async () => {
    setInstalling(true);
    try {
      const res = await promptPwaInstall();
      if (res.outcome === "accepted") {
        toast.success(
          bn ? "KrishiOS অ্যাপ ইনস্টল হচ্ছে!" : "Installing KrishiOS app!"
        );
        onOpenChange(false);
      }
    } finally {
      setInstalling(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md rounded-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <img
              src={iconUrl}
              alt="KrishiOS App Icon"
              className="w-12 h-12 rounded-2xl border border-border bg-white p-1 shadow-sm shrink-0"
            />
            <div className="min-w-0 text-left">
              <DialogTitle className="text-lg font-bold">
                {isIOS
                  ? bn
                    ? "KrishiOS iPhone অ্যাপ"
                    : "KrishiOS iPhone App"
                  : bn
                    ? "KrishiOS মোবাইল অ্যাপ"
                    : "KrishiOS Mobile App"}
              </DialogTitle>
              <DialogDescription className="text-xs">
                {bn
                  ? "iPhone ও Android হোম স্ক্রিন থেকে সরাসরি ফসল, AI পরামর্শ ও বাজার দর ব্যবহার করুন"
                  : "Run KrishiOS full-screen from your iPhone or Android home screen"}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-3 mt-1">
          {/* Option 1: Home-Screen App (iOS Safari PWA / Android Chrome PWA) */}
          <div className="rounded-xl border border-primary/25 bg-primary/5 p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-foreground">
                <Sparkles className="w-4 h-4 text-primary shrink-0" />
                <span>
                  {isIOS
                    ? bn
                      ? "iPhone হোম স্ক্রিন অ্যাপ (Safari)"
                      : "iPhone Home Screen App (Safari)"
                    : bn
                      ? "ইনস্ট্যান্ট ওয়েব অ্যাপ (PWA)"
                      : "Instant Web App (PWA)"}
                </span>
              </div>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/15 text-primary shrink-0">
                {isIOS ? "iOS / iPhone" : bn ? "iOS ও Android" : "iOS & Android"}
              </span>
            </div>

            {isNative || isInstalled ? (
              <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  {isNative
                    ? bn
                      ? "আপনি KrishiOS মোবাইল অ্যাপ ব্যবহার করছেন।"
                      : "You are already running the KrishiOS mobile app."
                    : bn
                      ? "KrishiOS ইতোমধ্যে আপনার ডিভাইসে ইনস্টল করা আছে।"
                      : "KrishiOS is already installed on your device."}
                </span>
              </div>
            ) : canInstallPwa ? (
              <>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {bn
                    ? "কোনো ফাইল ডাউনলোড ছাড়াই সরাসরি ফোনের হোম স্ক্রিনে ফুল-স্ক্রিন অ্যাপ হিসেবে ইনস্টল করুন।"
                    : "Install directly onto your phone home screen as a full-screen app with automatic updates."}
                </p>
                <Button
                  onClick={handleInstallPwa}
                  disabled={installing}
                  className="w-full gap-2"
                >
                  <Smartphone className="w-4 h-4" />
                  {bn ? "এখনই অ্যাপ ইনস্টল করুন" : "Install App Now"}
                </Button>
              </>
            ) : isIOS ? (
              <div className="text-xs text-muted-foreground space-y-2">
                <p className="font-medium text-foreground">
                  {bn
                    ? "আপনার iPhone / iPad-এ ৩ ধাপে অ্যাপ হিসেবে ইনস্টল করুন:"
                    : "Install on your iPhone / iPad in 3 quick steps:"}
                </p>
                <ol className="space-y-1.5 list-decimal list-inside">
                  <li className="flex items-start gap-1.5">
                    <span className="font-semibold text-primary shrink-0">১.</span>
                    <span>
                      {bn
                        ? "Safari ব্রাউজারে এই পেজটি খুলে নিচের "
                        : "Open this page in Safari and tap the "}
                      <Share className="inline w-3.5 h-3.5 text-primary mx-0.5 align-text-bottom" />
                      <strong>{bn ? " Share " : " Share "}</strong>
                      {bn ? "বাটনে ট্যাপ করুন।" : "button at the bottom."}
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="font-semibold text-primary shrink-0">২.</span>
                    <span>
                      {bn
                        ? 'নিচে স্ক্রল করে "'
                        : 'Scroll down and tap "'}
                      <PlusSquare className="inline w-3.5 h-3.5 text-primary mx-0.5 align-text-bottom" />
                      <strong>Add to Home Screen</strong>
                      {bn ? '" নির্বাচন করুন।' : '".'}
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="font-semibold text-primary shrink-0">৩.</span>
                    <span>
                      {bn
                        ? 'উপরে "Add" চাপলেই আপনার iPhone-এ ফুল-স্ক্রিন KrishiOS অ্যাপ তৈরি হয়ে যাবে।'
                        : 'Tap "Add" in the top right — KrishiOS launches full-screen from your Home Screen.'}
                    </span>
                  </li>
                </ol>
              </div>
            ) : (
              <div className="text-xs text-muted-foreground space-y-1.5">
                <p className="font-medium text-foreground">
                  {bn ? "মোবাইল ব্রাউজারে ইনস্টল করতে:" : "To install from mobile browser:"}
                </p>
                <p className="flex items-start gap-1.5">
                  <MoreVertical className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>
                    {bn
                      ? 'Android Chrome: ⋮ মেনু -> "Install app" বা "Add to Home screen" চাপুন।'
                      : 'Android Chrome: Open ⋮ menu -> "Install app" or "Add to Home screen".'}
                  </span>
                </p>
                <p className="flex items-start gap-1.5">
                  <Share className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>
                    {bn
                      ? 'iPhone Safari: নিচের Share আইকন -> "Add to Home Screen" চাপুন।'
                      : 'iPhone Safari: Tap Share -> "Add to Home Screen".'}
                  </span>
                </p>
              </div>
            )}
          </div>

          {/* Round 3 Mobile Build Roadmap Note */}
          {!isNative && (
            <div className="rounded-xl border border-border bg-muted/40 p-3.5 text-xs text-muted-foreground">
              <strong className="text-foreground">
                {bn ? "📱 নেটিভ Android APK বিল্ড (Round 3 রোডম্যাপ):" : "📱 Native Android APK Packaging (Round 3 Roadmap):"}
              </strong>{" "}
              {bn
                ? "Aethermind নিয়মাবলি অনুযায়ী Round 1-এ শুধুমাত্র ওয়েব প্রোটোটাইপ সক্রিয় রাখা হয়েছে। ১১-২০ ডিসেম্বর বিল্ড পর্বে Capacitor Android APK যুক্ত হবে।"
                : "Per Aethermind Rulebook, Round 1 presents the static Web/PWA UI prototype. Capacitor native APK builds ship during the Dec 11–20 build window."}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

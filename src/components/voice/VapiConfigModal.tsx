import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useVapiVoice } from '@/contexts/VapiVoiceContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { KeyRound, Sparkles, ExternalLink, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';

export function VapiConfigModal() {
  const { language } = useLanguage();
  const { isConfigOpen, setIsConfigOpen, publicKey, assistantId, saveConfig } = useVapiVoice();
  const bn = language === 'bn';

  const [inputKey, setInputKey] = useState(publicKey);
  const [inputAssistantId, setInputAssistantId] = useState(assistantId);

  useEffect(() => {
    setInputKey(publicKey);
    setInputAssistantId(assistantId);
  }, [publicKey, assistantId, isConfigOpen]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveConfig(inputKey, inputAssistantId);
    setIsConfigOpen(false);
  };

  const isConfigured = !!publicKey.trim();

  return (
    <Dialog open={isConfigOpen} onOpenChange={setIsConfigOpen}>
      <DialogContent className="max-w-md w-full bg-card/95 backdrop-blur-xl border border-border shadow-2xl rounded-3xl p-6">
        <DialogHeader className="text-left space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shadow-inner">
              <KeyRound className="w-6 h-6" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold text-foreground flex items-center gap-2">
                {bn ? 'Vapi ভয়েস সেটিংস' : 'Vapi Voice Settings'}
                {isConfigured ? (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {bn ? 'সংযুক্ত' : 'Connected'}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-600 bg-amber-500/10 px-2 py-0.5 rounded-full">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {bn ? 'প্রয়োজন' : 'Required'}
                  </span>
                )}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                {bn ? 'রিয়েল-টাইম এআই ভয়েস কলের জন্য Vapi ক্রেডেনশিয়াল কনফিগার করুন' : 'Configure Vapi credentials for real-time voice calls'}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSave} className="space-y-4 mt-2">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="vapi-key" className="text-sm font-medium text-foreground">
                {bn ? 'Vapi পাবলিক API কি (Public Key)' : 'Vapi Public API Key'} <span className="text-destructive">*</span>
              </Label>
              <a
                href="https://dashboard.vapi.ai"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-primary hover:underline flex items-center gap-1"
              >
                {bn ? 'কি সংগ্রহ করুন' : 'Get Key'} <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <Input
              id="vapi-key"
              type="text"
              placeholder="e.g. 43a60f9e-..."
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
              className="rounded-xl bg-muted/60 border-border text-foreground text-sm font-mono"
              required
            />
            <p className="text-[11px] text-muted-foreground">
              {bn
                ? 'আপনার Vapi ড্যাশবোর্ড (API Keys > Public Key) থেকে কপি করুন।'
                : 'Copy from your Vapi Dashboard (API Keys > Public Key).'}
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="vapi-assistant" className="text-sm font-medium text-foreground flex items-center justify-between">
              <span>{bn ? 'অ্যাসিস্ট্যান্ট আইডি (Assistant ID - ঐচ্ছিক)' : 'Assistant ID (Optional)'}</span>
              <span className="text-xs text-muted-foreground font-normal">{bn ? 'ডিফল্ট কৃষি মডেল আছে' : 'Has default model'}</span>
            </Label>
            <Input
              id="vapi-assistant"
              type="text"
              placeholder="e.g. 8fa12b9c-..."
              value={inputAssistantId}
              onChange={(e) => setInputAssistantId(e.target.value)}
              className="rounded-xl bg-muted/60 border-border text-foreground text-sm font-mono"
            />
            <p className="text-[11px] text-muted-foreground">
              {bn
                ? 'খালি রাখলে স্বয়ংক্রিয়ভাবে KrishiOS বাংলা/ইংরেজি এআই কৃষি সহকারী মডেল ব্যবহৃত হবে।'
                : 'Leave blank to use the built-in KrishiOS bilingual agricultural AI assistant.'}
            </p>
          </div>

          <div className="rounded-2xl bg-primary/5 border border-primary/20 p-3.5 space-y-2 text-xs text-foreground/80">
            <div className="flex items-center gap-2 font-semibold text-primary">
              <Sparkles className="w-4 h-4" />
              <span>{bn ? 'কীভাবে শুরু করবেন?' : 'Quick Guide'}</span>
            </div>
            <ol className="list-decimal list-inside space-y-1 text-muted-foreground pl-1">
              <li>{bn ? 'vapi.ai এ একটি ফ্রি অ্যাকাউন্ট খুলুন।' : 'Create a free account at vapi.ai'}</li>
              <li>{bn ? 'Dashboard থেকে Public Key কপি করে এখানে পেস্ট করুন।' : 'Copy Public Key from the Dashboard and paste here.'}</li>
              <li>{bn ? 'সংরক্ষণ করে যেকোনো সময় সরাসরি ভয়েস কলে কথা বলুন!' : 'Save and instantly start voice calls!'}</li>
            </ol>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setInputKey('');
                setInputAssistantId('');
              }}
              className="text-xs text-muted-foreground hover:text-destructive"
            >
              {bn ? 'মুছুন' : 'Clear'}
            </Button>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsConfigOpen(false)}
                className="rounded-xl text-xs"
              >
                {bn ? 'বাতিল' : 'Cancel'}
              </Button>
              <Button
                type="submit"
                className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 text-xs px-5 shadow-lg shadow-primary/20"
              >
                <ShieldCheck className="w-4 h-4 mr-1.5" />
                {bn ? 'সংরক্ষণ করুন' : 'Save Settings'}
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

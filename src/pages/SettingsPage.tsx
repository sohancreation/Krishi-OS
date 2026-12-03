import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ChevronRight } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { mockPrototypeState } from '@/data/mockPrototypeStore';
import { useQuery } from '@tanstack/react-query';
import { ProfileDialog } from '@/components/profile/ProfileDialog';
import { EditFarmDialog } from '@/components/farm/EditFarmDialog';
import { useActiveFarm } from '@/hooks/useFarm';
import { useVapiVoice } from '@/contexts/VapiVoiceContext';
import { InstallAppDialog } from '@/components/shared/InstallAppDialog';
import { usePwaInstall } from '@/hooks/usePwaInstall';

interface SettingsPageProps {
  onOpenTutorial?: () => void;
}

export function SettingsPage({ onOpenTutorial }: SettingsPageProps) {
  const { language, setLanguage } = useLanguage();
  const { user } = useAuth();
  const bn = language === 'bn';

  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [farmDialogOpen, setFarmDialogOpen] = useState(false);
  const [installOpen, setInstallOpen] = useState(false);
  const { farm } = useActiveFarm();
  const { setIsConfigOpen } = useVapiVoice();
  const { isNative, isIOS } = usePwaInstall();

  const { data: profile } = useQuery({
    queryKey: ['profile', user?.id],
    queryFn: async () => ({ ...mockPrototypeState.profile }),
    enabled: !!user,
  });

  const settingsGroups = [
    {
      titleBn: 'সাধারণ', titleEn: 'General',
      items: [
        { id: 'language', emoji: '🌐', titleBn: 'ভাষা', titleEn: 'Language', descBn: bn ? 'বাংলা নির্বাচিত' : 'English selected', descEn: 'English selected', action: 'toggle' as const, value: language === 'en' },
        { id: 'notifications', emoji: '🔔', titleBn: 'বিজ্ঞপ্তি', titleEn: 'Notifications', descBn: 'সতর্কতা ও আপডেট পান', descEn: 'Receive alerts and updates', action: 'toggle' as const, value: true },
        { id: 'vapi-voice', emoji: '🎙️', titleBn: 'Vapi এআই ভয়েস প্রিভিউ', titleEn: 'Voice Preview Settings', descBn: 'Round 1 ভয়েস ইন্টারফেস প্রিভিউ কনফিগার করুন', descEn: 'Configure Round 1 voice UI preview', action: 'link' as const },
        ...(onOpenTutorial ? [{ id: 'tutorial', emoji: '🎬', titleBn: 'ধাপে ধাপে অ্যাপ গাইড', titleEn: 'Interactive App Tour', descBn: '১৪ ধাপে সব ফিচার দেখুন', descEn: 'Explore all features in 14 interactive steps', action: 'link' as const }] : []),
        ...(!isNative ? [{ id: 'install-app', emoji: '📱', titleBn: isIOS ? 'iPhone অ্যাপ ইনস্টল (PWA)' : 'ওয়েব অ্যাপ (PWA)', titleEn: isIOS ? 'Install iPhone App (PWA)' : 'Install Web App (PWA)', descBn: 'হোম স্ক্রিনে ওয়েব অ্যাপ ইনস্টল করুন', descEn: 'Install home-screen PWA prototype', action: 'link' as const }] : []),
      ],
    },
    {
      titleBn: 'খামার', titleEn: 'Farm',
      items: [
        { id: 'farm-settings', emoji: '📍', titleBn: 'খামারের অবস্থান', titleEn: 'Farm Location', descBn: farm?.district ? `${farm.district}${farm.upazila ? `, ${farm.upazila}` : ''}` : 'জেলা ও উপজেলা নির্বাচন করুন', descEn: farm?.district ? `${farm.district}${farm.upazila ? `, ${farm.upazila}` : ''}` : 'Select district & upazila', action: 'link' as const },
      ],
    },
    {
      titleBn: 'ডেমো প্রোফাইল', titleEn: 'Demo Profile',
      items: [
        { id: 'profile', emoji: '👤', titleBn: 'প্রোফাইল প্রিভিউ', titleEn: 'Profile Preview', descBn: 'নাম, জেলা এবং বিবরণ সম্পাদনা করুন', descEn: 'Edit demo farmer name, district and details', action: 'link' as const },
      ],
    },
  ];

  return (
    <div className="space-y-6 pb-8">
      <div className="animate-fade-in">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-2">⚙️ {bn ? 'সেটিংস' : 'Settings'}</h1>
        <p className="text-muted-foreground mt-1">{bn ? 'আপনার অ্যাপ কাস্টমাইজ করুন' : 'Customize your app'}</p>
      </div>

      {/* Profile Card */}
      <div className="bg-card rounded-2xl p-5 border border-border animate-fade-in cursor-pointer hover:bg-muted/30 transition-colors" style={{ animationDelay: '100ms' }} onClick={() => setProfileDialogOpen(true)}>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center text-2xl text-primary-foreground font-bold shadow-lg overflow-hidden">
            {profile?.avatar_url ? (
              <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              (profile?.full_name || user?.email || 'U').charAt(0).toUpperCase()
            )}
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground text-lg">{profile?.full_name || (bn ? 'কৃষক' : 'Farmer')}</h3>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
            <p className="text-xs text-primary mt-1">{bn ? 'প্রোফাইল দেখুন ও সম্পাদনা করুন' : 'View & edit demo profile'}</p>
          </div>
        </div>
      </div>

      {settingsGroups.map((group, gi) => (
        <div key={group.titleEn} className="animate-fade-in" style={{ animationDelay: `${(gi + 2) * 100}ms` }}>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3 px-1">{bn ? group.titleBn : group.titleEn}</h2>
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            {group.items.map((item, index) => (
              <div key={item.id} className={cn("flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors cursor-pointer", index !== group.items.length - 1 && "border-b border-border")}
                onClick={() => {
                  if (item.id === 'language') setLanguage(language === 'bn' ? 'en' : 'bn');
                  if (item.id === 'vapi-voice') setIsConfigOpen(true);
                  if (item.id === 'tutorial') onOpenTutorial?.();
                  if (item.id === 'install-app') setInstallOpen(true);
                  if (item.id === 'farm-settings') setFarmDialogOpen(true);
                  if (item.id === 'profile') setProfileDialogOpen(true);
                }}>
                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center"><span className="text-xl">{item.emoji}</span></div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground">{bn ? item.titleBn : item.titleEn}</h4>
                  <p className="text-sm text-muted-foreground">{bn ? item.descBn : item.descEn}</p>
                </div>
                {item.action === 'toggle' ? (
                  <Switch checked={item.id === 'language' ? language === 'en' : item.value}
                    onCheckedChange={() => { if (item.id === 'language') setLanguage(language === 'bn' ? 'en' : 'bn'); }}
                    className="data-[state=checked]:bg-primary" />
                ) : <ChevronRight className="w-5 h-5 text-muted-foreground" />}
              </div>
            ))}
          </div>
        </div>
      ))}

      <ProfileDialog open={profileDialogOpen} onOpenChange={setProfileDialogOpen} />
      <EditFarmDialog open={farmDialogOpen} onOpenChange={setFarmDialogOpen} farm={farm} />
      <InstallAppDialog open={installOpen} onOpenChange={setInstallOpen} />

      <p className="text-center text-xs text-muted-foreground">KrishiOS Round 1 Prototype • {bn ? 'লগইন ছাড়াই সরাসরি ব্যবহারযোগ্য' : 'Open Demo Mode — No Login Required'}</p>
    </div>
  );
}

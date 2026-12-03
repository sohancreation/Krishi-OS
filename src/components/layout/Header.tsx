import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Bell, Search, Mic, MicOff, Globe, User, LogOut, X, Trash2, ArrowLeft, Phone, PhoneCall } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useVapiVoice } from '@/contexts/VapiVoiceContext';
import { useQueryClient } from '@tanstack/react-query';
import { useAlerts, useDeleteAlert, useDeleteAllAlerts, useMarkAlertRead } from '@/hooks/useAlerts';
import { mockPrototypeState } from '@/data/mockPrototypeStore';
import { useNavigation } from '@/contexts/NavigationContext';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { toast } from 'sonner';
import { useGlobalSearch } from '@/hooks/useGlobalSearch';
import { SearchDropdown } from '@/components/layout/SearchDropdown';

export function Header() {
  const queryClient = useQueryClient();
  const { language, setLanguage, t } = useLanguage();
  const bn = language === 'bn';
  const { user } = useAuth();
  const { navigateTo, goBack, currentPage } = useNavigation();
  const { isCallActive, openModal, startCall } = useVapiVoice();
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const { results, hasQuery } = useGlobalSearch(searchQuery);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Cleanup speech recognition on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
    };
  }, []);
  const { signOut } = useAuth();
  const deleteAlert = useDeleteAlert();
  const deleteAllAlerts = useDeleteAllAlerts();
  const markAlertRead = useMarkAlertRead();
  const { data: alerts = [] } = useAlerts();
  const profile = mockPrototypeState.profile;

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setShowResults(false);
    }
  };

  const handleVoiceSearch = () => {
    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
      setIsListening(false);
      return;
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      toast.error(
        bn
          ? 'আপনার ব্রাউজারে ভয়েস সার্চ সমর্থিত নয়'
          : 'Voice search is not supported in this browser'
      );
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.lang = bn ? 'bn-BD' : 'en-US';
      recognition.continuous = false;
      recognition.interimResults = true;

      recognition.onstart = () => {
        setIsListening(true);
        toast.info(bn ? '🎙️ শুনছি... বলুন (যেমন: ধান, আলু, আবহাওয়া)' : '🎙️ Listening... speak now');
      };

      recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        if (transcript) {
          setSearchQuery(transcript);
          setShowResults(true);
        }
      };

      recognition.onerror = (event: any) => {
        setIsListening(false);
        if (event.error !== 'no-speech' && event.error !== 'aborted') {
          toast.error(
            bn
              ? `ভয়েস ত্রুটি: ${event.error === 'not-allowed' ? 'মাইক্রোফোন অনুমতি দিন' : 'শনাক্ত করা যায়নি'}`
              : `Voice error: ${event.error}`
          );
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err: any) {
      setIsListening(false);
      toast.error(bn ? 'ভয়েস সার্চ শুরু করা যায়নি' : 'Could not start voice search');
    }
  };

  const handleLogout = async () => {
    await signOut();
    toast.success(language === 'bn' ? 'ডেমো সেশন লগ আউট হয়েছে' : 'Signed out of demo preview');
  };

  const unreadAlerts = alerts.filter((a) => !a.is_read).length;

  const markAllRead = async () => {
    const unread = alerts.filter((a) => !a.is_read);
    if (unread.length === 0) return;
    await Promise.all(unread.map((a) => markAlertRead.mutateAsync(a.id)));
  };

  const deleteNotification = async (id: string) => {
    await deleteAlert.mutateAsync(id);
  };

  const deleteAllNotifications = async () => {
    if (alerts.length === 0) return;
    await deleteAllAlerts.mutateAsync();
  };

  return (
    <header className="bg-card border-b border-border px-4 lg:px-6 py-4 sticky top-0 lg:top-0 mt-14 lg:mt-0 z-30">
      <div className="flex items-center justify-between gap-4">
        {/* Back Button */}
        {currentPage !== 'dashboard' && (
          <button
            onClick={goBack}
            className="p-2.5 rounded-xl bg-muted hover:bg-muted/80 transition-colors touch-target flex-shrink-0"
            title={language === 'bn' ? 'পিছনে যান' : 'Go back'}
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
        )}
        <div className="flex-1 max-w-xl relative" ref={searchRef}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder={t('common.search')}
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setShowResults(true); }}
              onFocus={() => setShowResults(true)}
              onKeyDown={handleSearch}
              className="w-full pl-10 pr-12 py-3 rounded-xl bg-muted border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => { setSearchQuery(''); setShowResults(false); }}
                className="absolute right-10 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors"
                title={bn ? 'মুছে ফেলুন' : 'Clear search'}
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={handleVoiceSearch}
              className={cn(
                "absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-all touch-target flex items-center justify-center",
                isListening
                  ? "bg-destructive text-white animate-pulse shadow-md scale-105"
                  : "bg-primary/10 text-primary hover:bg-primary/20 active:scale-95"
              )}
              title={
                isListening
                  ? (bn ? 'রেকর্ডিং বন্ধ করুন' : 'Stop voice recording')
                  : (bn ? 'ভয়েস সার্চ (মুখে বলুন)' : 'Voice search (speak now)')
              }
            >
              {isListening ? (
                <MicOff className="w-4 h-4 text-white" />
              ) : (
                <Mic className="w-4 h-4" />
              )}
            </button>
          </div>
          {showResults && <SearchDropdown results={results} hasQuery={hasQuery} language={language} onSelect={() => { setShowResults(false); setSearchQuery(''); }} />}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Language Toggle */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-muted">
            <Globe className="w-4 h-4 text-muted-foreground" />
            <span className={cn(
              "text-sm font-medium transition-colors",
              language === 'bn' ? 'text-primary' : 'text-muted-foreground'
            )}>
              বাং
            </span>
            <Switch
              checked={language === 'en'}
              onCheckedChange={(checked) => setLanguage(checked ? 'en' : 'bn')}
              className="data-[state=checked]:bg-primary"
            />
            <span className={cn(
              "text-sm font-medium transition-colors",
              language === 'en' ? 'text-primary' : 'text-muted-foreground'
            )}>
              EN
            </span>
          </div>

          {/* Vapi Voice Call Header Button */}
          <button
            onClick={() => {
              if (isCallActive) {
                openModal();
              } else {
                startCall();
              }
            }}
            className={cn(
              "relative p-3 rounded-xl transition-all touch-target flex items-center justify-center",
              isCallActive
                ? "bg-emerald-500/15 text-emerald-600 border border-emerald-500/30 shadow-sm"
                : "bg-muted hover:bg-muted/80 text-foreground"
            )}
            title={bn ? (isCallActive ? 'চলমান ভয়েস কল দেখুন' : 'কৃষি এআই ভয়েস কল') : (isCallActive ? 'View Active Call' : 'Krishi AI Voice Call')}
          >
            {isCallActive ? (
              <PhoneCall className="w-5 h-5 text-emerald-600 animate-pulse" />
            ) : (
              <Phone className="w-5 h-5" />
            )}
            {isCallActive && (
              <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            )}
          </button>

          {/* Notifications */}
          <Popover onOpenChange={(open) => { if (open) markAllRead(); }}>
            <PopoverTrigger asChild>
              <button className="relative p-3 rounded-xl bg-muted hover:bg-muted/80 transition-colors touch-target">
                <Bell className="w-5 h-5 text-foreground" />
                {unreadAlerts > 0 && (
                  <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-destructive text-white text-xs flex items-center justify-center font-bold animate-pulse">
                    {unreadAlerts}
                  </span>
                )}
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0" align="end">
              <div className="max-h-96 overflow-y-auto">
                <div className="p-4 border-b border-border flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">
                    {language === 'bn' ? 'সতর্কতা' : 'Alerts'}
                  </h3>
                  {alerts.length > 0 && (
                    <button
                      onClick={deleteAllNotifications}
                      className="text-xs flex items-center gap-1 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                      {language === 'bn' ? 'সব মুছুন' : 'Clear all'}
                    </button>
                  )}
                </div>
                {alerts.length === 0 ? (
                  <div className="p-4 text-center text-muted-foreground text-sm">
                    {language === 'bn' ? 'কোনো সতর্কতা নেই' : 'No alerts'}
                  </div>
                ) : (
                  <div className="divide-y divide-border">
                    {alerts.map((alert) => (
                      <div key={alert.id} className="p-4 hover:bg-muted/50 transition-colors flex items-start gap-2 group">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm text-foreground">
                            {alert.title_bn || alert.alert_type}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {alert.message_bn || alert.alert_type}
                          </p>
                        </div>
                        <button
                          onClick={() => deleteNotification(alert.id)}
                          className="flex-shrink-0 p-1 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all"
                          title={language === 'bn' ? 'মুছুন' : 'Delete'}
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </PopoverContent>
          </Popover>

          {/* Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold shadow-lg hover:shadow-glow-primary transition-shadow touch-target overflow-hidden">
                {(profile as any)?.avatar_url ? (
                  <img src={(profile as any).avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  (profile?.full_name || user?.email || 'U').charAt(0).toUpperCase()
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <div className="px-4 py-2 border-b border-border">
                <p className="font-medium text-sm text-foreground">
                  {profile?.full_name || (language === 'bn' ? 'কৃষক' : 'Farmer')}
                </p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
              </div>
              <DropdownMenuItem
                onClick={() => navigateTo('settings')}
                className="flex items-center gap-2"
              >
                <User className="w-4 h-4" />
                <span>{language === 'bn' ? 'প্রোফাইল সেটিংস' : 'Profile Settings'}</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleLogout}
                className="flex items-center gap-2 text-destructive focus:text-destructive"
              >
                <LogOut className="w-4 h-4" />
                <span>{language === 'bn' ? 'লগ আউট' : 'Log Out'}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

import { useState, useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Camera, Loader2, Save } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DISTRICTS, DISTRICTS_UPAZILAS } from '@/data/bangladeshLocations';
import { mockPrototypeState } from '@/data/mockPrototypeStore';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProfileDialog({ open, onOpenChange }: Props) {
  const { language } = useLanguage();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const bn = language === 'bn';
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    full_name: mockPrototypeState.profile.full_name,
    phone: mockPrototypeState.profile.phone,
    email: mockPrototypeState.profile.email,
    district: mockPrototypeState.profile.district,
    upazila: mockPrototypeState.profile.upazila,
  });

  const { data: profile, isLoading } = useQuery({
    queryKey: ['profile', user?.id],
    queryFn: async () => ({ ...mockPrototypeState.profile }),
    enabled: !!user && open,
  });

  const prevProfileId = useRef<string | null>(null);
  if (profile && profile.id !== prevProfileId.current) {
    prevProfileId.current = profile.id;
    setForm({
      full_name: profile.full_name || '',
      phone: profile.phone || '',
      email: profile.email || user?.email || '',
      district: profile.district || '',
      upazila: profile.upazila || '',
    });
  }

  const avatarUrl = profile?.avatar_url;

  const updateProfile = useMutation({
    mutationFn: async (updates: Record<string, any>) => {
      Object.assign(mockPrototypeState.profile, updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      queryClient.invalidateQueries({ queryKey: ['farms'] });
      queryClient.invalidateQueries({ queryKey: ['weather'] });
      toast.success(bn ? 'প্রোফাইল আপডেট হয়েছে (Round 1 ডেমো)' : 'Profile updated (Round 1 preview)');
      onOpenChange(false);
    },
  });

  const handleSave = () => {
    updateProfile.mutate({
      full_name: form.full_name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      district: form.district,
      upazila: form.upazila,
    });
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error(bn ? 'শুধুমাত্র ছবি আপলোড করুন' : 'Please upload an image');
      return;
    }
    setUploading(true);
    const reader = new FileReader();
    reader.onload = () => {
      mockPrototypeState.profile.avatar_url = reader.result as string;
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      toast.success(bn ? 'ছবি আপলোড হয়েছে (প্রিভিউ)' : 'Preview avatar updated');
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const upazilas = form.district ? DISTRICTS_UPAZILAS[form.district] || [] : [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">👤 {bn ? 'প্রোফাইল' : 'Profile'}</DialogTitle>
        </DialogHeader>
        {isLoading ? (
          <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col items-center gap-3">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center overflow-hidden">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-3xl font-bold text-primary">
                      {(form.full_name || 'U').charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md hover:bg-primary/90"
                >
                  {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Camera className="w-4 h-4" />}
                </button>
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
              </div>
              <p className="text-xs text-muted-foreground">{bn ? 'ছবি পরিবর্তন করতে ক্যামেরায় ক্লিক করুন' : 'Click camera icon to preview avatar'}</p>
            </div>

            <div className="space-y-3">
              <div>
                <Label>{bn ? 'নাম' : 'Full Name'}</Label>
                <Input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
              </div>
              <div>
                <Label>{bn ? 'ফোন নম্বর' : 'Phone'}</Label>
                <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div>
                <Label>{bn ? 'ইমেইল' : 'Email'}</Label>
                <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div>
                <Label>{bn ? 'জেলা' : 'District'}</Label>
                <Select value={form.district} onValueChange={(v) => setForm({ ...form, district: v, upazila: '' })}>
                  <SelectTrigger><SelectValue placeholder={bn ? 'জেলা নির্বাচন' : 'Select district'} /></SelectTrigger>
                  <SelectContent>
                    {DISTRICTS.map((d) => (
                      <SelectItem key={d} value={d}>{d}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {upazilas.length > 0 && (
                <div>
                  <Label>{bn ? 'উপজেলা' : 'Upazila'}</Label>
                  <Select value={form.upazila} onValueChange={(v) => setForm({ ...form, upazila: v })}>
                    <SelectTrigger><SelectValue placeholder={bn ? 'উপজেলা নির্বাচন' : 'Select upazila'} /></SelectTrigger>
                    <SelectContent>
                      {upazilas.map((u) => (
                        <SelectItem key={u} value={u}>{u}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            <Button onClick={handleSave} disabled={updateProfile.isPending} className="w-full gap-2">
              {updateProfile.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {bn ? 'সংরক্ষণ করুন' : 'Save Changes'}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mockPrototypeState, MOCK_DAILY_USAGE } from '@/data/mockPrototypeStore';

export interface SubscriptionStatus {
  plan: string;
  isTrialActive: boolean;
  isPremium: boolean;
  isFree: boolean;
  trialDaysLeft: number;
  expiresAt: string | null;
}

export interface DailyUsage {
  voice_count: number;
  image_count: number;
  question_count: number;
  last_subscription_reminder: string | null;
}

const FREE_LIMITS = {
  voice: 5,
  images: 3,
  questions: 10,
  crops: 10,
  livestock: 10,
  fishPonds: 5,
};

const PREMIUM_LIMITS = {
  voice: 20,
  images: 10,
  questions: 20,
};

let trialExpires: string = (() => {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  return d.toISOString();
})();

export function useSubscriptionStatus() {
  return useQuery({
    queryKey: ['subscription'],
    queryFn: async (): Promise<SubscriptionStatus> => ({
      plan: 'trial',
      isTrialActive: true,
      isPremium: false,
      isFree: false,
      trialDaysLeft: 14,
      expiresAt: trialExpires,
    }),
  });
}

export function useDailyUsage() {
  return useQuery({
    queryKey: ['daily_usage'],
    queryFn: async (): Promise<DailyUsage> => ({ ...MOCK_DAILY_USAGE }),
  });
}

export function useIncrementUsage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (type: 'voice' | 'image' | 'question') => {
      if (type === 'voice') MOCK_DAILY_USAGE.voice_count += 1;
      else if (type === 'image') MOCK_DAILY_USAGE.image_count += 1;
      else MOCK_DAILY_USAGE.question_count += 1;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['daily_usage'] }),
  });
}

export function useMarkSubscriptionReminder() {
  return useMutation({
    mutationFn: async () => {
      MOCK_DAILY_USAGE.last_subscription_reminder = new Date().toISOString().split('T')[0];
    },
  });
}

export function useCanPerformAction() {
  const { data: sub } = useSubscriptionStatus();
  const { data: usage } = useDailyUsage();
  const u = usage || MOCK_DAILY_USAGE;

  return {
    canVoice: u.voice_count < PREMIUM_LIMITS.voice,
    canImage: u.image_count < PREMIUM_LIMITS.images,
    canQuestion: u.question_count < PREMIUM_LIMITS.questions,
    canAddCrop: () => true,
    canAddLivestock: () => true,
    canAddFishPond: () => true,
    showAIAlerts: true,
    isFree: false,
    limits: { ...PREMIUM_LIMITS, crops: Infinity, livestock: Infinity, fishPonds: Infinity },
    usage: u,
    sub: sub || { plan: 'trial', isTrialActive: true, isPremium: false, isFree: false, trialDaysLeft: 14, expiresAt: trialExpires },
    _farmId: mockPrototypeState.farms[0]?.id,
  };
}

export { FREE_LIMITS, PREMIUM_LIMITS };

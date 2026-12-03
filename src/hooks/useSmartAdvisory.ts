import { useQuery } from '@tanstack/react-query';
import { MOCK_RECOMMENDATIONS } from '@/data/mockPrototypeStore';
import { useAuth } from '@/contexts/AuthContext';

export interface AIRecommendation {
  type: string;
  emoji: string;
  title_bn: string;
  title_en: string;
  description_bn: string;
  description_en: string;
  explanation_bn: string;
  explanation_en?: string;
  action_steps_bn: string[];
  urgency: string;
  confidence: number;
  priority: 'high' | 'medium' | 'low';
}

export function useSmartAdvisory(farmId: string | undefined) {
  const { user } = useAuth();
  return useQuery<{ recommendations: AIRecommendation[]; weather: any }>({
    queryKey: ['smart-advisory', farmId],
    queryFn: async () => ({
      recommendations: MOCK_RECOMMENDATIONS,
      weather: null,
    }),
    enabled: !!user && !!farmId,
    staleTime: 15 * 60 * 1000,
  });
}

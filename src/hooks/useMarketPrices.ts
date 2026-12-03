import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mockPrototypeState } from '@/data/mockPrototypeStore';

export function useMarketPrices() {
  return useQuery({
    queryKey: ['market-prices'],
    queryFn: async () => [...mockPrototypeState.marketPrices],
  });
}

export function useRefreshMarketPrices() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      return mockPrototypeState.marketPrices;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['market-prices'] });
    },
  });
}

export function useEssentialPrices() {
  return useQuery({
    queryKey: ['essential-prices'],
    queryFn: async () => ({} as Record<string, number>),
    staleTime: 1000 * 60 * 60,
  });
}

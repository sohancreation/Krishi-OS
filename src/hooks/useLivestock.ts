import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mockPrototypeState, nextMockId, type MockLivestock } from '@/data/mockPrototypeStore';

export function useLivestock(farmId: string | undefined) {
  return useQuery({
    queryKey: ['livestock', farmId],
    queryFn: async () => mockPrototypeState.livestock.filter((l) => !farmId || l.farm_id === farmId),
    enabled: !!farmId,
  });
}

export function useAddLivestock() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (item: Partial<MockLivestock> & { farm_id: string; animal_type: string }) => {
      const created: MockLivestock = {
        id: nextMockId('live'),
        breed: null,
        count: 1,
        age_group: null,
        feed_cost: 0,
        medicine_cost: 0,
        daily_production_amount: 0,
        daily_production_unit: null,
        last_illness_date: null,
        vaccination_history: [],
        production_data: {},
        created_at: new Date().toISOString(),
        ...item,
      };
      mockPrototypeState.livestock.unshift(created);
      return created;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['livestock'] });
      queryClient.invalidateQueries({ queryKey: ['search-livestock'] });
    },
  });
}

export function useDeleteLivestock() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      mockPrototypeState.livestock = mockPrototypeState.livestock.filter((l) => l.id !== id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['livestock'] });
      queryClient.invalidateQueries({ queryKey: ['search-livestock'] });
    },
  });
}

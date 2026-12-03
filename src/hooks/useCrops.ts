import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mockPrototypeState, nextMockId, type MockCrop } from '@/data/mockPrototypeStore';

export function useCrops(farmId: string | undefined) {
  return useQuery({
    queryKey: ['crops', farmId],
    queryFn: async () => mockPrototypeState.crops.filter((c) => !farmId || c.farm_id === farmId),
    enabled: !!farmId,
  });
}

export function useAddCrop() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (crop: Partial<MockCrop> & { farm_id: string; name: string }) => {
      const created: MockCrop = {
        id: nextMockId('crop'),
        variety: null,
        land_size: null,
        land_unit: 'bigha',
        planting_date: null,
        growth_stage: 'seedling',
        health_status: 'healthy',
        irrigation_method: null,
        estimated_harvest: null,
        fertilizer_usage: null,
        last_irrigation_date: null,
        last_fertilizer_date: null,
        soil_type: null,
        created_at: new Date().toISOString(),
        ...crop,
      };
      mockPrototypeState.crops.unshift(created);
      return created;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['crops'] });
      queryClient.invalidateQueries({ queryKey: ['search-crops'] });
    },
  });
}

export function useDeleteCrop() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      mockPrototypeState.crops = mockPrototypeState.crops.filter((c) => c.id !== id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['crops'] });
      queryClient.invalidateQueries({ queryKey: ['search-crops'] });
    },
  });
}

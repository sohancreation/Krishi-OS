import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mockPrototypeState, nextMockId, type MockHarvestRecord } from '@/data/mockPrototypeStore';

export type HarvestRecord = MockHarvestRecord;

export function useHarvestRecords(farmId: string | undefined) {
  return useQuery({
    queryKey: ['harvest_records', farmId],
    queryFn: async () =>
      mockPrototypeState.harvestRecords.filter((h) => !farmId || h.farm_id === farmId),
    enabled: !!farmId,
  });
}

export function useAddHarvestRecord() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (record: Omit<HarvestRecord, 'id' | 'created_at' | 'updated_at'>) => {
      const now = new Date().toISOString();
      const created: HarvestRecord = {
        id: nextMockId('harv'),
        created_at: now,
        updated_at: now,
        ...record,
      };
      mockPrototypeState.harvestRecords.unshift(created);
      return created;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['harvest_records'] }),
  });
}

export function useDeleteHarvestRecord() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      mockPrototypeState.harvestRecords = mockPrototypeState.harvestRecords.filter((h) => h.id !== id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['harvest_records'] }),
  });
}

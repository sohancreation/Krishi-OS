import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  mockPrototypeState,
  nextMockId,
  type MockFishPond,
  type MockFishLog,
} from '@/data/mockPrototypeStore';

export type FishPond = MockFishPond;
export type FishProductionLog = MockFishLog;

export function useFishPonds(farmId: string | undefined) {
  return useQuery<FishPond[]>({
    queryKey: ['fish-ponds', farmId],
    queryFn: async () =>
      mockPrototypeState.fishPonds
        .filter((p) => !farmId || p.farm_id === farmId)
        .sort((a, b) => a.pond_number - b.pond_number),
    enabled: !!farmId,
  });
}

export function useAddFishPond() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (pond: Partial<FishPond> & { farm_id: string }) => {
      const now = new Date().toISOString();
      const created: FishPond = {
        id: nextMockId('pond'),
        pond_number: mockPrototypeState.fishPonds.length + 1,
        area_decimal: 20,
        depth_feet: 5,
        water_source: 'deep_tubewell',
        fish_species: ['রুই'],
        stocking_date: null,
        fingerling_count: 1000,
        fingerling_cost: 0,
        daily_feed_amount: 5,
        feed_cost: 0,
        current_avg_weight_g: 250,
        expected_sale_date: null,
        status: 'active',
        notes: null,
        created_at: now,
        updated_at: now,
        ...pond,
      };
      mockPrototypeState.fishPonds.push(created);
      return created;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['fish-ponds'] }),
  });
}

export function useUpdateFishPond() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<FishPond> & { id: string }) => {
      const idx = mockPrototypeState.fishPonds.findIndex((p) => p.id === id);
      if (idx >= 0) {
        mockPrototypeState.fishPonds[idx] = {
          ...mockPrototypeState.fishPonds[idx],
          ...updates,
          updated_at: new Date().toISOString(),
        };
      }
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['fish-ponds'] }),
  });
}

export function useDeleteFishPond() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      mockPrototypeState.fishPonds = mockPrototypeState.fishPonds.filter((p) => p.id !== id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['fish-ponds'] }),
  });
}

export function useFishProductionLogs(farmId: string | undefined) {
  return useQuery<FishProductionLog[]>({
    queryKey: ['fish-production-logs', farmId],
    queryFn: async () =>
      mockPrototypeState.fishLogs.filter((l) => !farmId || l.farm_id === farmId),
    enabled: !!farmId,
  });
}

export function useAddFishProductionLog() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (log: Partial<FishProductionLog> & { farm_id: string }) => {
      const created: FishProductionLog = {
        id: nextMockId('flog'),
        pond_id: null,
        log_date: new Date().toISOString().split('T')[0],
        avg_weight_g: 0,
        mortality_count: 0,
        feed_amount_kg: 0,
        feed_cost: 0,
        medicine_cost: 0,
        water_quality_notes: null,
        notes: null,
        created_at: new Date().toISOString(),
        ...log,
      };
      mockPrototypeState.fishLogs.unshift(created);
      return created;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['fish-production-logs'] }),
  });
}

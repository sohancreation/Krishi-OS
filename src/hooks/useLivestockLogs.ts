import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mockPrototypeState, nextMockId, type MockLivestockLog } from '@/data/mockPrototypeStore';

export type LivestockLog = MockLivestockLog;

export function useLivestockLogs(farmId: string | undefined) {
  return useQuery({
    queryKey: ['livestock_logs', farmId],
    queryFn: async () =>
      mockPrototypeState.livestockLogs.filter((l) => !farmId || l.farm_id === farmId),
    enabled: !!farmId,
  });
}

export function useAddLivestockLog() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (log: Omit<LivestockLog, 'id' | 'created_at'>) => {
      const created: LivestockLog = {
        id: nextMockId('llog'),
        created_at: new Date().toISOString(),
        ...log,
      };
      mockPrototypeState.livestockLogs.unshift(created);
      return created;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['livestock_logs'] }),
  });
}

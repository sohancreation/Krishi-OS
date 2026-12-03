import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mockPrototypeState, nextMockId, type MockFarm } from '@/data/mockPrototypeStore';

export function useFarms() {
  return useQuery({
    queryKey: ['farms'],
    queryFn: async () => [...mockPrototypeState.farms],
  });
}

export function useActiveFarm() {
  const { data: farms, ...rest } = useFarms();
  return { farm: farms?.[0] ?? null, farms, ...rest };
}

export function useCreateFarm() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (farm: { name: string; type: string; district?: string; upazila?: string }) => {
      const created: MockFarm = {
        id: nextMockId('farm'),
        user_id: mockPrototypeState.profile.user_id,
        name: farm.name,
        type: farm.type,
        district: farm.district || null,
        upazila: farm.upazila || null,
        created_at: new Date().toISOString(),
      };
      mockPrototypeState.farms.push(created);
      return created;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['farms'] }),
  });
}

export function useUpdateFarm() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: string; name?: string; type?: string; district?: string; upazila?: string }) => {
      const idx = mockPrototypeState.farms.findIndex((f) => f.id === id);
      if (idx >= 0) {
        mockPrototypeState.farms[idx] = { ...mockPrototypeState.farms[idx], ...updates };
        return mockPrototypeState.farms[idx];
      }
      return mockPrototypeState.farms[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['farms'] });
      queryClient.invalidateQueries({ queryKey: ['weather'] });
    },
  });
}

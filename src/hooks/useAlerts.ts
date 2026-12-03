import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mockPrototypeState } from '@/data/mockPrototypeStore';
import { useAuth } from '@/contexts/AuthContext';

export function useAlerts() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['alerts', user?.id],
    queryFn: async () => [...mockPrototypeState.alerts],
    enabled: !!user,
  });
}

export function useDeleteAlert() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      mockPrototypeState.alerts = mockPrototypeState.alerts.filter((a) => a.id !== id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['alerts'] }),
  });
}

export function useDeleteAllAlerts() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      mockPrototypeState.alerts = [];
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['alerts'] }),
  });
}

export function useMarkAlertRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const a = mockPrototypeState.alerts.find((x) => x.id === id);
      if (a) a.is_read = true;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['alerts'] }),
  });
}

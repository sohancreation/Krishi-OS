import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mockPrototypeState, nextMockId, type MockFarmTask } from '@/data/mockPrototypeStore';

export function useFarmTasks(farmId: string | undefined) {
  return useQuery({
    queryKey: ['farm_tasks', farmId],
    queryFn: async () =>
      [...mockPrototypeState.tasks]
        .filter((t) => !farmId || t.farm_id === farmId)
        .sort((a, b) => a.due_date.localeCompare(b.due_date)),
    enabled: !!farmId,
  });
}

export function useAddFarmTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (task: Partial<MockFarmTask> & { farm_id: string; title: string; due_date: string }) => {
      const created: MockFarmTask = {
        id: nextMockId('task'),
        priority: 'medium',
        task_type: 'manual',
        source: 'manual',
        is_completed: false,
        created_at: new Date().toISOString(),
        ...task,
      };
      mockPrototypeState.tasks.push(created);
      return created;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['farm_tasks'] });
      qc.invalidateQueries({ queryKey: ['search-tasks'] });
    },
  });
}

export function useToggleTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, is_completed }: { id: string; is_completed: boolean }) => {
      const item = mockPrototypeState.tasks.find((t) => t.id === id);
      if (item) item.is_completed = is_completed;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['farm_tasks'] }),
  });
}

export function useDeleteFarmTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      mockPrototypeState.tasks = mockPrototypeState.tasks.filter((t) => t.id !== id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['farm_tasks'] });
      qc.invalidateQueries({ queryKey: ['search-tasks'] });
    },
  });
}

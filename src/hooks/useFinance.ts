import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mockPrototypeState, nextMockId, type MockTransaction } from '@/data/mockPrototypeStore';

export function useFinanceTransactions(farmId: string | undefined) {
  return useQuery({
    queryKey: ['finance', farmId],
    queryFn: async () =>
      [...mockPrototypeState.transactions]
        .filter((t) => !farmId || t.farm_id === farmId)
        .sort((a, b) => b.transaction_date.localeCompare(a.transaction_date)),
    enabled: !!farmId,
  });
}

export function useFinanceSummary(farmId: string | undefined) {
  const { data: transactions } = useFinanceTransactions(farmId);

  const revenue = transactions?.filter((t) => t.type === 'revenue').reduce((sum, t) => sum + Number(t.amount), 0) ?? 0;
  const expenses = transactions?.filter((t) => t.type === 'expense').reduce((sum, t) => sum + Number(t.amount), 0) ?? 0;
  const profit = revenue - expenses;

  return { revenue, expenses, profit, transactions };
}

export function useAddTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (tx: Omit<MockTransaction, 'id' | 'created_at'>) => {
      const created: MockTransaction = {
        id: nextMockId('tx'),
        created_at: new Date().toISOString(),
        ...tx,
      };
      mockPrototypeState.transactions.unshift(created);
      return created;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['finance'] }),
  });
}

export function useDeleteTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      mockPrototypeState.transactions = mockPrototypeState.transactions.filter((t) => t.id !== id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['finance'] }),
  });
}

import apiClient from '@/shared/lib/axiosClient';
import { useQuery } from '@tanstack/react-query';

export const useTotaysFoodEntries = () => {
  // TODO: Hook should use React query hook.

  const { data, isLoading, error } = useQuery({
    queryKey: ['food-entries'],
    queryFn: () => apiClient.get('/meal-entry').then((res) => res.data),
  });
  return { data, isLoading, error };
};

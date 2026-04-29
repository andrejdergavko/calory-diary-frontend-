import { ROUTES } from '@/shared/api/routes';
import apiClient from '@/shared/lib/axiosClient';
import { useQuery } from '@tanstack/react-query';

export const TODAYS_FOOD_ENTRIES_QUERY_KEY = 'TODAYS_FOOD_ENTRIES';

export interface TodaysFoodEntriesResponse {
  id: number;
  mealId: number;
  name: string;
  weight: number;
  proteinPer100g: number;
  fatPer100g: number;
  carbsPer100g: number;
  createdAt: string;
}

export const useTodaysFoodEntries = () => {
  return useQuery({
    queryKey: [TODAYS_FOOD_ENTRIES_QUERY_KEY],
    queryFn: async () => {
      const response = await apiClient.get(ROUTES.getTodaysFoodEntries());

      if (response.status !== 200) {
        throw new Error('Failed to get todays food entries');
      }

      return response.data as TodaysFoodEntriesResponse[];
    },
  });
};

import { FoodData } from '@/pages/home/components/DiaryTable/types';
import { ROUTES } from '@/shared/api/routes';
import apiClient from '@/shared/lib/axiosClient';
import { useMutation } from '@tanstack/react-query';
import { TODAYS_FOOD_ENTRIES_QUERY_KEY } from './useTodaysFoodEntries';
import { queryClient } from '@/shared/lib/query-client';
import { GET_MACRO_TARGETS_QUERY_KEY } from '@/modules/macro-targets/hooks/useMacroTargets';

export const useEditFoodEntry = (onSuccess?: () => void) => {
  return useMutation({
    mutationFn: async (payload: FoodData) => {
      try {
        const response = await apiClient.put(
          ROUTES.updateFoodEntry(payload.id),
          payload,
        );

        if (![200, 204].includes(response.status)) {
          throw new Error('Failed to edit food entry');
        }

        return response.data;
      } catch (error) {
        console.error(error);
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: [TODAYS_FOOD_ENTRIES_QUERY_KEY],
      });
      await queryClient.invalidateQueries({
        queryKey: [GET_MACRO_TARGETS_QUERY_KEY],
      });
      onSuccess?.();
    },
  });
};

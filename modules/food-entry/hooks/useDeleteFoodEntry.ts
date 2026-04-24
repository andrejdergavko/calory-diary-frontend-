import { ROUTES } from '@/shared/api/routes';
import apiClient from '@/shared/lib/axiosClient';
import { useMutation } from '@tanstack/react-query';
import { TODAYS_FOOD_ENTRIES_QUERY_KEY } from './useTotaysFoodEntries';
import { queryClient } from '@/shared/lib/query-client';
import { requestTotalCaloriesWidgetRefresh } from '@/modules/widget/total-calories-widget/helpers';

export const DELETE_FOOD_ENTRY_QUERY_KEY = 'DELETE_FOOD_ENTRY';

export const useDeleteFoodEntry = (onSuccess?: () => void) => {
  return useMutation({
    mutationKey: [DELETE_FOOD_ENTRY_QUERY_KEY],
    mutationFn: async (id: number) => {
      const response = await apiClient.delete(ROUTES.deleteFoodEntry(id));

      if (![200, 204].includes(response.status)) {
        throw new Error('Failed to delete food entry');
      }

      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [TODAYS_FOOD_ENTRIES_QUERY_KEY],
      });
      onSuccess?.();
      void requestTotalCaloriesWidgetRefresh();
    },
  });
};

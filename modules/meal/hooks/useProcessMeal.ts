import { queryClient } from '@/shared/lib/query-client';
import { TODAYS_FOOD_ENTRIES_QUERY_KEY } from '@/modules/food-entry/hooks/useTodaysFoodEntries';
import { ROUTES } from '@/shared/api/routes';
import apiClient from '@/shared/lib/axiosClient';
import { useMutation } from '@tanstack/react-query';
import { requestTotalCaloriesWidgetRefresh } from '@/modules/widget/total-calories-widget/helpers';

export const PROCESS_MEAL_QUERY_KEY = 'PROCESS_MEAL';

interface MealPayload {
  text: string;
}

export const useProcessMeal = ({
  onSuccess,
  onSettled,
}: {
  onSuccess: () => void;
  onSettled: () => void;
}) => {
  return useMutation({
    mutationKey: [PROCESS_MEAL_QUERY_KEY],
    mutationFn: async (payload: MealPayload) => {
      const response = await apiClient.post(ROUTES.processMeal(), payload);

      if (![200, 201].includes(response.status)) {
        throw new Error('Failed to process meal');
      }

      return response.data;
    },
    onSuccess: () => {
      onSuccess();
      queryClient.invalidateQueries({
        queryKey: [TODAYS_FOOD_ENTRIES_QUERY_KEY],
      });
      void requestTotalCaloriesWidgetRefresh();
    },
    onSettled,
  });
};

import { ROUTES } from '@/shared/api/routes';
import apiClient from '@/shared/lib/axiosClient';
import { useMutation } from '@tanstack/react-query';

export const PROCESS_MEAL_QUERY_KEY = 'PROCESS_MEAL';

interface MealPayload {
  text: string;
}

export const useProcessMeal = ({ onSuccess }: { onSuccess: () => void }) => {
  return useMutation({
    mutationKey: [PROCESS_MEAL_QUERY_KEY],
    mutationFn: async (payload: MealPayload) => {
      const response = await apiClient.post(ROUTES.processMeal(), payload);

      if (response.status !== 200) {
        throw new Error('Failed to process meal');
      }

      return response.data;
    },
    onSuccess,
  });
};

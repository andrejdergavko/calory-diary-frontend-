import { useMutation } from '@tanstack/react-query';

import { ROUTES } from '@/shared/api/routes';
import apiClient from '@/shared/lib/axiosClient';
import { queryClient } from '@/shared/lib/query-client';
import { MacroTargets } from '../types';
import { GET_MACRO_TARGETS_QUERY_KEY } from './useMacroTargets';

export const SET_MACRO_TARGETS_QUERY_KEY = 'SET_MACRO_TARGETS';

export const useSetMacroTargets = ({
  onSuccess,
  onError,
}: {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
} = {}) => {
  return useMutation({
    mutationKey: [SET_MACRO_TARGETS_QUERY_KEY],
    mutationFn: async (payload: Partial<MacroTargets>) => {
      const response = await apiClient.post(ROUTES.macroTargets(), payload);
      if (![200, 201].includes(response.status)) {
        throw new Error('Failed to set macro targets');
      }
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [GET_MACRO_TARGETS_QUERY_KEY],
      });
      onSuccess?.();
    },
    onError: (error) => {
      onError?.(error);
    },
  });
};

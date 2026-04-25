import { useQuery } from '@tanstack/react-query';

import { ROUTES } from '@/shared/api/routes';
import apiClient from '@/shared/lib/axiosClient';
import { MacroTargets } from '../types';

export const GET_MACRO_TARGETS_QUERY_KEY = 'GET_MACRO_TARGETS';

export const useMacroTargets = () => {
  return useQuery<MacroTargets, Error>({
    queryKey: [GET_MACRO_TARGETS_QUERY_KEY],
    queryFn: async () => {
      const response = await apiClient.get<MacroTargets>(ROUTES.macroTargets());

      if (![200, 201].includes(response.status)) {
        throw new Error('Failed to fetch macro targets');
      }

      return response.data;
    },
    staleTime: 1000 * 60 * 5, // cache for 5 minutes
  });
};

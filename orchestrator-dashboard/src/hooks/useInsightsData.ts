// Custom hook for insights data

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import { queryKeys } from '../lib/queryClient';
import type {
  InsightsData,
  ApiResponse,
} from '../types/api';

export const useInsightsData = () => {
  return useQuery<ApiResponse<InsightsData>, Error>({
    queryKey: queryKeys.insights,
    queryFn: async (): Promise<ApiResponse<InsightsData>> => {
      return apiClient.getInsightsData();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: true,
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
  });
};

// Hook for refreshing insights data
export const useRefreshInsightsData = () => {
  const queryClient = useQueryClient();
  
  return () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.insights });
  };
};
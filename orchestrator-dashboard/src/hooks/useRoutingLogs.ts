// Custom hook for routing logs

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import { queryKeys } from '../lib/queryClient';
import type {
  QueryParams,
  RoutingLogsResponse,
  ApiResponse,
} from '../types/api';

export const useRoutingLogs = (params: QueryParams = {}) => {
  return useQuery<ApiResponse<RoutingLogsResponse>, Error>({
    queryKey: queryKeys.routingLogs(params),
    queryFn: async (): Promise<ApiResponse<RoutingLogsResponse>> => {
      return apiClient.getRoutingLogs(params);
    },
    // Enable refetch on window focus for real-time updates
    refetchOnWindowFocus: true,
    refetchInterval: 30000, // Refetch every 30 seconds
  });
};

// Hook for refreshing routing logs
export const useRefreshRoutingLogs = () => {
  const queryClient = useQueryClient();
  
  return () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.routingLogs });
  };
};
// Custom hook for task details

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import { queryKeys } from '../lib/queryClient';
import type {
  TaskDetails,
  ApiResponse,
} from '../types/api';

export const useTaskDetails = (traceId: string) => {
  return useQuery<ApiResponse<TaskDetails>, Error>({
    queryKey: queryKeys.taskDetails(traceId),
    queryFn: async (): Promise<ApiResponse<TaskDetails>> => {
      return apiClient.getTaskDetails(traceId);
    },
    enabled: !!traceId, // Only fetch if traceId is provided
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

// Hook for refreshing task details
export const useRefreshTaskDetails = () => {
  const queryClient = useQueryClient();
  
  return (traceId: string) => {
    queryClient.invalidateQueries({ queryKey: queryKeys.taskDetails(traceId) });
  };
};
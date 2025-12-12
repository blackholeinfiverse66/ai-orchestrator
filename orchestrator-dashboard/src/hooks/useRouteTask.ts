// Custom hook for task routing

import { useMutation } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import { queryKeys, invalidateRelatedQueries } from '../lib/queryClient';
import type {
  TaskRoutingRequest,
  TaskRoutingResponse,
  ApiResponse,
} from '../types/api';

export const useRouteTask = () => {
  return useMutation<ApiResponse<TaskRoutingResponse>, Error, TaskRoutingRequest>({
    mutationKey: queryKeys.routeTask,
    mutationFn: async (request: TaskRoutingRequest): Promise<ApiResponse<TaskRoutingResponse>> => {
      return apiClient.routeTask(request);
    },
    onSuccess: (data) => {
      // Invalidate related queries after successful routing
      invalidateRelatedQueries.routingLogs();
      invalidateRelatedQueries.insights();

      console.log('Task routed successfully:', data.data?.trace_id);
    },
    onError: (error: Error) => {
      console.error('Task routing failed:', error);
    },
  });
};
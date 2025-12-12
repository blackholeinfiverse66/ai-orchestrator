// Custom hook for rerunning tasks

import { useMutation } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import { invalidateRelatedQueries } from '../lib/queryClient';
import type {
  TaskRoutingResponse,
  ApiResponse,
} from '../types/api';

export const useRerunTask = () => {
  return useMutation<ApiResponse<TaskRoutingResponse>, Error, string>({
    mutationKey: ['rerunTask'] as const,
    mutationFn: async (traceId: string): Promise<ApiResponse<TaskRoutingResponse>> => {
      return apiClient.rerunTask(traceId);
    },
    onSuccess: (data: ApiResponse<TaskRoutingResponse>) => {
      // Invalidate related queries after successful rerun
      invalidateRelatedQueries.routingLogs();
      invalidateRelatedQueries.insights();

      console.log('Task rerun successfully:', data.data?.trace_id);
    },
    onError: (error: Error) => {
      console.error('Task rerun failed:', error);
    },
  });
};
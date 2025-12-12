// React Query Client Configuration

import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
      retry: (failureCount: number, error: any) => {
        // Don't retry on 4xx errors
        if (error?.response?.status >= 400 && error?.response?.status < 500) {
          return false;
        }
        // Retry up to 3 times for other errors
        return failureCount < 3;
      },
      retryDelay: (attemptIndex: number) => Math.min(1000 * 2 ** attemptIndex, 30000),
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: 'always',
    },
    mutations: {
      retry: 1,
      retryDelay: 1000,
    },
  },
});

// Query keys for consistent cache management
export const queryKeys = {
  // Health
  health: ['health'] as const,

  // Task routing
  routeTask: ['routeTask'] as const,

  // Routing logs
  routingLogs: (params: unknown) => ['routingLogs', params] as const,

  // Task details
  taskDetails: (traceId: string) => ['taskDetails', traceId] as const,

  // Insights
  insights: ['insights'] as const,

  // Mutations
  rerunTask: (traceId: string) => ['rerunTask', traceId] as const,
} as const;

// Helper function to invalidate related queries
export const invalidateRelatedQueries = {
  routingLogs: () => {
    queryClient.invalidateQueries({ queryKey: ['routingLogs'] });
  },

  taskDetails: (traceId: string) => {
    queryClient.invalidateQueries({ queryKey: ['taskDetails', traceId] });
  },

  insights: () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.insights });
  },
};

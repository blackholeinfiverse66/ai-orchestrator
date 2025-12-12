// Global navigation bar with environment status

import { useQuery } from '@tanstack/react-query';
import { Activity, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { apiClient } from '../../services/api';
import { queryKeys } from '../../lib/queryClient';
import type { HealthStatus } from '../../types/api';

export const Navbar = () => {
  const { data: healthResponse } = useQuery({
    queryKey: queryKeys.health,
    queryFn: async () => apiClient.getHealthStatus(),
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const healthStatus: HealthStatus | undefined = healthResponse?.data;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="w-4 h-4 text-success-600" />;
      case 'degraded':
        return <AlertCircle className="w-4 h-4 text-warning-600" />;
      case 'unhealthy':
        return <XCircle className="w-4 h-4 text-error-600" />;
      default:
        return <Activity className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'text-success-600';
      case 'degraded':
        return 'text-warning-600';
      case 'unhealthy':
        return 'text-error-600';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Activity className="w-8 h-8 text-primary-600" />
              <h1 className="text-xl font-semibold text-gray-900">
                OrchestratorCore v3
              </h1>
            </div>
          </div>

          {/* Environment Status */}
          <div className="flex items-center space-x-6">
            {/* Health Status */}
            <div className="flex items-center space-x-2">
              {getStatusIcon(healthStatus?.status || 'unknown')}
              <span className={`text-sm font-medium ${getStatusColor(healthStatus?.status || 'unknown')}`}>
                {healthStatus?.status?.toUpperCase() || 'CHECKING...'}
              </span>
            </div>

            {/* Environment Info */}
            <div className="text-sm text-gray-500">
              <span className="font-medium">{healthStatus?.environment?.name || 'development'}</span>
              <span className="mx-2">•</span>
              <span>v{healthStatus?.version || '3.0.0'}</span>
            </div>

            {/* Component Status Indicators */}
            <div className="flex items-center space-x-2">
              <div 
                className={`w-2 h-2 rounded-full ${
                  healthStatus?.environment?.database_status === 'connected' 
                    ? 'bg-success-400' 
                    : 'bg-error-400'
                }`}
                title="Database"
              />
              <div 
                className={`w-2 h-2 rounded-full ${
                  healthStatus?.environment?.cache_status === 'connected' 
                    ? 'bg-success-400' 
                    : 'bg-error-400'
                }`}
                title="Cache"
              />
              <div 
                className={`w-2 h-2 rounded-full ${
                  healthStatus?.environment?.message_queue_status === 'connected' 
                    ? 'bg-success-400' 
                    : 'bg-error-400'
                }`}
                title="Message Queue"
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
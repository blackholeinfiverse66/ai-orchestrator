// Routing Logs page - Display filtered logs table and detailed task view

import { useState, useEffect } from 'react';
import { useRoutingLogs } from '../hooks';
import { Search, RefreshCw, Settings, XCircle, Eye, Play } from 'lucide-react';
import { format } from 'date-fns';
import type { LogFilters, QueryParams } from '../types/api';

export const RoutingLogs = () => {
  const [filters, setFilters] = useState<LogFilters>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 20;

  const queryParams: QueryParams = {
    page: currentPage,
    limit: pageSize,
    filters: {
      ...filters,
      search: searchTerm || undefined,
    },
  };

  const { data, isLoading, isError, error, refetch } = useRoutingLogs(queryParams);

  const handleFilterChange = (key: keyof LogFilters, value: unknown) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
    setCurrentPage(1); // Reset to first page when filters change
  };

  // Auto-refresh every 5s when enabled
  useEffect(() => {
    if (!autoRefresh) return;
    const id = setInterval(() => {
      refetch();
    }, 5000);
    return () => clearInterval(id);
  }, [autoRefresh, refetch]);

  const clearFilters = () => {
    setFilters({});
    setSearchTerm('');
    setCurrentPage(1);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <span className="inline-block w-3 h-3 rounded-full bg-emerald-500" />;
      case 'failed':
        return <span className="inline-block w-3 h-3 rounded-full bg-rose-500" />;
      case 'timeout':
        return <span className="inline-block w-3 h-3 rounded-full bg-amber-400" />;
      case 'retry':
        return <span className="inline-block w-3 h-3 rounded-full bg-yellow-400" />;
      default:
        return <span className="inline-block w-3 h-3 rounded-full bg-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const baseClasses = "status-badge";
    switch (status) {
      case 'success':
        return `${baseClasses} status-success`;
      case 'failed':
        return `${baseClasses} status-error`;
      case 'timeout':
      case 'retry':
        return `${baseClasses} status-warning`;
      default:
        return `${baseClasses} status-pending`;
    }
  };

  const formatDuration = (ms: number) => {
    if (ms < 1000) return `${ms}ms`;
    return `${(ms / 1000).toFixed(1)}s`;
  };

  return (
    <div className="space-y-6 page-section">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Routing Logs</h1>
          <p className="text-gray-600">
            Monitor task routing decisions and connector performance
          </p>
        </div>
        <button
          onClick={() => refetch()}
          disabled={isLoading}
          className="btn-primary flex items-center space-x-2"
        >
          <RefreshCw className={isLoading ? 'w-4 h-4 animate-spin' : 'w-4 h-4'} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filters */}
      <div className="card card-focus-accent">
        <div className="card-header">
          <div className="flex items-center space-x-2">
            <Settings className="w-4 h-4 text-gray-500" />
            <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
          </div>
        </div>
        <div className="card-body">
          {/* Quick filter pills */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Status:</span>
              {['success','failed','timeout'].map(s => (
                <button key={s} onClick={() => handleFilterChange('status', [s])} className="px-3 py-1 text-sm rounded-full bg-gray-100 hover:bg-gray-200">{s}</button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Priority:</span>
              {['low','medium','high','critical'].map(p => (
                <button key={p} onClick={() => handleFilterChange('priority', [p])} className="px-3 py-1 text-sm rounded-full bg-gray-100 hover:bg-gray-200">{p}</button>
              ))}
            </div>

            <div className="ml-auto flex items-center gap-2">
              <label className="flex items-center gap-2 text-sm text-gray-600">Auto-refresh</label>
              <input type="checkbox" checked={autoRefresh} onChange={(e) => setAutoRefresh(e.target.checked)} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div>
              <label className="label">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Trace ID, task type..."
                  className="input pl-10"
                />
              </div>
            </div>

            {/* Status Filter */}
            <div>
              <label className="label">Status</label>
              <select
                value={filters.status?.[0] || ''}
                onChange={(e) => handleFilterChange('status', e.target.value ? [e.target.value] : undefined)}
                className="input"
              >
                <option value="">All Statuses</option>
                <option value="success">Success</option>
                <option value="failed">Failed</option>
                <option value="timeout">Timeout</option>
                <option value="retry">Retry</option>
              </select>
            </div>

            {/* Priority Filter */}
            <div>
              <label className="label">Priority</label>
              <select
                value={filters.priority?.[0] || ''}
                onChange={(e) => handleFilterChange('priority', e.target.value ? [e.target.value] : undefined)}
                className="input"
              >
                <option value="">All Priorities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>

            {/* Task Type Filter */}
            <div>
              <label className="label">Task Type</label>
              <select
                value={filters.task_type?.[0] || ''}
                onChange={(e) => handleFilterChange('task_type', e.target.value ? [e.target.value] : undefined)}
                className="input"
              >
                <option value="">All Types</option>
                <option value="email">Email</option>
                <option value="notification">Notification</option>
                <option value="data-sync">Data Sync</option>
                <option value="webhook">Webhook</option>
                <option value="sms">SMS</option>
              </select>
            </div>
          </div>

          {/* Filter Actions */}
            <div className="flex items-center justify-between mt-4">
              <button
                onClick={clearFilters}
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Clear all filters
              </button>
              <div className="text-sm text-gray-500">
                {data?.data?.total || 0} total results
              </div>
            </div>
          </div>
        </div>

      {/* Logs Table */}
      <div className="card card-focus-accent">
        <div className="card-header">
          <h2 className="text-lg font-semibold text-gray-900">Routing History</h2>
        </div>
        <div className="card-body p-0">
          {isLoading && (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              <span className="ml-2 text-gray-600">Loading logs...</span>
            </div>
          )}

          {isError && (
            <div className="flex items-center justify-center py-8">
              <div className="text-center">
                <XCircle className="w-12 h-12 text-error-600 mx-auto mb-4" />
                <p className="text-error-700">
                  {error?.message || 'Failed to load routing logs'}
                </p>
                <button
                  onClick={() => refetch()}
                  className="btn-primary mt-4"
                >
                  Try Again
                </button>
              </div>
            </div>
          )}

          {data?.data?.logs && data.data.logs.length > 0 && (
            <div className="overflow-x-auto">
              <table className="table">
                <thead className="table-header">
                  <tr>
                    <th className="table-header-cell">Status</th>
                    <th className="table-header-cell">Trace ID</th>
                    <th className="table-header-cell">Task Type</th>
                    <th className="table-header-cell">Priority</th>
                    <th className="table-header-cell">Connector</th>
                    <th className="table-header-cell">Duration</th>
                    <th className="table-header-cell">Retry Count</th>
                    <th className="table-header-cell">Created</th>
                    <th className="table-header-cell">Actions</th>
                  </tr>
                </thead>
                <tbody className="table-body">
                  {data.data.logs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50">
                      <td className="table-cell">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(log.status)}
                          <span className={getStatusBadge(log.status)}>
                            {log.status}
                          </span>
                        </div>
                      </td>
                      <td className="table-cell">
                        <span className="font-mono text-sm">{log.trace_id}</span>
                      </td>
                      <td className="table-cell">
                        <span className="capitalize">{log.task_type}</span>
                      </td>
                      <td className="table-cell">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          log.priority === 'critical' ? 'bg-error-100 text-error-800' :
                          log.priority === 'high' ? 'bg-warning-100 text-warning-800' :
                          log.priority === 'medium' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {log.priority}
                        </span>
                      </td>
                      <td className="table-cell">
                        <span className="font-medium">{log.final_connector}</span>
                      </td>
                      <td className="table-cell">
                        <span className="font-mono text-sm">
                          {formatDuration(log.duration_ms)}
                        </span>
                      </td>
                      <td className="table-cell">
                        {log.retry_count > 0 ? (
                          <span className="text-warning-600 font-medium">
                            {log.retry_count}
                          </span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                      <td className="table-cell">
                        <span className="text-sm text-gray-600">
                          {format(new Date(log.created_at), 'MMM dd, HH:mm:ss')}
                        </span>
                      </td>
                      <td className="table-cell">
                        <div className="flex items-center space-x-2">
                          <button
                            className="text-primary-600 hover:text-primary-800"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            className="text-success-600 hover:text-success-800"
                            title="Rerun Task"
                          >
                            <Play className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {data?.data?.logs && data.data.logs.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <div className="w-12 h-12 mx-auto mb-4 opacity-50 text-4xl">🔍</div>
              <p>No routing logs found</p>
              <p className="text-sm">Try adjusting your filters or search terms</p>
            </div>
          )}
        </div>
      </div>

      {/* Pagination */}
      {data?.data && data.data.total > pageSize && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, data.data.total)} of {data.data.total} results
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={!data.data.has_prev}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="px-3 py-1 text-sm">
              Page {currentPage} of {Math.ceil(data.data.total / pageSize)}
            </span>
            <button
              onClick={() => setCurrentPage(prev => prev + 1)}
              disabled={!data.data.has_next}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
// API Client for OrchestratorCore v3 Dashboard

import axios from 'axios';
import type { AxiosInstance, AxiosResponse } from 'axios';
import type {
  ApiResponse,
  TaskRoutingRequest,
  TaskRoutingResponse,
  RoutingLogsResponse,
  TaskDetails,
  InsightsData,
  HealthStatus,
  QueryParams,
  RoutingLog,
} from '../types/api';

// Environment configuration
const API_BASE_URL = import.meta.env?.VITE_API_BASE_URL || 'http://localhost:3000/api';
const USE_MOCK_API = import.meta.env?.VITE_USE_MOCK_API === 'true' || true; // Default to mock for development

class ApiClient {
  private client: AxiosInstance;
  private mockData: {
    routingLogs: RoutingLog[];
    taskDetails: Record<string, TaskDetails>;
    insightsData: InsightsData;
    healthStatus: HealthStatus;
  };

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Mock data for development
    this.mockData = {
      routingLogs: this.generateMockRoutingLogs(),
      taskDetails: {},
      insightsData: this.generateMockInsightsData(),
      healthStatus: {
        status: 'healthy',
        timestamp: new Date().toISOString(),
        version: '3.0.0',
        uptime_seconds: 86400,
        components: [
          { name: 'Database', status: 'healthy', last_check: new Date().toISOString() },
          { name: 'Cache', status: 'healthy', last_check: new Date().toISOString() },
          { name: 'Message Queue', status: 'healthy', last_check: new Date().toISOString() },
        ],
        environment: {
          name: 'development',
          api_version: '3.0.0',
          database_status: 'connected',
          cache_status: 'connected',
          message_queue_status: 'connected',
        },
      },
    };

    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  // Mock data generators
  private generateMockRoutingLogs(): RoutingLog[] {
    const logs: RoutingLog[] = [];
    const connectors = ['email-connector', 'sms-connector', 'webhook-connector', 'database-connector'];
    const taskTypes = ['email', 'notification', 'data-sync', 'webhook'];
    const statuses = ['success', 'failed', 'timeout'] as const;

    for (let i = 0; i < 100; i++) {
      const createdAt = new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000);
      const completedAt = new Date(createdAt.getTime() + Math.random() * 60000);

      logs.push({
        id: `log-${i + 1}`,
        trace_id: `trace-${i + 1}`,
        task_type: taskTypes[Math.floor(Math.random() * taskTypes.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        connectors_tried: connectors.slice(0, Math.floor(Math.random() * 3) + 1),
        final_connector: connectors[Math.floor(Math.random() * connectors.length)],
        duration_ms: Math.floor(Math.random() * 5000) + 100,
        error_message: Math.random() > 0.8 ? 'Connection timeout' : undefined,
        created_at: createdAt.toISOString(),
        completed_at: completedAt.toISOString(),
        retry_count: Math.floor(Math.random() * 3),
        priority: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)] as any,
        metadata: {
          source: 'test-automation',
          user_id: `user-${Math.floor(Math.random() * 100)}`,
          tags: ['test', 'mock-data'],
        },
      });
    }

    return logs.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  private generateMockInsightsData(): InsightsData {
    return {
      overview: {
        total_tasks_24h: 1247,
        success_rate_24h: 94.2,
        avg_response_time_ms: 1250,
        active_connectors: 4,
        failed_tasks_24h: 73,
        retry_rate_24h: 5.8,
      },
      performance: {
        response_time_trend: this.generateTrendData(24, 800, 2000),
        success_rate_trend: this.generateTrendData(24, 85, 99),
        throughput_trend: this.generateTrendData(24, 20, 80),
        error_rate_trend: this.generateTrendData(24, 1, 15),
        p50_response_time: 890,
        p95_response_time: 2100,
        p99_response_time: 3500,
      },
      connector_analysis: [
        {
          connector: 'email-connector',
          total_tasks: 423,
          success_rate: 96.8,
          avg_response_time_ms: 850,
          error_rate: 3.2,
          throughput_per_hour: 18,
          reliability_score: 0.968,
          last_used: new Date().toISOString(),
        },
        {
          connector: 'sms-connector',
          total_tasks: 298,
          success_rate: 92.1,
          avg_response_time_ms: 1200,
          error_rate: 7.9,
          throughput_per_hour: 12,
          reliability_score: 0.921,
          last_used: new Date(Date.now() - 300000).toISOString(),
        },
        {
          connector: 'webhook-connector',
          total_tasks: 356,
          success_rate: 98.5,
          avg_response_time_ms: 650,
          error_rate: 1.5,
          throughput_per_hour: 15,
          reliability_score: 0.985,
          last_used: new Date(Date.now() - 120000).toISOString(),
        },
        {
          connector: 'database-connector',
          total_tasks: 170,
          success_rate: 89.4,
          avg_response_time_ms: 1800,
          error_rate: 10.6,
          throughput_per_hour: 7,
          reliability_score: 0.894,
          last_used: new Date(Date.now() - 600000).toISOString(),
        },
      ],
      trends: this.generateTrendData(24, 0, 100),
      alerts: [
        {
          id: 'alert-1',
          type: 'response_time',
          severity: 'medium',
          message: 'High response time detected on sms-connector',
          connector: 'sms-connector',
          threshold: 1500,
          current_value: 1850,
          created_at: new Date(Date.now() - 1800000).toISOString(),
        },
      ],
    };
  }

  private generateTrendData(hours: number, min: number, max: number) {
    const data = [];
    for (let i = hours; i >= 0; i--) {
      const timestamp = new Date(Date.now() - i * 60 * 60 * 1000).toISOString();
      const value = Math.random() * (max - min) + min;
      data.push({ timestamp, value: Math.round(value * 100) / 100 });
    }
    return data;
  }

  // API Methods
  async routeTask(request: TaskRoutingRequest): Promise<ApiResponse<TaskRoutingResponse>> {
    if (USE_MOCK_API) {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

      const response: TaskRoutingResponse = {
        trace_id: `trace-${Date.now()}`,
        routed_to: ['email-connector'],
        routing_decision: {
          primary_connector: 'email-connector',
          fallback_connectors: ['webhook-connector'],
          confidence_score: 0.95,
          reasoning: 'Task type email matched email-connector rules',
          rules_applied: ['type-match', 'priority-high'],
        },
        estimated_duration: 1500,
        created_at: new Date().toISOString(),
      };

      return { success: true, data: response };
    }

    const response: AxiosResponse<ApiResponse<TaskRoutingResponse>> = await this.client.post(
      '/tasks/route',
      request
    );
    return response.data;
  }

  async getRoutingLogs(params: QueryParams): Promise<ApiResponse<RoutingLogsResponse>> {
    if (USE_MOCK_API) {
      await new Promise(resolve => setTimeout(resolve, 500));

      const page = params.page || 1;
      const limit = params.limit || 20;
      const start = (page - 1) * limit;
      const end = start + limit;

      let filteredLogs = [...this.mockData.routingLogs];

      // Apply filters
      if (params.filters) {
        const filters = params.filters;
        if (filters.status?.length) {
          filteredLogs = filteredLogs.filter(log => filters.status!.includes(log.status));
        }
        if (filters.task_type?.length) {
          filteredLogs = filteredLogs.filter(log => filters.task_type!.includes(log.task_type));
        }
        if (filters.connector?.length) {
          filteredLogs = filteredLogs.filter(log => 
            filters.connector!.some(connector => log.connectors_tried.includes(connector))
          );
        }
        if (filters.priority?.length) {
          filteredLogs = filteredLogs.filter(log => filters.priority!.includes(log.priority));
        }
        if (filters.search) {
          const search = filters.search.toLowerCase();
          filteredLogs = filteredLogs.filter(log => 
            log.trace_id.toLowerCase().includes(search) ||
            log.task_type.toLowerCase().includes(search)
          );
        }
      }

      const paginatedLogs = filteredLogs.slice(start, end);

      return {
        success: true,
        data: {
          logs: paginatedLogs,
          total: filteredLogs.length,
          page,
          limit,
          has_next: end < filteredLogs.length,
          has_prev: page > 1,
        },
      };
    }

    const response: AxiosResponse<ApiResponse<RoutingLogsResponse>> = await this.client.get(
      '/routing_logs',
      { params }
    );
    return response.data;
  }

  async getTaskDetails(traceId: string): Promise<ApiResponse<TaskDetails>> {
    if (USE_MOCK_API) {
      await new Promise(resolve => setTimeout(resolve, 300));

      // Find the log entry
      const log = this.mockData.routingLogs.find(l => l.trace_id === traceId);
      if (!log) {
        throw new Error(`Task with trace ID ${traceId} not found`);
      }

      const taskDetails: TaskDetails = {
        task: {
          id: `task-${traceId}`,
          trace_id: traceId,
          type: log.task_type,
          priority: log.priority,
          payload: { message: 'Mock task payload', data: { test: true } },
          metadata: log.metadata,
          created_at: log.created_at,
          updated_at: log.completed_at,
          status: log.status === 'success' ? 'completed' : 'failed',
        },
        routing_history: [
          {
            step: 1,
            connector: log.final_connector,
            action: 'route',
            status: log.status === 'success' ? 'success' : 'failed',
            timestamp: log.created_at,
            duration_ms: log.duration_ms,
            error_message: log.error_message,
            metadata: { confidence: 0.95 },
          },
        ],
        connector_timeline: [
          {
            id: 'event-1',
            connector: log.final_connector,
            event_type: 'started',
            timestamp: log.created_at,
            message: `Started processing task on ${log.final_connector}`,
            metadata: { trace_id: traceId },
          },
          {
            id: 'event-2',
            connector: log.final_connector,
            event_type: log.status === 'success' ? 'completed' : 'failed',
            timestamp: log.completed_at,
            message: log.status === 'success' ? 'Task completed successfully' : 'Task failed',
            metadata: { duration_ms: log.duration_ms },
            duration_ms: log.duration_ms,
          },
        ],
        retry_info: {
          current_attempt: log.retry_count + 1,
          max_attempts: 3,
          backoff_strategy: 'exponential',
          retry_history: log.retry_count > 0 ? [
            {
              attempt_number: 1,
              connector: log.final_connector,
              timestamp: log.created_at,
              duration_ms: log.duration_ms,
              status: 'failed',
              error_message: 'Initial attempt failed',
            },
          ] : [],
        },
        metrics: {
          total_duration_ms: log.duration_ms,
          processing_time_ms: log.duration_ms * 0.8,
          waiting_time_ms: log.duration_ms * 0.2,
          retry_overhead_ms: log.retry_count * 500,
          connector_efficiency: { [log.final_connector]: 0.85 },
          success_rate: log.status === 'success' ? 1 : 0,
        },
      };

      return { success: true, data: taskDetails };
    }

    const response: AxiosResponse<ApiResponse<TaskDetails>> = await this.client.get(
      `/tasks/${traceId}`
    );
    return response.data;
  }

  async getInsightsData(): Promise<ApiResponse<InsightsData>> {
    if (USE_MOCK_API) {
      await new Promise(resolve => setTimeout(resolve, 800));
      return { success: true, data: this.mockData.insightsData };
    }

    const response: AxiosResponse<ApiResponse<InsightsData>> = await this.client.get(
      '/insights'
    );
    return response.data;
  }

  async getHealthStatus(): Promise<ApiResponse<HealthStatus>> {
    if (USE_MOCK_API) {
      await new Promise(resolve => setTimeout(resolve, 200));
      return { success: true, data: this.mockData.healthStatus };
    }

    const response: AxiosResponse<ApiResponse<HealthStatus>> = await this.client.get(
      '/health'
    );
    return response.data;
  }

  async rerunTask(traceId: string): Promise<ApiResponse<TaskRoutingResponse>> {
    if (USE_MOCK_API) {
      await new Promise(resolve => setTimeout(resolve, 1500));

      const response: TaskRoutingResponse = {
        trace_id: `trace-rerun-${Date.now()}`,
        routed_to: ['email-connector'],
        routing_decision: {
          primary_connector: 'email-connector',
          fallback_connectors: ['webhook-connector'],
          confidence_score: 0.98,
          reasoning: 'Rerun of failed task with updated configuration',
          rules_applied: ['type-match', 'priority-high', 'retry-optimization'],
        },
        estimated_duration: 1200,
        created_at: new Date().toISOString(),
      };

      return { success: true, data: response };
    }

    const response: AxiosResponse<ApiResponse<TaskRoutingResponse>> = await this.client.post(
      `/tasks/${traceId}/rerun`
    );
    return response.data;
  }
}

// Export singleton instance
export const apiClient = new ApiClient();
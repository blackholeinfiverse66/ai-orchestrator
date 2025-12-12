// API Types for OrchestratorCore v3 Dashboard

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Task related types
export interface Task {
  id: string;
  trace_id: string;
  type: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  payload: Record<string, any>;
  metadata: TaskMetadata;
  created_at: string;
  updated_at: string;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'retrying';
}

export interface TaskMetadata {
  source: string;
  user_id?: string;
  session_id?: string;
  tags?: string[];
  retry_count?: number;
  max_retries?: number;
}

export interface TaskRoutingRequest {
  type: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  payload: Record<string, any>;
  metadata?: Partial<TaskMetadata>;
}

export interface TaskRoutingResponse {
  trace_id: string;
  routed_to: string[];
  routing_decision: RoutingDecision;
  estimated_duration: number;
  created_at: string;
}

export interface RoutingDecision {
  primary_connector: string;
  fallback_connectors: string[];
  confidence_score: number;
  reasoning: string;
  rules_applied: string[];
}

// Routing Log types
export interface RoutingLog {
  id: string;
  trace_id: string;
  task_type: string;
  status: 'success' | 'failed' | 'timeout' | 'retry';
  connectors_tried: string[];
  final_connector: string;
  duration_ms: number;
  error_message?: string;
  created_at: string;
  completed_at: string;
  retry_count: number;
  priority: 'low' | 'medium' | 'high' | 'critical';
  metadata: TaskMetadata;
}

export interface RoutingLogsResponse {
  logs: RoutingLog[];
  total: number;
  page: number;
  limit: number;
  has_next: boolean;
  has_prev: boolean;
}

// Task Details types
export interface TaskDetails {
  task: Task;
  routing_history: RoutingStep[];
  connector_timeline: ConnectorTimelineEvent[];
  retry_info: RetryInfo;
  metrics: TaskMetrics;
}

export interface RoutingStep {
  step: number;
  connector: string;
  action: 'route' | 'retry' | 'fallback' | 'complete' | 'fail';
  status: 'pending' | 'processing' | 'success' | 'failed' | 'timeout';
  timestamp: string;
  duration_ms?: number;
  error_message?: string;
  metadata: Record<string, unknown>;
}

export interface ConnectorTimelineEvent {
  id: string;
  connector: string;
  event_type: 'started' | 'progress' | 'completed' | 'failed' | 'retry';
  timestamp: string;
  message: string;
  metadata: Record<string, any>;
  duration_ms?: number;
}

export interface RetryInfo {
  current_attempt: number;
  max_attempts: number;
  backoff_strategy: 'linear' | 'exponential' | 'fixed';
  next_retry_at?: string;
  retry_history: RetryAttempt[];
}

export interface RetryAttempt {
  attempt_number: number;
  connector: string;
  timestamp: string;
  duration_ms: number;
  status: 'success' | 'failed';
  error_message?: string;
}

export interface TaskMetrics {
  total_duration_ms: number;
  processing_time_ms: number;
  waiting_time_ms: number;
  retry_overhead_ms: number;
  connector_efficiency: Record<string, number>;
  success_rate: number;
}

// Insights/Analytics types
export interface InsightsData {
  overview: OverviewMetrics;
  performance: PerformanceMetrics;
  connector_analysis: ConnectorAnalysis[];
  trends: TrendPoint[];
  alerts: AlertData[];
}

export interface OverviewMetrics {
  total_tasks_24h: number;
  success_rate_24h: number;
  avg_response_time_ms: number;
  active_connectors: number;
  failed_tasks_24h: number;
  retry_rate_24h: number;
}

export interface PerformanceMetrics {
  response_time_trend: TrendPoint[];
  success_rate_trend: TrendPoint[];
  throughput_trend: TrendPoint[];
  error_rate_trend: TrendPoint[];
  p50_response_time: number;
  p95_response_time: number;
  p99_response_time: number;
}

export interface TrendPoint {
  timestamp: string;
  value: number;
  label?: string;
}

export interface ConnectorAnalysis {
  connector: string;
  total_tasks: number;
  success_rate: number;
  avg_response_time_ms: number;
  error_rate: number;
  throughput_per_hour: number;
  reliability_score: number;
  last_used: string;
}

export interface AlertData {
  id: string;
  type: 'error_rate' | 'response_time' | 'connector_down' | 'high_retry_rate';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  connector?: string;
  threshold: number;
  current_value: number;
  created_at: string;
  resolved_at?: string;
}

// Health Check types
export interface HealthStatus {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: string;
  version: string;
  uptime_seconds: number;
  components: ComponentHealth[];
  environment: EnvironmentInfo;
}

export interface ComponentHealth {
  name: string;
  status: 'healthy' | 'degraded' | 'unhealthy';
  response_time_ms?: number;
  last_check: string;
  error_message?: string;
}

export interface EnvironmentInfo {
  name: string;
  api_version: string;
  database_status: 'connected' | 'disconnected' | 'degraded';
  cache_status: 'connected' | 'disconnected' | 'degraded';
  message_queue_status: 'connected' | 'disconnected' | 'degraded';
}

// Filter and Query types
export interface LogFilters {
  status?: string[];
  task_type?: string[];
  connector?: string[];
  priority?: string[];
  date_from?: string;
  date_to?: string;
  search?: string;
}

export interface QueryParams {
  page?: number;
  limit?: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
  filters?: LogFilters;
}

// UI State types
export interface LoadingState {
  isLoading: boolean;
  error?: string;
}

export interface PaginationState {
  page: number;
  limit: number;
  total: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Form types
export interface TaskSimulatorForm {
  type: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  payload: string;
  metadata_source: string;
  metadata_user_id?: string;
  metadata_tags?: string;
}
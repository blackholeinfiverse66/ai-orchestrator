// Insights/Analytics page - Compute metrics from logs and display charts

import { useInsightsData } from '../hooks';
import { BarChart2, CheckCircle, Clock, Plug, AlertTriangle, RefreshCw } from 'lucide-react';
import { ConnectorIcon } from '../components/UI/ConnectorIcon';
import { KPI } from '../components/UI/KPI';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import 'chartjs-adapter-date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
);

export const Insights = () => {
  const { data, isLoading, isError, error } = useInsightsData();

  const insights = data?.data;

  // Chart configuration
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const lineChartOptions = {
    ...chartOptions,
    scales: {
      ...chartOptions.scales,
      x: {
        type: 'time' as const,
        time: {
          unit: 'hour' as const,
        },
      },
    },
  };

  // Prepare chart data
  const responseTimeData = {
    labels: insights?.performance.response_time_trend.map(point => new Date(point.timestamp)) || [],
    datasets: [
      {
        label: 'Response Time (ms)',
        data: insights?.performance.response_time_trend.map(point => point.value) || [],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const successRateData = {
    labels: insights?.performance.success_rate_trend.map(point => new Date(point.timestamp)) || [],
    datasets: [
      {
        label: 'Success Rate (%)',
        data: insights?.performance.success_rate_trend.map(point => point.value) || [],
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const throughputData = {
    labels: insights?.performance.throughput_trend.map(point => new Date(point.timestamp)) || [],
    datasets: [
      {
        label: 'Throughput (tasks/hour)',
        data: insights?.performance.throughput_trend.map(point => point.value) || [],
        backgroundColor: 'rgba(168, 85, 247, 0.8)',
        borderColor: 'rgb(168, 85, 247)',
        borderWidth: 1,
      },
    ],
  };

  const connectorData = {
    labels: insights?.connector_analysis.map(connector => connector.connector) || [],
    datasets: [
      {
        label: 'Success Rate (%)',
        data: insights?.connector_analysis.map(connector => connector.success_rate) || [],
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(245, 158, 11, 0.8)',
        ],
        borderColor: [
          'rgb(34, 197, 94)',
          'rgb(59, 130, 246)',
          'rgb(168, 85, 247)',
          'rgb(245, 158, 11)',
        ],
        borderWidth: 1,
      },
    ],
  };

  // metric icon helper removed (unused)

  const formatMetric = (value: number, isPercentage = false, isTime = false) => {
    if (isPercentage) return `${value.toFixed(1)}%`;
    if (isTime) return `${value.toFixed(0)}ms`;
    return value.toLocaleString();
  };

  return (
    <div className="space-y-6 page-section">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Insights & Analytics</h1>
        <p className="text-gray-600">
          Monitor system performance and connector analytics
        </p>
      </div>

      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <span className="ml-2 text-gray-600">Loading insights...</span>
        </div>
      )}

      {isError && (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <AlertTriangle className="w-12 h-12 text-error-600 mx-auto mb-4" />
            <p className="text-error-700">
              {error?.message || 'Failed to load insights'}
            </p>
          </div>
        </div>
      )}

      {insights && (
        <>
          {/* Overview Metrics - KPI cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            <KPI title="Total Tasks (24h)" value={formatMetric(insights.overview.total_tasks_24h)} icon={<BarChart2 className="w-6 h-6 text-primary-600" />} sparklineData={insights.performance.throughput_trend.map(p=>p.value)} />

            <KPI title="Success Rate (24h)" value={formatMetric(insights.overview.success_rate_24h, true)} icon={<CheckCircle className="w-6 h-6 text-success-600" />} delta={((insights.overview.success_rate_24h - (insights.overview.success_rate_24h || 0)) || 0)} sparklineData={insights.performance.success_rate_trend.map(p=>p.value)} />

            <KPI title="Avg Response Time" value={formatMetric(insights.overview.avg_response_time_ms, false, true)} icon={<Clock className="w-6 h-6 text-warning-600" />} delta={-1.2} sparklineData={insights.performance.response_time_trend.map(p=>p.value)} />

            <KPI title="Active Connectors" value={formatMetric(insights.overview.active_connectors)} icon={<Plug className="w-6 h-6 text-primary-600" />} />

            <KPI title="Failed Tasks (24h)" value={formatMetric(insights.overview.failed_tasks_24h)} icon={<AlertTriangle className="w-6 h-6 text-error-600" />} />

            <KPI title="Retry Rate (24h)" value={formatMetric(insights.overview.retry_rate_24h, true)} icon={<RefreshCw className="w-6 h-6 text-warning-600" />} sparklineData={insights.performance.throughput_trend.map(p=>p.value)} />
          </div>

          {/* Performance Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Response Time Trend */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-gray-900">Response Time Trend</h3>
              </div>
              <div className="card-body">
                <div className="h-64">
                  <Line data={responseTimeData} options={lineChartOptions} />
                </div>
              </div>
            </div>

            {/* Success Rate Trend */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-gray-900">Success Rate Trend</h3>
              </div>
              <div className="card-body">
                <div className="h-64">
                  <Line data={successRateData} options={lineChartOptions} />
                </div>
              </div>
            </div>

            {/* Throughput Trend */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-gray-900">Throughput Trend</h3>
              </div>
              <div className="card-body">
                <div className="h-64">
                  <Bar data={throughputData} options={chartOptions} />
                </div>
              </div>
            </div>

            {/* Connector Performance */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-gray-900">Connector Success Rates</h3>
              </div>
              <div className="card-body">
                <div className="h-64">
                  <Bar data={connectorData} options={chartOptions} />
                </div>
              </div>
            </div>
          </div>

          {/* Performance Percentiles */}
          <div className="card card-focus-accent">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-gray-900">Response Time Percentiles</h3>
            </div>
            <div className="card-body">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-sm text-gray-600">P50 (Median)</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatMetric(insights.performance.p50_response_time, false, true)}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600">P95</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatMetric(insights.performance.p95_response_time, false, true)}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600">P99</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatMetric(insights.performance.p99_response_time, false, true)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Connector Analysis Table */}
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-gray-900">Connector Analysis</h3>
            </div>
            <div className="card-body p-0">
              <div className="overflow-x-auto">
                <table className="table">
                  <thead className="table-header">
                    <tr>
                      <th className="table-header-cell">Connector</th>
                      <th className="table-header-cell">Total Tasks</th>
                      <th className="table-header-cell">Success Rate</th>
                      <th className="table-header-cell">Avg Response Time</th>
                      <th className="table-header-cell">Error Rate</th>
                      <th className="table-header-cell">Throughput/hr</th>
                      <th className="table-header-cell">Reliability Score</th>
                      <th className="table-header-cell">Last Used</th>
                    </tr>
                  </thead>
                  <tbody className="table-body">
                    {insights.connector_analysis.map((connector) => (
                      <tr key={connector.connector}>
                          <td className="table-cell">
                            <div className="flex items-center gap-3">
                              <div className="p-2 rounded-md bg-gray-100">
                                <ConnectorIcon type={connector.connector} className="w-5 h-5 text-primary-600" />
                              </div>
                              <div className="font-medium">{connector.connector}</div>
                            </div>
                          </td>
                        <td className="table-cell">
                          {formatMetric(connector.total_tasks)}
                        </td>
                        <td className="table-cell">
                          <span className={`font-medium ${
                            connector.success_rate >= 95 ? 'text-success-600' :
                            connector.success_rate >= 90 ? 'text-warning-600' :
                            'text-error-600'
                          }`}>
                            {formatMetric(connector.success_rate, true)}
                          </span>
                        </td>
                        <td className="table-cell">
                          {formatMetric(connector.avg_response_time_ms, false, true)}
                        </td>
                        <td className="table-cell">
                          <span className={`font-medium ${
                            connector.error_rate <= 5 ? 'text-success-600' :
                            connector.error_rate <= 10 ? 'text-warning-600' :
                            'text-error-600'
                          }`}>
                            {formatMetric(connector.error_rate, true)}
                          </span>
                        </td>
                        <td className="table-cell">
                          {formatMetric(connector.throughput_per_hour)}
                        </td>
                        <td className="table-cell">
                          <span className={`font-medium ${
                            connector.reliability_score >= 0.95 ? 'text-success-600' :
                            connector.reliability_score >= 0.90 ? 'text-warning-600' :
                            'text-error-600'
                          }`}>
                            {(connector.reliability_score * 100).toFixed(1)}%
                          </span>
                        </td>
                        <td className="table-cell">
                          <span className="text-sm text-gray-600">
                            {new Date(connector.last_used).toLocaleDateString()}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Alerts */}
          {insights.alerts && insights.alerts.length > 0 && (
            <div className="card">
              <div className="card-header">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-warning-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Active Alerts</h3>
                </div>
              </div>
              <div className="card-body">
                <div className="space-y-3">
                  {insights.alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-4 rounded-lg border ${
                        alert.severity === 'critical' ? 'bg-error-50 border-error-200' :
                        alert.severity === 'high' ? 'bg-warning-50 border-warning-200' :
                        'bg-blue-50 border-blue-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className={`font-medium ${
                            alert.severity === 'critical' ? 'text-error-800' :
                            alert.severity === 'high' ? 'text-warning-800' :
                            'text-blue-800'
                          }`}>
                            {alert.message}
                          </p>
                          {alert.connector && (
                            <p className="text-sm text-gray-600">
                              Connector: {alert.connector}
                            </p>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">
                            Current: {alert.current_value}
                            {alert.type === 'response_time' ? 'ms' : '%'}
                          </p>
                          <p className="text-sm text-gray-600">
                            Threshold: {alert.threshold}
                            {alert.type === 'response_time' ? 'ms' : '%'}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
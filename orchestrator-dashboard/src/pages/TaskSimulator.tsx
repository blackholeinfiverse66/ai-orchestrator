// Task Simulator page - Create/send task JSON and display routing results

import { useState } from 'react';
import { useRouteTask } from '../hooks';
import { Play, XCircle } from 'lucide-react';
import { JSONEditor } from '../components/UI/JSONEditor';
import { RadialProgress } from '../components/UI/RadialProgress';
import type { TaskRoutingResponse, TaskRoutingRequest } from '../types/api';

export const TaskSimulator = () => {
  const [formData, setFormData] = useState<TaskRoutingRequest>({
    type: 'email',
    priority: 'medium',
    payload: { message: 'Test task payload', data: { example: true } },
    metadata: {
      source: 'task-simulator',
      user_id: 'user-123',
      tags: ['test', 'simulator'],
    },
  });

  const [routingResult, setRoutingResult] = useState<TaskRoutingResponse | null>(null);
  const [showJson, setShowJson] = useState(false);

  const routeTaskMutation = useRouteTask();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await routeTaskMutation.mutateAsync(formData);
      if (response.data) {
        setRoutingResult(response.data);
      }
    } catch {
      console.error('Failed to route task');
    }
  };

  const handleInputChange = (field: keyof TaskRoutingRequest, value: unknown) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  // payload is handled by JSONEditor via handleInputChange('payload', v)



  return (
    <div className="space-y-6 page-section">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Task Simulator</h1>
        <p className="text-gray-600">
          Create and send task JSON to test routing decisions and connector selection
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Task Configuration Form */}
        <div className="card card-focus-accent">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-gray-900">Task Configuration</h2>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Task Type */}
              <div>
                <label className="label">Task Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="input"
                  required
                >
                  <option value="email">Email</option>
                  <option value="notification">Notification</option>
                  <option value="data-sync">Data Sync</option>
                  <option value="webhook">Webhook</option>
                  <option value="sms">SMS</option>
                </select>
              </div>

              {/* Priority */}
              <div>
                <label className="label">Priority</label>
                <select
                  value={formData.priority}
                  onChange={(e) => handleInputChange('priority', e.target.value)}
                  className="input"
                  required
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>

              {/* Source */}
              <div>
                <label className="label">Source</label>
                <input
                  type="text"
                  value={formData.metadata?.source || ''}
                  onChange={(e) => handleInputChange('metadata', {
                    ...formData.metadata,
                    source: e.target.value
                  })}
                  className="input"
                  placeholder="task-simulator"
                />
              </div>

              {/* User ID */}
              <div>
                <label className="label">User ID (optional)</label>
                <input
                  type="text"
                  value={formData.metadata?.user_id || ''}
                  onChange={(e) => handleInputChange('metadata', {
                    ...formData.metadata,
                    user_id: e.target.value
                  })}
                  className="input"
                  placeholder="user-123"
                />
              </div>

              {/* Payload */}
              <div>
                <label className="label">Payload (JSON)</label>
                <JSONEditor
                  value={formData.payload}
                  onChange={(v) => handleInputChange('payload', v)}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={routeTaskMutation.isPending}
                className="btn-primary w-full flex items-center justify-center space-x-2"
              >
                <Play className="w-4 h-4" />
                <span>
                  {routeTaskMutation.isPending ? 'Routing...' : 'Route Task'}
                </span>
              </button>
            </form>
          </div>
        </div>

        {/* Routing Results */}
        <div className="card card-focus-accent">
          <div className="card-header">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Routing Results</h2>
              {routingResult && (
                <button
                  onClick={() => setShowJson(!showJson)}
                  className="btn-secondary text-xs"
                >
                  {showJson ? 'Hide JSON' : 'Show JSON'}
                </button>
              )}
            </div>
          </div>
          <div className="card-body">
            {routeTaskMutation.isPending && (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                <span className="ml-2 text-gray-600">Routing task...</span>
              </div>
            )}

            {routeTaskMutation.isError && (
              <div className="flex items-center space-x-2 p-4 bg-error-50 border border-error-200 rounded-md">
                <XCircle className="w-5 h-5 text-error-600" />
                <span className="text-error-700">
                  {routeTaskMutation.error?.message || 'Failed to route task'}
                </span>
              </div>
            )}

            {routingResult && (
              <div className="space-y-4">
                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600">Trace ID</div>
                    <div className="font-mono text-sm">{routingResult.trace_id}</div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600">Est. Duration</div>
                    <div className="font-medium">{routingResult.estimated_duration}ms</div>
                  </div>
                </div>

                {/* Routing Decision */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Routing Decision</h3>
                  <div className="p-3 rounded-lg bg-white/5 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-md bg-primary-50 flex items-center justify-center">
                          {/* icon placeholder */}
                          <span className="text-sm font-medium">{routingResult.routing_decision.primary_connector}</span>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Primary Connector</div>
                          <div className="font-medium">{routingResult.routing_decision.primary_connector}</div>
                        </div>
                      </div>
                      <RadialProgress value={Math.round(routingResult.routing_decision.confidence_score * 100)} size={72} />
                    </div>

                    <div>
                      <div className="text-sm text-gray-600 mb-2">Fallbacks</div>
                      <div className="flex flex-wrap gap-2">
                        {routingResult.routing_decision.fallback_connectors.map((f, i) => (
                          <span key={i} className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">{f}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Reasoning */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Reasoning</h3>
                  <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                    {routingResult.routing_decision.reasoning}
                  </p>
                </div>

                {/* Rules Applied */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Rules Applied</h3>
                  <div className="flex flex-wrap gap-2">
                    {routingResult.routing_decision.rules_applied.map((rule, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-primary-100 text-primary-800 text-xs rounded-full"
                      >
                        {rule}
                      </span>
                    ))}
                  </div>
                </div>

                {/* JSON View */}
                {showJson && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-2">Full Response</h3>
                    <pre className="bg-gray-900 text-green-400 p-3 rounded-lg text-xs overflow-x-auto">
                      {JSON.stringify(routingResult, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            )}

            {!routingResult && !routeTaskMutation.isPending && (
              <div className="text-center py-8 text-gray-500">
                <Play className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Configure a task and click "Route Task" to see routing results</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
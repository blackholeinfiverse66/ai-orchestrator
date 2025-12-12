import { RadialProgress } from '../UI/RadialProgress';
import { Sparkline } from '../UI/Sparkline';
import { ConnectorIcon } from '../UI/ConnectorIcon';

export const ConnectorPanel = ({ connector }: { connector: any }) => {
  const reliability = connector?.reliability_score ?? 0;
  let label = 'Warning';
  let color = 'text-error-600';
  if (reliability >= 0.98) { label = 'Excellent'; color = 'text-success-600'; }
  else if (reliability >= 0.95) { label = 'Good'; color = 'text-primary-600'; }
  else if (reliability >= 0.90) { label = 'Moderate'; color = 'text-warning-600'; }

  const timeline = connector?.usage_trend?.map((p: any) => p.value) || connector?.throughput_trend?.map((p: any) => p.value) || [];

  return (
    <aside className="w-96 p-4 rounded-lg shadow-sm border" style={{ backgroundColor: 'var(--card)' }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-md bg-gray-100">
            <ConnectorIcon type={connector?.connector} className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <div className="text-sm text-gray-500">{connector?.connector}</div>
            <div className="font-semibold">{connector?.display_name || connector?.connector}</div>
          </div>
        </div>
        <RadialProgress value={Math.round((reliability || 0) * 100)} />
      </div>

      <div className="mt-4 space-y-2">
        <div className="text-sm text-gray-600">Reliability</div>
        <div className={`font-medium ${color}`}>{label} — {(reliability * 100).toFixed(1)}%</div>
        <div className="mt-3 text-sm text-gray-600">Recent failures: {connector?.failure_reasons?.slice(0,3).join(', ') || '—'}</div>

        {timeline && timeline.length > 0 && (
          <div className="mt-3">
            <div className="text-sm text-gray-600 mb-2">Usage (24h)</div>
            <div className="h-24">
              <Sparkline data={timeline} />
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

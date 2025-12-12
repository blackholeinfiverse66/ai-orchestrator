import { useState } from 'react';
import { RotateCcw, CheckCircle, AlertCircle } from 'lucide-react';

export const JSONEditor = ({
  value,
  onChange,
  className = '',
}: {
  value: unknown;
  onChange: (v: unknown) => void;
  className?: string;
}) => {
  const [text, setText] = useState(JSON.stringify(value || {}, null, 2));
  const [error, setError] = useState<string | null>(null);

  const handleFormat = () => {
    try {
      const parsed = JSON.parse(text);
      const formatted = JSON.stringify(parsed, null, 2);
      setText(formatted);
      setError(null);
      onChange(parsed);
    } catch (e: any) {
      setError(e.message || 'Invalid JSON');
    }
  };

  const handleChange = (v: string) => {
    setText(v);
    try {
      const parsed = JSON.parse(v);
      setError(null);
      onChange(parsed);
    } catch (e: any) {
      setError(e.message || 'Invalid JSON');
    }
  };

  return (
    <div className={`border rounded-md overflow-hidden ${className}`}>
      <div className="flex items-center justify-end gap-2 p-2 border-b border-gray-200 bg-gray-50">
        <button onClick={handleFormat} className="btn-secondary text-xs inline-flex items-center gap-2">
          <RotateCcw className="w-4 h-4" />
          <span>Format</span>
        </button>
      </div>
      <div className="p-3">
        <textarea
          className="w-full min-h-[160px] resize-y font-mono text-sm bg-transparent"
          value={text}
          onChange={(e) => handleChange(e.target.value)}
        />
        {error ? (
          <div className="mt-2 text-sm text-error-600 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        ) : (
          <div className="mt-2 text-sm text-success-600 flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            <span>Valid JSON</span>
          </div>
        )}
      </div>
    </div>
  );
};

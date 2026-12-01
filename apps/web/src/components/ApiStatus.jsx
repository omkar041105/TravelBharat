import { useCallback, useEffect, useState } from 'react';
import { Activity, RefreshCw } from 'lucide-react';
import { getApiHealth } from '../lib/api.js';

export default function ApiStatus() {
  const [status, setStatus] = useState('checking');
  const [checkedAt, setCheckedAt] = useState(null);

  const checkHealth = useCallback(async () => {
    setStatus('checking');
    try {
      await getApiHealth();
      setStatus('online');
    } catch {
      setStatus('offline');
    } finally {
      setCheckedAt(new Date());
    }
  }, []);

  useEffect(() => {
    checkHealth();
  }, [checkHealth]);

  const label = status === 'checking' ? 'Connecting to service' : status === 'online' ? 'Platform systems online' : 'API unavailable';

  return (
    <div className={`api-status api-status--${status}`} role="status" aria-live="polite">
      <span className="api-status__indicator"><Activity size={15} aria-hidden="true" /></span>
      <span className="api-status__label">{label}</span>
      {status === 'offline' && (
        <button className="api-status__retry" type="button" onClick={checkHealth} aria-label="Retry API connection">
          <RefreshCw size={14} aria-hidden="true" /> Retry
        </button>
      )}
      {checkedAt && <span className="sr-only">Last checked {checkedAt.toLocaleTimeString()}</span>}
    </div>
  );
}

import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Satellite, RefreshCw, Compass, Gauge, Activity, ArrowRight } from 'lucide-react';
import { Loader } from '../Loader';
import { ErrorMessage } from '../ErrorMessage';
import { EmptyState } from '../EmptyState';

/**
 * ISS Live Telemetry Summary Widget
 * Displays current orbital coordinates, altitude, velocity, live/simulated indicator,
 * and handles loading, error + retry, and empty telemetry states.
 */
export const ISSTelemetrySummary = memo(function ISSTelemetrySummary({
  telemetry,
  loading,
  error,
  onRefresh,
  onRetry,
}) {
  return (
    <section className="glass-card" aria-labelledby="iss-summary-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <Satellite size={22} style={{ color: '#ef4444' }} aria-hidden="true" />
          <h2 id="iss-summary-heading" style={{ fontSize: '1.3rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
            ISS Telemetry Summary
          </h2>
          {telemetry && (
            <span
              className={`badge ${telemetry.isLive ? 'badge-live' : ''}`}
              style={
                !telemetry.isLive
                  ? { background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24', borderColor: 'rgba(245, 158, 11, 0.4)' }
                  : undefined
              }
            >
              {telemetry.isLive ? 'LIVE' : 'SIMULATED'}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="btn btn-secondary"
              style={{ fontSize: '0.8rem', padding: '0.45rem 0.9rem' }}
              aria-label="Refresh ISS telemetry"
            >
              <RefreshCw size={14} />
              <span>Refresh</span>
            </button>
          )}
          <Link to="/iss" className="btn btn-secondary" style={{ fontSize: '0.8rem', padding: '0.45rem 0.9rem' }}>
            <span>Open Radar</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {loading && !telemetry ? (
        <Loader message="Acquiring ISS orbital telemetry..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={onRetry || onRefresh} />
      ) : !telemetry ? (
        <EmptyState
          title="No telemetry signal received"
          description="Trigger a manual telemetry fetch to read current ISS orbital coordinates."
          actionText="Fetch Telemetry"
          onAction={onRefresh}
        />
      ) : (
        <>
          <div className="grid grid-cols-4" style={{ gap: '1rem' }}>
            <div style={{ background: 'var(--bg-secondary)', padding: '0.9rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                <Compass size={14} style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
                <span>LATITUDE</span>
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{telemetry.latitude}°</div>
            </div>

            <div style={{ background: 'var(--bg-secondary)', padding: '0.9rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                <Compass size={14} style={{ color: 'var(--accent-blue)' }} aria-hidden="true" />
                <span>LONGITUDE</span>
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{telemetry.longitude}°</div>
            </div>

            <div style={{ background: 'var(--bg-secondary)', padding: '0.9rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                <Gauge size={14} style={{ color: 'var(--accent-violet)' }} aria-hidden="true" />
                <span>ALTITUDE</span>
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{telemetry.altitude} km</div>
            </div>

            <div style={{ background: 'var(--bg-secondary)', padding: '0.9rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                <Activity size={14} style={{ color: 'var(--accent-pink)' }} aria-hidden="true" />
                <span>VELOCITY</span>
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{Number(telemetry.velocity).toLocaleString()} km/h</div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <span>Source: {telemetry.dataSource || 'Telemetry Feed'}</span>
            {telemetry.timestamp && (
              <span>Updated: {new Date(telemetry.timestamp * 1000).toLocaleTimeString()}</span>
            )}
          </div>
        </>
      )}
    </section>
  );
});

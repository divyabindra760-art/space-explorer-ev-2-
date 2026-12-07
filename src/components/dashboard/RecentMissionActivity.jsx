import { memo } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, Sparkles, ArrowRight } from 'lucide-react';
import { EmptyState } from '../EmptyState';

/**
 * Recent Mission Activity Widget
 * Renders the latest astronomy observation entries with empty state and journal link.
 */
export const RecentMissionActivity = memo(function RecentMissionActivity({ logs = [], maxItems = 3 }) {
  const recentLogs = logs.slice(0, maxItems);

  return (
    <section className="glass-card" aria-labelledby="recent-mission-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <BookOpen size={20} style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
          <h2 id="recent-mission-heading" style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
            Recent Mission Activity
          </h2>
        </div>

        <Link to="/mission-log" className="btn btn-secondary" style={{ fontSize: '0.8rem', padding: '0.4rem 0.85rem' }}>
          <span>View All Logs</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      {recentLogs.length === 0 ? (
        <EmptyState
          title="No mission observations yet"
          description="Record your first telescope sighting in the Astronomy Mission Log."
        />
      ) : (
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {recentLogs.map((log) => (
            <li
              key={log.id}
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--glass-border)',
                borderRadius: 'var(--radius-md)',
                padding: '0.9rem 1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.35rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="badge" style={{ fontSize: '0.7rem' }}>{log.category}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Calendar size={12} aria-hidden="true" />
                  {log.date}
                </span>
              </div>
              <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {log.title}
              </h3>
              <div style={{ fontSize: '0.8rem', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Sparkles size={12} aria-hidden="true" />
                <span>Target: {log.celestialObject}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
});

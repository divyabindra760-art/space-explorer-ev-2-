import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Satellite, Image, Sparkles, BookOpen, HelpCircle, Bookmark } from 'lucide-react';

const QUICK_ACTIONS = [
  { to: '/planets', label: 'Explore Planets', icon: Globe, color: 'var(--accent-blue)' },
  { to: '/iss', label: 'Track ISS Live', icon: Satellite, color: '#ef4444' },
  { to: '/apod', label: 'NASA APOD', icon: Image, color: 'var(--accent-cyan)' },
  { to: '/constellations', label: 'Star Maps', icon: Sparkles, color: 'var(--accent-violet)' },
  { to: '/mission-log', label: 'Add Mission Log', icon: BookOpen, color: 'var(--accent-cyan)' },
  { to: '/quiz', label: 'Take Space Quiz', icon: HelpCircle, color: 'var(--accent-pink)' },
  { to: '/favorites', label: 'Saved Cosmos', icon: Bookmark, color: 'var(--accent-blue)' },
];

/**
 * Quick Exploration Actions Bar
 * Provides single-click keyboard-accessible shortcuts across all Space Explorer modules.
 */
export const QuickExplorationActions = memo(function QuickExplorationActions() {
  return (
    <section className="glass-card" aria-labelledby="quick-actions-heading">
      <h2 id="quick-actions-heading" style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-heading)', marginBottom: '1rem' }}>
        Quick Exploration Actions
      </h2>
      <nav aria-label="Dashboard Quick Navigation">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          {QUICK_ACTIONS.map(({ to, label, icon: Icon, color }) => (
            <Link
              key={to}
              to={to}
              className="btn btn-secondary"
              style={{ fontSize: '0.85rem', padding: '0.6rem 1.1rem' }}
            >
              <Icon size={16} style={{ color }} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </section>
  );
});

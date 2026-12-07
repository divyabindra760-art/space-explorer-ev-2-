import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Moon, Compass, ArrowRight } from 'lucide-react';
import { EmptyState } from '../EmptyState';

const PLANET_TYPES = ['All', 'Terrestrial', 'Gas Giant', 'Ice Giant'];

/**
 * Planet Information Cards Widget
 * Filterable summary grid of solar system planets with direct links to detail views.
 */
export const PlanetInfoHighlights = memo(function PlanetInfoHighlights({
  planets = [],
  selectedType = 'All',
  onTypeChange,
  onResetFilter,
}) {
  return (
    <section className="glass-card" aria-labelledby="planet-highlights-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Globe size={22} style={{ color: 'var(--accent-blue)' }} aria-hidden="true" />
          <h2 id="planet-highlights-heading" style={{ fontSize: '1.3rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
            Planetary Intelligence
          </h2>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }} role="group" aria-label="Filter planets by classification">
          {PLANET_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => onTypeChange && onTypeChange(type)}
              aria-pressed={selectedType === type}
              className={`btn ${selectedType === type ? 'btn-primary' : 'btn-secondary'}`}
              style={{ fontSize: '0.75rem', padding: '0.35rem 0.8rem' }}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {planets.length === 0 ? (
        <EmptyState
          title="No planets match this classification"
          description={`No planetary worlds found for "${selectedType}".`}
          actionText="Show All Planets"
          onReset={onResetFilter}
        />
      ) : (
        <div className="grid grid-cols-4" style={{ gap: '1rem' }}>
          {planets.map((planet) => (
            <article
              key={planet.id}
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--glass-border)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: '14px',
                      height: '14px',
                      borderRadius: '50%',
                      background: planet.color || 'var(--accent-blue)',
                      boxShadow: `0 0 8px ${planet.color || 'var(--accent-blue)'}`,
                      flexShrink: 0
                    }}
                  />
                  <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{planet.name}</h3>
                </div>
                <span className="badge" style={{ fontSize: '0.65rem', padding: '0.15rem 0.5rem' }}>
                  {planet.type}
                </span>
              </div>

              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Compass size={13} style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
                  Gravity: {planet.gravity}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Moon size={13} style={{ color: 'var(--accent-violet)' }} aria-hidden="true" />
                  Moons: {planet.moonsCount}
                </span>
              </div>

              <Link
                to={`/planet/${planet.id}`}
                style={{
                  marginTop: 'auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'var(--accent-cyan)'
                }}
              >
                <span>Inspect</span>
                <ArrowRight size={13} />
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
});

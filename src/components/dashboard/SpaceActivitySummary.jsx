import { memo } from 'react';
import { Sparkles, Bookmark, Award, Compass } from 'lucide-react';

/**
 * Space Activity Summary Widget
 * Summarizes favorites breakdown, constellation coverage, and quiz explorer rank.
 */
export const SpaceActivitySummary = memo(function SpaceActivitySummary({
  favoritesSummary,
  constellationsCount,
  highScore,
  quizTotal,
}) {
  const rank =
    highScore >= 9
      ? 'Galactic Commander'
      : highScore >= 7
      ? 'Cosmic Voyager'
      : highScore >= 5
      ? 'Stargazer Apprentice'
      : 'Space Cadet';

  return (
    <section className="glass-card" aria-labelledby="space-activity-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
        <Sparkles size={20} style={{ color: 'var(--accent-violet)' }} aria-hidden="true" />
        <h2 id="space-activity-heading" style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
          Space Activity Summary
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-md)', padding: '0.9rem 1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Bookmark size={15} style={{ color: 'var(--accent-pink)' }} aria-hidden="true" />
              Saved Collection Breakdown
            </span>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>
              {favoritesSummary.total} total
            </span>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <span>Planets: <strong>{favoritesSummary.planets}</strong></span>
            <span>Constellations: <strong>{favoritesSummary.constellations}</strong></span>
            <span>NASA APOD: <strong>{favoritesSummary.apod}</strong></span>
          </div>
        </div>

        <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-md)', padding: '0.9rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
            <Compass size={16} style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
            <span>Star Catalog Coverage</span>
          </div>
          <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
            {constellationsCount} Constellations
          </strong>
        </div>

        <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-md)', padding: '0.9rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
            <Award size={16} style={{ color: 'var(--accent-violet)' }} aria-hidden="true" />
            <span>Explorer Rank ({highScore}/{quizTotal})</span>
          </div>
          <span className="badge">{rank}</span>
        </div>
      </div>
    </section>
  );
});

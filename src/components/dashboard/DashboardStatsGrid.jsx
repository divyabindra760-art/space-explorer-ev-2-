import { memo } from 'react';
import { Globe, Bookmark, BookOpen, Trophy } from 'lucide-react';
import { StatCard } from '../StatCard';
import { Loader } from '../Loader';
import { EmptyState } from '../EmptyState';

/**
 * Dashboard Statistics Cards Grid
 * Displays key cosmic telemetry and user exploration metrics using reusable StatCard widgets.
 */
export const DashboardStatsGrid = memo(function DashboardStatsGrid({
  stats,
  loading = false,
}) {
  if (loading) {
    return (
      <section aria-label="Mission Statistics" className="glass-card">
        <Loader message="Calculating dashboard metrics..." />
      </section>
    );
  }

  if (!stats) {
    return (
      <section aria-label="Mission Statistics" className="glass-card">
        <EmptyState
          title="No mission statistics available"
          description="Dashboard metrics will appear once solar system and log data finish loading."
        />
      </section>
    );
  }

  return (
    <section aria-label="Mission Statistics">
      <div className="grid grid-cols-4">
        <StatCard
          label="Planets Indexed"
          value={String(stats.totalPlanets).padStart(2, '0')}
          subtext={`${stats.totalMoons} cataloged moons`}
          icon={Globe}
          color="var(--accent-blue)"
        />
        <StatCard
          label="Saved Favorites"
          value={String(stats.favoritesCount).padStart(2, '0')}
          subtext="Synced via Context API"
          icon={Bookmark}
          color="var(--accent-pink)"
        />
        <StatCard
          label="Mission Logs"
          value={String(stats.logsCount).padStart(2, '0')}
          subtext="Recorded observations"
          icon={BookOpen}
          color="var(--accent-cyan)"
        />
        <StatCard
          label="Quiz Best"
          value={`${stats.highScore} / ${stats.quizTotal}`}
          subtext="Personal astrophysics record"
          icon={Trophy}
          color="var(--accent-violet)"
        />
      </div>
    </section>
  );
});

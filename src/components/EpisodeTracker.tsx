'use client';

import { Button, Caption1, makeStyles, tokens } from '@fluentui/react-components';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalM,
    padding: `${tokens.spacingVerticalS} 0`,
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: tokens.spacingHorizontalXS,
  },
  episode: {
    minWidth: '40px',
    fontVariantNumeric: 'tabular-nums',
  },
  hint: { color: tokens.colorNeutralForeground3 },
});

interface EpisodeGridProps {
  totalEpisodes: number;
  watchedCount: number;
  startEpisode?: number;
  onEpisodeChange?: (episode: number) => void;
}

export function EpisodeGrid({
  totalEpisodes,
  watchedCount,
  startEpisode = 1,
  onEpisodeChange,
}: EpisodeGridProps) {
  const styles = useStyles();
  const effectiveTotal = totalEpisodes > 0
    ? totalEpisodes
    : Math.max(0, watchedCount - startEpisode + 2);

  const episodes = Array.from({ length: effectiveTotal }, (_, i) => startEpisode + i);

  return (
    <div className={styles.root}>
      <div className={styles.grid}>
        {episodes.map((ep) => (
          <Button
            key={ep}
            className={styles.episode}
            appearance={ep <= watchedCount ? 'primary' : 'secondary'}
            aria-pressed={ep <= watchedCount}
            aria-label={`Episode ${ep}`}
            onClick={() => onEpisodeChange?.(ep)}
          >
            {ep}
          </Button>
        ))}
      </div>

      <Caption1 className={styles.hint}>
        Highlighted episodes are watched. Select a number to mark it and all previous ones.
      </Caption1>
    </div>
  );
}

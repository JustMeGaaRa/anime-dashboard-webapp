'use client';

import { useState } from 'react';
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Badge,
  Body1Strong,
  Caption1,
  Card,
  makeStyles,
  tokens,
} from '@fluentui/react-components';
import type { Anime } from '@/lib/types';
import { EpisodeGrid } from '../EpisodeTracker';
import { useLayoutStyles } from '../ui/layout';
import { SectionHeader } from '../ui/SectionHeader';

const useStyles = makeStyles({
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalS,
  },
  card: { padding: `${tokens.spacingVerticalXS} ${tokens.spacingHorizontalS}` },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacingHorizontalM,
    padding: `${tokens.spacingVerticalS} 0`,
  },
  text: {
    display: 'flex',
    flexDirection: 'column',
  },
  meta: { color: tokens.colorNeutralForeground3 },
});

interface SeasonsListProps {
  anime: Anime;
  currentWatchedEps: number;
  onEpisodeChange: (ep: number) => void;
}

export function SeasonsList({
  anime,
  currentWatchedEps,
  onEpisodeChange
}: SeasonsListProps) {
  const styles = useStyles();
  const layout = useLayoutStyles();
  const [expandedSeason, setExpandedSeason] = useState<number | null>(null);
  const [prevWatchedEps, setPrevWatchedEps] = useState<number | null>(null);

  if (currentWatchedEps !== prevWatchedEps) {
    setPrevWatchedEps(currentWatchedEps);
    if (anime.seasons?.length) {
      let accumulated = 0;
      let found = anime.seasons[0].n;
      for (const s of anime.seasons) {
        if (s.episodes === 0 || (currentWatchedEps >= accumulated && currentWatchedEps < accumulated + s.episodes)) {
          found = s.n;
          break;
        }
        accumulated += s.episodes;
      }
      setExpandedSeason(found);
    }
  }

  if (!anime.seasons?.length) return null;

  return (
    <section className={layout.section}>
      <SectionHeader title="Seasons" />
      <Accordion
        className={styles.list}
        collapsible
        openItems={expandedSeason === null ? [] : [expandedSeason]}
        onToggle={(_, data) => {
          const value = data.value as number;
          setExpandedSeason(expandedSeason === value ? null : value);
        }}
      >
        {anime.seasons.map((s, idx) => {
          // Calculate the global episode offset for this season
          let startEp = 1;
          for (let i = 0; i < idx; i++) {
            startEp += anime.seasons[i].episodes;
          }

          return (
            <Card key={s.n} className={styles.card}>
              <AccordionItem value={s.n}>
                <AccordionHeader expandIconPosition="end">
                  <span className={styles.header}>
                    <span className={styles.text}>
                      <Body1Strong>Season {s.n}</Body1Strong>
                      <Caption1 className={styles.meta}>
                        {s.year} · {s.episodes || '?'} episodes
                      </Caption1>
                    </span>
                    {s.isCurrent && <Badge appearance="tint" color="success">Airing</Badge>}
                  </span>
                </AccordionHeader>
                <AccordionPanel>
                  <EpisodeGrid
                    totalEpisodes={s.episodes}
                    watchedCount={currentWatchedEps}
                    startEpisode={startEp}
                    onEpisodeChange={onEpisodeChange}
                  />
                </AccordionPanel>
              </AccordionItem>
            </Card>
          );
        })}
      </Accordion>
    </section>
  );
}

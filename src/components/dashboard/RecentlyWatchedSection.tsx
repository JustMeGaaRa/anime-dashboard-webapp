'use client';

import type { Anime } from '@/lib/types';
import AnimeCard from '../anime/AnimeCard';
import HorizontalScroller from '../HorizontalScroller';
import { useLayoutStyles } from '../ui/layout';
import { SectionHeader } from '../ui/SectionHeader';

interface RecentlyWatchedSectionProps {
  recentlyWatched: Anime[];
  listsMap: Record<string, string>;
  watchedEpsMap: Record<string, number>;
  handleSetList: (id: string, k: string) => void;
  handleRemove: (id: string) => void;
}

export function RecentlyWatchedSection({
  recentlyWatched,
  listsMap,
  watchedEpsMap,
  handleSetList,
  handleRemove,
}: RecentlyWatchedSectionProps) {
  const layout = useLayoutStyles();
  if (recentlyWatched.length === 0) return null;

  return (
    <section className={layout.section}>
      <SectionHeader title="Recently watched" subtitle="Pick up where you left off" />
      <HorizontalScroller>
        {recentlyWatched.map((a) => (
          <div className={layout.rowCard} key={a.id}>
            <AnimeCard
              anime={a}
              currentList={listsMap[a.id] ?? null}
              watchedEps={watchedEpsMap[a.id] ?? 0}
              onSetList={(k) => handleSetList(a.id, k)}
              onRemove={() => handleRemove(a.id)}
            />
          </div>
        ))}
      </HorizontalScroller>
    </section>
  );
}
